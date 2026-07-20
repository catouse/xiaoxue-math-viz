(() => {
  "use strict";

  const normalize = value => String(value ?? "").trim().replace(/\s+/g, "").toLowerCase();

  function ensureInteractiveNames(root = document) {
    const candidates = [];
    if (root instanceof Element && root.matches("button, [role='button']")) candidates.push(root);
    root.querySelectorAll?.("button, [role='button']").forEach(element => candidates.push(element));
    candidates.forEach((element, index) => {
      const existing = element.getAttribute("aria-label") || element.getAttribute("title") || element.textContent?.trim();
      if (existing) return;
      const section = element.closest(".lesson-section");
      const context = section?.querySelector("h2")?.textContent?.trim() || "数学模型";
      const action = element.classList.contains("odd-cell") ? "切换方格层"
        : element.classList.contains("result") ? "计算这一数位"
          : element.classList.contains("angle-dial") ? "切换圆心角"
            : element.disabled ? "空白模型格"
              : "操作模型对象";
      element.setAttribute("aria-label", `${action}：${context}（${index + 1}）`);
    });
  }

  function accepted(card, value) {
    const answers = (card.dataset.answer || "").split("|").map(normalize);
    const given = normalize(value);
    const tolerance = Number(card.dataset.tolerance || 0);
    if (tolerance && Number.isFinite(Number(given))) {
      return answers.some(answer => Number.isFinite(Number(answer)) && Math.abs(Number(answer) - Number(given)) <= tolerance);
    }
    return answers.includes(given);
  }

  function mountQuiz(root = document) {
    const quiz = root.querySelector("[data-quiz]");
    if (!quiz || quiz.dataset.mounted) return;
    quiz.dataset.mounted = "true";
    const cards = [...quiz.querySelectorAll(".challenge-card")];
    const score = quiz.querySelector("[data-score]");
    const scoreText = quiz.querySelector("[data-score-text]");

    const updateScore = () => {
      const solved = cards.filter(card => card.dataset.solved === "true").length;
      if (score) score.textContent = solved;
      if (scoreText) scoreText.textContent = solved === cards.length ? "三关通过，已经会用了。" : solved ? "继续，把方法用到下一关。" : "先观察，再动手作答。";
    };

    const ensureAccessibleNames = (card, index) => {
      const title = card.querySelector("h3")?.textContent?.trim() || `第 ${index + 1} 题`;
      const input = card.querySelector("input");
      if (input && !input.labels?.length && !input.getAttribute("aria-label")) input.setAttribute("aria-label", `作答：${title}`);
      const hintButton = card.querySelector(".hint-toggle");
      const hint = card.querySelector(".challenge-hint");
      if (hintButton && hint) {
        if (!hint.id) hint.id = `ordinary-hint-${index + 1}`;
        hintButton.setAttribute("aria-controls", hint.id);
        if (!hintButton.hasAttribute("aria-expanded")) hintButton.setAttribute("aria-expanded", "false");
      }
    };

    const judge = (card, value, button) => {
      const feedback = card.querySelector(".answer-feedback");
      const ok = accepted(card, value);
      if (button?.classList.contains("choice-answer")) {
        card.querySelectorAll(".choice-answer").forEach(item => item.classList.remove("is-wrong", "is-correct"));
        button.classList.add(ok ? "is-correct" : "is-wrong");
      }
      if (feedback) {
        feedback.className = `answer-feedback ${ok ? "good" : "bad"}`;
        feedback.textContent = ok ? `答对了。${card.dataset.explain || ""}` : `再看一眼画面。${card.dataset.retry || "可以打开提示，只看下一步。"}`;
      }
      if (ok) card.dataset.solved = "true";
      updateScore();
    };

    cards.forEach((card, index) => {
      ensureAccessibleNames(card, index);
      const input = card.querySelector("input");
      const check = card.querySelector(".check-answer");
      if (check && input) {
        check.addEventListener("click", () => judge(card, input.value, check));
        input.addEventListener("keydown", event => { if (event.key === "Enter") judge(card, input.value, check); });
      }
      card.querySelectorAll(".choice-answer").forEach(button => button.addEventListener("click", () => judge(card, button.dataset.value ?? button.textContent, button)));
      const hintButton = card.querySelector(".hint-toggle");
      const hint = card.querySelector(".challenge-hint");
      if (hintButton && hint) hintButton.addEventListener("click", () => {
        const open = hint.classList.toggle("open");
        hintButton.setAttribute("aria-expanded", String(open));
        hintButton.textContent = open ? "收起提示" : "给一点提示";
      });
    });

    quiz.querySelector(".reset-quiz")?.addEventListener("click", () => {
      cards.forEach(card => {
        delete card.dataset.solved;
        const input = card.querySelector("input");
        if (input) input.value = "";
        card.querySelectorAll(".choice-answer").forEach(item => item.classList.remove("is-wrong", "is-correct"));
        const feedback = card.querySelector(".answer-feedback");
        if (feedback) { feedback.className = "answer-feedback"; feedback.textContent = ""; }
        const hint = card.querySelector(".challenge-hint");
        if (hint) hint.classList.remove("open");
        const hintButton = card.querySelector(".hint-toggle");
        if (hintButton) { hintButton.textContent = "给一点提示"; hintButton.setAttribute("aria-expanded", "false"); }
      });
      updateScore();
    });

    updateScore();
    ensureInteractiveNames(root);
  }

  function boot() {
    mountQuiz();
    ensureInteractiveNames();
    new MutationObserver(records => records.forEach(record => record.addedNodes.forEach(node => {
      if (node.nodeType === Node.ELEMENT_NODE) ensureInteractiveNames(node);
    }))).observe(document.body, { childList: true, subtree: true });
  }

  window.OrdinaryLesson = { mountQuiz, ensureInteractiveNames };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
