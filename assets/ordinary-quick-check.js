(() => {
  const file = decodeURIComponent(location.pathname.split("/").pop() || "");
  const data = {
    "100以内数的认识.html":["把 46 拆成几个十和几个一。","先看十位上的4和个位上的6。","46 是 4 个十和 6 个一。"],
    "11到20的认识.html":["15 里面有几个十和几个一？","把10根先捆成一捆，看看还剩几根。","15 里面有 1 个十和 5 个一。"],
    "万以内数的认识.html":["3052 里面有几个千、几个百、几个十、几个一？","按千位、百位、十位、个位逐位读，0也要占位置。","3个千、0个百、5个十、2个一。"],
    "位置.html":["小明面向北，右手边是什么方向？","先真的面向北站好，再伸出右手。","右手边是东。"],
    "公顷和平方千米.html":["边长100米的正方形，面积是多少公顷？","先算100×100=10000平方米。","10000平方米就是1公顷。"],
    "图形的运动二.html":["一个点向右平移5格后，什么变了，什么没变？","比较移动前后的方向、距离、大小和形状。","位置变了；大小和形状没变。"],
    "数据收集整理.html":["票数是3、5、2，哪一项最多？一共有多少票？","先找最大的数，再把三个数相加。","第二项最多；共有3+5+2=10票。"],
    "表内乘法一.html":["4行，每行5个，一共有多少个？","先说成“4个5”，再写乘法。","4×5=20，一共有20个。"],
    "表内乘法二.html":["8×7 不熟，可以借哪句口诀来算？","把8个7拆成7个7再加1个7。","7×7+7=49+7=56，所以8×7=56。"],
    "认识图形一.html":["哪种立体图形从任何方向看都像圆，而且容易滚动？","想一想皮球的形状。","球。"],
    "认识钟表.html":["分针指向6，时针在3和4中间，这是几时几分？","分针走半圈是30分，时针刚走过3。","3时30分。"]
  };
  if (!data[file]) return;
  const [question, hint, answer] = data[file];
  const style = document.createElement("style");
  style.textContent = `.quick-check{max-width:1000px;margin:22px auto 0;padding:18px 20px;border-top:3px solid var(--green,#4d8a68);border-bottom:1px solid var(--paper-line,#e3d7c0);background:rgba(255,250,242,.76);color:var(--ink,#263954)}.quick-check h2{font-size:1.18rem;margin:0 0 7px}.quick-check p{margin:7px 0;line-height:1.7}.quick-check button{font:inherit;font-weight:800;border:1px solid var(--paper-line,#e3d7c0);background:#fff;color:var(--ink,#263954);border-radius:7px;padding:8px 12px;margin:5px 7px 0 0;cursor:pointer}.quick-check .quick-reveal{display:none;margin-top:10px;padding:9px 11px;border-left:4px solid var(--green,#4d8a68);background:#e7f0ea}.quick-check .quick-reveal.open{display:block}`;
  document.head.appendChild(style);
  const section = document.createElement("section");
  section.className = "quick-check";
  section.innerHTML = `<h2>离开页面前，自己说一遍</h2><p>${question}</p><button type="button" data-show="hint">给一点提示</button><button type="button" data-show="answer">核对答案</button><div class="quick-reveal" data-box="hint"><b>提示：</b>${hint}</div><div class="quick-reveal" data-box="answer"><b>答案：</b>${answer}</div>`;
  section.querySelectorAll("button").forEach(button => button.addEventListener("click", () => section.querySelector(`[data-box="${button.dataset.show}"]`).classList.toggle("open")));
  const footer = document.querySelector("footer");
  (footer?.parentNode || document.body).insertBefore(section, footer || null);
})();
