(() => {
  "use strict";
  const file = decodeURIComponent(location.pathname.split("/").pop() || "");
  const topic = (document.querySelector("h1")?.textContent || document.title).replace(/\s+/g, " ").trim();
  const clues = {
    "an-bi-li-fen-pei.html":"先求总份数，再用总量÷总份数求每一份。",
    "bao-han-pai-chu.html":"先相加，再减掉被重复计算的那一部分。",
    "bei-shu-wen-ti.html":"把较小量看成1份，较大量就是若干个同样的份。",
    "bi-jiao-chang-duan.html":"把起点对齐，只比较多出来或少掉的那一段。",
    "bu-gui-ze-ti-ji.html":"把不规则物体浸入水中，水面上升的体积就是物体体积。",
    "cha-bei-wen-ti.html":"差对应的是“倍数差”，先用差÷倍数差求1份。",
    "chang-zheng-fang-ti-biao-mian-ji.html":"先画展开图，标出哪些面相同，再分类计算。",
    "chong-die-wen-ti.html":"总长里少算或多算的，正是重叠部分造成的。",
    "da-pei-de-xue-wen.html":"先固定第一类的一个选择，再有顺序地搭配第二类。",
    "deng-cha-qiu-he.html":"首项和末项配成一对，每一对的和相同。",
    "deng-liang-dai-huan.html":"找到两个式子里相同的量，用一个整体替换另一个整体。",
    "ding-yi-xin-yun-suan.html":"不要按旧运算猜，先把题目给的新规则完整代入。",
    "duo-bian-xing-nei-jiao-he.html":"从一个顶点向其他不相邻顶点连线，把多边形分成三角形。",
    "fang-cheng-ying-yong.html":"先用一句话写出等量关系，再把未知量放进这个关系。",
    "fang-zhen-wen-ti.html":"把每一行、每一列的和写在旁边，从限制最多的位置开始。",
    "fen-lei-mei-ju.html":"先定分类标准，再按顺序列出，列过的做标记。",
    "fen-lei-zheng-li.html":"先看题目按什么属性分组，同一对象不能漏，也不要重复。",
    "fen-shu-qiao-suan.html":"先观察分母是否能凑整、约分或裂项，再决定运算顺序。",
    "fen-shu-ying-yong.html":"圈出单位“1”，题目中的分率一定是和它比较。",
    "fu-za-fen-shu-ying-yong.html":"单位“1”发生变化时分段画线段图，不要把两个分率直接混用。",
    "fu-za-gong-cheng.html":"按人员或效率发生变化的时刻切段，每段单独算完成量。",
    "gong-cheng-wen-ti.html":"把整个工程看成1，先把完成时间换成工作效率。",
    "gu-suan.html":"先确定结果落在哪两个整十、整百或整千数之间。",
    "he-bei-wen-ti.html":"把较小量看成1份，总和对应“1+倍数”份。",
    "he-cha-wen-ti.html":"画两条线段：先从总和里拿掉差，剩下的正好平均分。",
    "he-xiang-deng-shi-zi.html":"从两边相同的加数或减数入手，同时消去相同部分。",
    "huan-yuan-wen-ti.html":"从最后结果倒着走，加变减、乘变除，顺序也要反过来。",
    "ji-he-di-ji.html":"不要凭印象数图形，按顶点、边数或大小分类做记录。",
    "ji-suan-shi-jian.html":"跨过整时的位置先分段，再把两段时间相加。",
    "ji-tu-tong-long.html":"先假设全是鸡：多出的腿每2条就说明有1只兔。",
    "jia-cheng-yuan-li.html":"分步完成用乘法，分类完成用加法；先判断是“并且”还是“或者”。",
    "jia-she-jie-ti.html":"先作一个统一假设，再计算假设结果与真实结果的差。",
    "jian-dan-yi-wei.html":"把移动前后总量写出来，找到不变的量再比较。",
    "jiao-du-ji-suan.html":"先在图上标出已知角，利用平角、周角或对顶角逐个推出。",
    "li-ti-tu-xing-ji-shu.html":"固定观察方向，按层数或小正方体露出的面分类统计。",
    "lie-che-guo-qiao.html":"列车完全通过时，车头走过的路程等于车长加桥长。",
    "liu-shui-xing-chuan.html":"顺水速度=船速+水速，逆水速度=船速-水速。",
    "luo-ji-tui-li.html":"把每条条件变成“能/不能”的标记，从唯一选择开始。",
    "nian-ling-wen-ti.html":"年龄差永远不变；过几年或几年前，两个人都要一起变。",
    "niu-chi-cao.html":"先用两种吃法求每天新长的草，再求原有草量。",
    "ping-jun-shu-wen-ti.html":"先求总量；平均数只是“总量平均分给每一份”。",
    "qi-ou-xing-fen-xi.html":"先只写奇偶：奇+奇=偶，奇+偶=奇，乘法再单独判断。",
    "qiao-qiu-mian-ji.html":"尝试平移、割补或添辅助线，把陌生图形变成熟悉图形。",
    "qiao-qiu-zhou-chang.html":"平移凹进去的边，看看能否拼成长方形的长和宽。",
    "qiao-suan-24-dian.html":"优先想24的因数对：1×24、2×12、3×8、4×6。",
    "qiao-suan-cheng-chu.html":"观察能否凑整、拆因数或先约分，别急着从左算到右。",
    "qiao-suan-jia-jian.html":"看哪些数靠近整十整百，先凑整，再把多加或少加的补回来。",
    "qie-xi-gua.html":"每切一刀先问最多增加几块，画出前3刀找增长规律。",
    "qu-sheng-miao-ce.html":"从较小局面倒推：哪些状态轮到谁都必输？",
    "ran-se.html":"按顶点、棱、面到边界的距离分类，不要逐个硬数。",
    "rong-ye-nong-du.html":"始终追踪溶质质量；加水只改变溶液总量，不改变溶质。",
    "san-jiao-xing-mian-ji.html":"先找对应的底和高，高必须垂直于所选的底。",
    "shang-ye-shu-xue.html":"先分清成本、售价和利润，百分率对应的基准量不能弄错。",
    "shu-shi-mi.html":"从个位开始，因为个位能直接告诉你进位或借位。",
    "shu-zhen-tu.html":"先算所有位置的总和，再观察中心数被重复计算了几次。",
    "shui-guan-wen-ti.html":"进水记为正、出水记为负，先求每分钟的净变化。",
    "suan-shi-mi.html":"从限制最强的一位开始试，特别留意进位和数字不能重复的条件。",
    "tian-yun-suan-fu-hao.html":"先估结果大小，再用乘除优先的规则缩小尝试范围。",
    "tu-wen-suan-shi.html":"同一种图形代表同一个数，先找只含一种图形的式子。",
    "tu-xing-bian-huan.html":"逐步记录每次移动、旋转或翻转，不要只看最后图形。",
    "tu-xing-ji-shu.html":"先按大小分类，再按左到右顺序数，数过的图形做标记。",
    "tu-xing-zu-he-fen-ge.html":"先写目标图形需要哪些边，再决定添加或移动哪一条。",
    "xiang-yu-wen-ti.html":"两人合走的总路程就是起点距离，先把速度相加。",
    "yi-duo-bu-shao.html":"总量不变，把多出的部分移给少的部分；移动量是相差量的一半。",
    "ying-kui-wen-ti.html":"两种分法造成的总差，来自每份差和份数。",
    "you-yu-shu-chu-fa.html":"被除数=除数×商+余数，而且余数必须小于除数。",
    "yuan-shan-xing-mian-ji.html":"扇形占整圆的几分之几，面积就取圆面积的同样份数。",
    "yuan-zhou-chang-hu-chang.html":"弧长占整圆周长的比例，和圆心角占360°的比例相同。",
    "yuan-zhu-yuan-zhui.html":"先分清底面积和高；圆锥体积是同底等高圆柱的三分之一。",
    "zhao-gui-lv.html":"先写相邻两项的差，再看差本身是否也有规律。",
    "zheng-fan-bi-li.html":"先判断两个量的比值不变还是乘积不变，再决定正比例或反比例。",
    "zhi-shu-wen-ti.html":"先判断两端是否栽树，再决定棵数比间隔数多1、少1或相等。",
    "zhou-qi-wen-ti.html":"找出最短重复组，用总数除以周期长度看余数。",
    "zhui-ji-wen-ti.html":"先求每分钟缩短的距离，也就是两人的速度差。",
    "zu-he-tu-xing-mian-ji.html":"先决定用“分割相加”还是“补成大图形再相减”。",
    "zui-duan-lu-xian.html":"把弯折路线展开或对称，折线变直线时最短。"
  };
  if (!clues[file]) return;

  const modelTexts = [...document.querySelectorAll("#model .model-card, #model .card")]
    .map(el => el.textContent.replace(/^模型\s*/, "").trim()).filter(Boolean);
  const modelHint = modelTexts.slice(0, 2).join("；");
  const practice = document.querySelector("#practice .practice, #practice .grid");
  if (!practice) return;

  const style = document.createElement("style");
  style.textContent = `#practice .practice-card,#practice .card{position:relative}#practice .coach-toggle{margin-top:12px;border:1px solid var(--paper-line,var(--line));background:#fffaf1;color:var(--accent);font:inherit;font-size:.88rem;font-weight:950;padding:8px 11px;border-radius:8px;cursor:pointer}#practice .coach-steps{display:none;margin-top:10px;border-left:4px solid var(--green);padding:4px 0 4px 12px}#practice .coach-steps.open{display:block}.coach-step{margin:7px 0;color:var(--muted);font-size:.92rem;line-height:1.65}.coach-step b{display:inline;color:var(--green);margin:0}.practice-note{grid-column:1/-1;color:var(--muted);font-size:.9rem;padding:10px 12px;border-top:1px dashed var(--paper-line,var(--line))}`;
  document.head.appendChild(style);

  [...practice.querySelectorAll(".practice-card, .card")].forEach((card, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "coach-toggle";
    button.textContent = "不会做？先看提示 1";
    const steps = document.createElement("div");
    steps.className = "coach-steps";
    steps.innerHTML = `<p class="coach-step"><b>提示 1：</b>${clues[file]}</p><p class="coach-step"><b>提示 2：</b>${modelHint || "回到上面的动态演示，把题目数字换进去观察数量关系。"}</p><p class="coach-step"><b>核对：</b>把结果代回第 ${index + 1} 题，逐条检查题目条件是否全部满足；只满足一部分不算做完。</p>`;
    button.addEventListener("click", () => {
      const open = steps.classList.toggle("open");
      button.textContent = open ? "收起提示，自己再试一次" : "不会做？先看提示 1";
    });
    card.append(button, steps);
  });
  const note = document.createElement("p");
  note.className = "practice-note";
  note.textContent = `本页提示只讲“${topic}”的第一步，不直接替你完成计算。能把答案代回原题并解释为什么，才算真正做会。`;
  practice.appendChild(note);
})();
