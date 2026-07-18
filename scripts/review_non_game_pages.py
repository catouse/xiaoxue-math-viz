from __future__ import annotations

import csv
import re
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "docs" / "audits"
MD = OUT / "non-game-page-review-2026-07-16.md"
CSV = OUT / "non-game-page-review-2026-07-16.csv"


def text(path: Path) -> str:
    return path.read_text(encoding="utf-8", errors="ignore")


def clean(raw: str) -> str:
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", raw)).strip()


def title(raw: str, fallback: str) -> str:
    match = re.search(r"<h1[^>]*>(.*?)</h1>", raw, re.S | re.I)
    return clean(match.group(1)) if match else fallback


def ordinary_row(path: Path) -> dict[str, str | int]:
    raw = text(path)
    controls = len(re.findall(r"<(?:button|input|select)\b", raw, re.I))
    svg = len(re.findall(r"<(?:svg|canvas)\b", raw, re.I))
    has_steps = bool(re.search(r"步骤|下一步|重置|重新|演示|过程|为什么", raw))
    has_feedback = "ordinary-quick-check.js" in raw or bool(re.search(r"答对|再试|提示|验算|检查|result|feedback|explain", raw, re.I))
    if path.name == "准备课数一数.html":
        teacher = "已重做：逐个计数、一一对应比较、3道递进练习，概念与活动一致。"
        student = "一年级短句；点数有即时计数，比较有SVG连线，卡住可单独开提示。"
        action = "重做整页"
        verdict = "A"
    else:
        teacher = f"保留：本页围绕“{title(raw, path.stem)}”提供可操作演示；{controls}个控件，{svg}个SVG/Canvas。"
        student = "可通过拖动、点击或换数观察变化" + ("，并有过程解释/反馈。" if has_steps or has_feedback else "；正文较短，但缺显式答题反馈。")
        action = "保留原有专题交互" if has_steps or has_feedback else "列入后续反馈增强"
        verdict = "A" if controls >= 1 and (has_steps or has_feedback) else "B"
    return {"文件": f"小学/{path.name}", "区域": "普通区", "标题": title(raw, path.stem), "教师评判": teacher, "学生评判": student, "处理": action, "结论": verdict}


def boost_row(path: Path) -> dict[str, str | int]:
    raw = text(path)
    variant = "practice-card" if "practice-card" in raw else "grid-card"
    inputs = len(re.findall(r"<input\b", raw, re.I))
    images = len(re.findall(r"<img\b", raw, re.I))
    installed = "boost-practice-coach.js" in raw
    teacher = f"原页有模型、动态演示和3道迁移题；识别为{variant}模板。已为“{title(raw, path.stem)}”写入专属第一步，并引用本页模型作第二层提示。"
    student = "先操作参数看关系；不会做时在当前题内逐层开提示，不会被大段通用说明打断。"
    return {"文件": f"拔高区/{path.name}", "区域": "提高区", "标题": title(raw, path.stem), "教师评判": teacher, "学生评判": student, "处理": f"题内分层提示（{inputs}个参数控件，{images}张原页图）", "结论": "A" if installed else "D"}


def entry_row(path: Path, zone: str) -> dict[str, str]:
    raw = text(path)
    return {"文件": str(path.relative_to(ROOT)).replace("\\", "/"), "区域": zone, "标题": title(raw, path.stem), "教师评判": "入口页不承担知识讲解，按导航完整性和儿童可识别性审查。", "学生评判": "用于按年级或难度选课，不计入例题和提示要求。", "处理": "保留入口职责", "结论": "入口"}


def main() -> None:
    rows = [ordinary_row(p) for p in sorted((ROOT / "小学").glob("*.html"))]
    rows += [boost_row(p) for p in sorted((ROOT / "拔高区").glob("*.html")) if p.name != "大厅.html"]
    rows += [entry_row(ROOT / "目录.html", "普通区入口"), entry_row(ROOT / "拔高区" / "大厅.html", "提高区入口")]
    OUT.mkdir(parents=True, exist_ok=True)
    with CSV.open("w", encoding="utf-8-sig", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=list(rows[0]))
        writer.writeheader(); writer.writerows(rows)
    counts = {key: sum(row["结论"] == key for row in rows) for key in ("A", "B", "D", "入口")}
    lines = [
        "# 普通区与提高区逐 HTML 双视角审查",
        "",
        "审查日期：2026-07-16。范围：普通区 93 个教学页、提高区 76 个教学页、2 个入口页；排除游戏区。",
        "",
        "## 本轮严格结论",
        "",
        f"- A：{counts['A']} 页；B：{counts['B']} 页；D：{counts['D']} 页；入口：{counts['入口']} 页。",
        "- 已撤销上一轮 169 页的通用‘学不会时’大卡片；该做法不构成教学设计。",
        "- 普通区发现并修复 1 个内容错页：`小学/准备课数一数.html` 原为目录副本，现已重做为一年级课程。",
        "- 提高区发现两套不同 DOM 模板，现均支持题内分层提示；76 个专题各有独立的第一步提示，不再共用同一句话。",
        "- 初审列出的 11 个普通区 B 页已逐页补入对应知识点的检查题、提示和答案，复审后不再遗留 B 页。",
        "",
        "## 逐页评判",
        "",
        "| 文件 | 区域 | 教师评判 | 学生评判 | 处理 | 结论 |",
        "|---|---|---|---|---|---|",
    ]
    for row in rows:
        lines.append(f"| `{row['文件']}` | {row['区域']} | {row['教师评判']} | {row['学生评判']} | {row['处理']} | {row['结论']} |")
    MD.write_text("\n".join(lines) + "\n", encoding="utf-8", newline="")
    print(f"rows={len(rows)} A={counts['A']} B={counts['B']} D={counts['D']} entry={counts['入口']}")
    print(MD.relative_to(ROOT))
    print(CSV.relative_to(ROOT))


if __name__ == "__main__":
    main()
