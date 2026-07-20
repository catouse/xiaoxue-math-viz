from __future__ import annotations

import json
import sys
from pathlib import Path

from playwright.sync_api import Error, sync_playwright


ROOT = Path(__file__).resolve().parents[1]
PAGES = sorted((ROOT / "小学").glob("*.html"))
CHROME = Path(r"C:\Program Files\Google\Chrome\Application\chrome.exe")
VIEWPORTS = {
    "desktop": {"width": 1440, "height": 900},
    "mobile": {"width": 390, "height": 844},
}


def add_failure(failures: list[str], page: Path, scope: str, message: str) -> None:
    failures.append(f"{page.name} [{scope}]: {message}")


def layout_report(page) -> dict:
    return page.evaluate(
        """
        () => {
          const visible = el => {
            const style = getComputedStyle(el);
            const rect = el.getBoundingClientRect();
            return style.display !== 'none' && style.visibility !== 'hidden' && rect.width > 0 && rect.height > 0;
          };
          const controls = [...document.querySelectorAll('button, input, select, textarea, [role="button"]')]
            .filter(visible);
          const unnamed = controls.filter(el => {
            const label = el.labels?.[0]?.textContent || '';
            const name = el.getAttribute('aria-label') || el.getAttribute('title') || label || el.textContent || el.value || '';
            return !name.trim();
          }).map(el => `${el.tagName.toLowerCase()}#${el.id}.${el.className}`);
          const tiny = controls.filter(el => {
            const rect = el.getBoundingClientRect();
            return rect.width < 24 && rect.height < 24;
          }).map(el => {
            const rect = el.getBoundingClientRect();
            return `${el.tagName.toLowerCase()}#${el.id}.${el.className}(${Math.round(rect.width)}x${Math.round(rect.height)})`;
          });
          return {
            viewportWidth: document.documentElement.clientWidth,
            scrollWidth: document.documentElement.scrollWidth,
            h1: document.querySelectorAll('h1').length,
            sections: document.querySelectorAll('.lesson-section').length,
            challenges: document.querySelectorAll('.challenge-card').length,
            controlsVisible: visible(document.querySelector('.lab-controls')),
            stageVisible: visible(document.querySelector('.lab-stage')),
            challengeGridVisible: visible(document.querySelector('.challenge-grid')),
            unnamed,
            tiny,
          };
        }
        """
    )


def check_quiz(page, page_path: Path, failures: list[str]) -> None:
    cards = page.locator(".challenge-card")
    for index in range(cards.count()):
        card = cards.nth(index)
        answer = (card.get_attribute("data-answer") or "").split("|")[0]
        answer_input = card.locator("input")
        check_button = card.locator(".check-answer")
        if answer_input.count() and check_button.count():
            answer_input.fill(answer)
            check_button.click()
            feedback_class = card.locator(".answer-feedback").get_attribute("class") or ""
            if "good" not in feedback_class:
                add_failure(failures, page_path, "quiz", f"第 {index + 1} 题正确答案未判对")
        else:
            choices = card.locator(".choice-answer")
            matched = False
            for choice_index in range(choices.count()):
                choice = choices.nth(choice_index)
                value = choice.get_attribute("data-value") or choice.inner_text()
                if value.strip().lower() == answer.strip().lower():
                    choice.click()
                    matched = True
                    break
            if not matched or "good" not in (card.locator(".answer-feedback").get_attribute("class") or ""):
                add_failure(failures, page_path, "quiz", f"第 {index + 1} 题找不到可判对的答案控件")

        hint_button = card.locator(".hint-toggle")
        hint = card.locator(".challenge-hint")
        if hint_button.count() and hint.count():
            hint_button.click()
            if "open" not in (hint.get_attribute("class") or ""):
                add_failure(failures, page_path, "quiz", f"第 {index + 1} 题提示无法展开")
        else:
            add_failure(failures, page_path, "quiz", f"第 {index + 1} 题缺少提示控件")

    score = page.locator("[data-score]")
    if score.count() and score.inner_text().strip() != "3":
        add_failure(failures, page_path, "quiz", f"三题答对后得分为 {score.inner_text().strip()}，预期 3")
    reset = page.locator(".reset-quiz")
    if reset.count():
        reset.click()
        if score.count() and score.inner_text().strip() != "0":
            add_failure(failures, page_path, "quiz", "重置后得分未归零")
    else:
        add_failure(failures, page_path, "quiz", "缺少重置按钮")


def main() -> int:
    failures: list[str] = []
    if len(PAGES) != 93:
        print(f"FAIL: 预期 93 页，实际 {len(PAGES)} 页", file=sys.stderr)
        return 1
    if not CHROME.exists():
        print(f"FAIL: 找不到 Chrome：{CHROME}", file=sys.stderr)
        return 1

    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=str(CHROME), headless=True)
        context = browser.new_context(locale="zh-CN", reduced_motion="reduce")

        for page_index, page_path in enumerate(PAGES, start=1):
            page = context.new_page()
            runtime_errors: list[str] = []
            console_errors: list[str] = []
            page.on("pageerror", lambda error: runtime_errors.append(str(error)))
            page.on("console", lambda message: console_errors.append(message.text) if message.type == "error" else None)

            try:
                page.set_viewport_size(VIEWPORTS["desktop"])
                page.goto(page_path.as_uri(), wait_until="load")
                page.wait_for_timeout(30)

                desktop = layout_report(page)
                if desktop["scrollWidth"] > desktop["viewportWidth"] + 1:
                    add_failure(failures, page_path, "desktop", f"页面横向溢出 {desktop['scrollWidth'] - desktop['viewportWidth']}px")
                for key, expected in (("h1", 1), ("challenges", 3)):
                    if desktop[key] != expected:
                        add_failure(failures, page_path, "desktop", f"{key}={desktop[key]}，预期 {expected}")
                if desktop["sections"] < 2:
                    add_failure(failures, page_path, "desktop", "核心章节少于 2 个")
                for key in ("controlsVisible", "stageVisible", "challengeGridVisible"):
                    if not desktop[key]:
                        add_failure(failures, page_path, "desktop", f"{key} 不可见")
                if desktop["unnamed"]:
                    add_failure(failures, page_path, "desktop", f"无可访问名称控件：{', '.join(desktop['unnamed'][:5])}")
                if desktop["tiny"]:
                    add_failure(failures, page_path, "desktop", f"小于 24px 的控件：{', '.join(desktop['tiny'][:5])}")

                check_quiz(page, page_path, failures)

                page.set_viewport_size(VIEWPORTS["mobile"])
                page.wait_for_timeout(30)
                mobile = layout_report(page)
                if mobile["scrollWidth"] > mobile["viewportWidth"] + 1:
                    add_failure(failures, page_path, "mobile", f"页面横向溢出 {mobile['scrollWidth'] - mobile['viewportWidth']}px")
                for key in ("controlsVisible", "stageVisible", "challengeGridVisible"):
                    if not mobile[key]:
                        add_failure(failures, page_path, "mobile", f"{key} 不可见")
                if mobile["unnamed"]:
                    add_failure(failures, page_path, "mobile", f"无可访问名称控件：{', '.join(mobile['unnamed'][:5])}")
                if mobile["tiny"]:
                    add_failure(failures, page_path, "mobile", f"小于 24px 的控件：{', '.join(mobile['tiny'][:5])}")

                sidebar_toggle = page.locator(".math-side-toggle")
                if not sidebar_toggle.count() or not sidebar_toggle.is_visible():
                    add_failure(failures, page_path, "mobile", "侧栏菜单按钮不可见")
                else:
                    sidebar_toggle.click()
                    if "math-side-open" not in (page.locator("body").get_attribute("class") or ""):
                        add_failure(failures, page_path, "mobile", "侧栏菜单无法打开")
                    sidebar_toggle.click()
                    if "math-side-open" in (page.locator("body").get_attribute("class") or ""):
                        add_failure(failures, page_path, "mobile", "侧栏菜单无法关闭")

                if runtime_errors:
                    add_failure(failures, page_path, "runtime", "；".join(dict.fromkeys(runtime_errors)))
                if console_errors:
                    add_failure(failures, page_path, "console", "；".join(dict.fromkeys(console_errors)))
            except Error as error:
                add_failure(failures, page_path, "browser", str(error).splitlines()[0])
            finally:
                page.close()

            if page_index % 15 == 0 or page_index == len(PAGES):
                print(f"audited {page_index}/{len(PAGES)} pages")

        context.close()
        browser.close()

    if failures:
        print(json.dumps({"pages": len(PAGES), "failures": failures}, ensure_ascii=False, indent=2))
        return 1

    print("ordinary browser audit passed: 93 pages, desktop + mobile + 279 quiz checks")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
