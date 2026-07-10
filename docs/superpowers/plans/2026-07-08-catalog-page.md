# 总目录页闭环 · 实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 做出总目录页 `目录.html`（数据内联、随做随长、纯双击即开），把已完成的"分数是什么"样本挂上去，跑通"目录 → 点开知识点 → 返回目录"闭环。

**Architecture:** 单个静态 `目录.html` 放项目根。目录数据是页面内一个 `<script>` 里的知识点对象数组（不 fetch 外部 JSON，绕开 `file://` 安全限制）。页面用原生 JS 按"年级 → 单元"分组渲染卡片，每张卡片链接到对应知识点 HTML。知识点页加一个"← 返回目录"链接形成闭环。全程无框架、无构建、无服务器。

**Tech Stack:** 纯 HTML + CSS + 原生 JavaScript。验证用 Node（无浏览器时对 DOM 逻辑做断言）+ 用户在浏览器双击终审。

**设计基调（沿用分数样本的"纸墨"家族，见设计文档 §6）：** 米色纸背景 `#f5efe3`、靛蓝墨水结构色 `#2b3a55`、柿子橙强调 `#d9613b`、圆润留白、图形/内容为主角。目录页也遵循，保持家族感。

**关于"测试"：** 本项目是无构建的静态页，没有测试框架，强行套 pytest 是表演。本计划的"验证"就是真实质量关（设计文档 §3）：① 能抽成逻辑的（分组、去重、字段完整）用 Node 跑断言；② 渲染/审美由用户双击终审。每个任务结束我都交待"验了什么、没验什么"。

---

## 文件结构

- **创建** `目录.html`（项目根 `C:\Users\11386\Desktop\数学\math-viz\目录.html`）：总目录页，含内联目录数据、分组渲染逻辑、样式。单一职责：陈列已完成知识点并跳转。
- **修改** `小学/分数是什么.html`：在页面顶部加一个"← 返回目录"链接（相对路径 `../目录.html`），形成闭环。只加链接与其最小样式，不动已验收通过的可视化逻辑。
- **创建** `catalog-data.js`（项目根）：**不采用**——数据内联在 `目录.html`，此文件不创建。（记录于此以免后续误建。）

**目录数据的字段契约**（`目录.html` 内 `CATALOG` 数组每个元素）：

```js
{
  id: "frac-intro",           // 永久唯一 id，字符串
  title: "分数是什么",         // 显示标题
  grade: "三年级",            // 年级（人教版分数初步认识在三年级）
  volume: "下册",             // 册次
  unit: "分数的初步认识",      // 真实人教版单元名
  action: "分解",             // 认知动作（分解/对比/变换/定位…）
  href: "小学/分数是什么.html", // 相对 目录.html 的路径
  desc: "把一个整体平均分，取出几份——圆和长条两种画面可切换", // 一句话
  done: "2026-07-08"          // 完成日期
}
```

年级排序用固定顺序数组 `GRADE_ORDER = ["一年级","二年级","三年级","四年级","五年级","六年级"]`。

---

### Task 1: 建 `目录.html` 骨架 + 内联数据 + 分组渲染

**Files:**
- Create: `C:\Users\11386\Desktop\数学\math-viz\目录.html`

- [ ] **Step 1: 写出完整的 `目录.html`**

写入以下完整内容（一次成型，含样式、数据、渲染逻辑）：

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>小学数学 · 看得见的数学</title>
<style>
  :root{
    --paper:#f5efe3; --paper-line:#e7ddc9;
    --ink:#2b3a55; --ink-soft:#5a6b86; --ink-faint:#9aa6bb;
    --accent:#d9613b; --accent-wash:#f4d9cd; --gold:#c8963e;
    --shadow: 16px 16px 34px rgba(43,58,85,.10);
  }
  *{box-sizing:border-box;margin:0;padding:0}
  body{
    font-family:"Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif;
    background:radial-gradient(circle at 16% 10%, #fbf6ec 0%, transparent 55%), var(--paper);
    color:var(--ink); min-height:100vh; padding:clamp(24px,5vw,64px) 20px 80px;
    -webkit-font-smoothing:antialiased;
  }
  .wrap{max-width:940px;margin:0 auto}
  header{margin-bottom:clamp(32px,5vw,56px)}
  .kicker{font-size:.82rem;letter-spacing:.32em;text-transform:uppercase;
    color:var(--accent);font-weight:700;margin-bottom:12px}
  h1{font-size:clamp(2rem,5.4vw,3rem);font-weight:800;letter-spacing:-.01em;line-height:1.06}
  h1 em{font-style:normal;color:var(--accent);position:relative}
  h1 em::after{content:"";position:absolute;left:-2%;right:-2%;bottom:.08em;height:.14em;
    background:var(--accent-wash);z-index:-1;border-radius:2px}
  .sub{margin-top:14px;color:var(--ink-soft);font-size:1.05rem;line-height:1.6;max-width:560px}
  .count{margin-top:18px;display:inline-flex;align-items:center;gap:8px;
    background:#efe7d6;border:1px solid var(--paper-line);border-radius:999px;
    padding:6px 16px;font-size:.9rem;font-weight:600;color:var(--ink-soft)}
  .count b{color:var(--accent);font-weight:800}

  .grade-group{margin-bottom:clamp(30px,4vw,48px)}
  .grade-title{display:flex;align-items:baseline;gap:14px;margin-bottom:20px}
  .grade-title h2{font-size:1.5rem;font-weight:800;color:var(--ink)}
  .grade-title .line{flex:1;height:2px;
    background:repeating-linear-gradient(90deg,var(--paper-line) 0 8px,transparent 8px 16px)}
  .unit-label{font-size:.82rem;color:var(--ink-faint);font-weight:600;
    margin:0 0 12px 2px;letter-spacing:.04em}

  .cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:18px}
  a.card{
    display:block;text-decoration:none;color:inherit;
    background:linear-gradient(180deg,#fdfaf3,#f7f1e6);
    border:1px solid var(--paper-line);border-radius:20px;
    padding:22px 22px 20px;box-shadow:var(--shadow);
    transition:transform .26s cubic-bezier(.22,1,.36,1),box-shadow .26s;
    position:relative;overflow:hidden;
  }
  a.card:hover{transform:translateY(-4px);box-shadow:22px 22px 42px rgba(43,58,85,.14)}
  a.card::after{content:"→";position:absolute;right:20px;bottom:16px;
    color:var(--accent);font-weight:800;font-size:1.2rem;opacity:0;transform:translateX(-6px);
    transition:all .26s cubic-bezier(.22,1,.36,1)}
  a.card:hover::after{opacity:1;transform:translateX(0)}
  .card .tag{display:inline-block;font-size:.72rem;font-weight:700;letter-spacing:.06em;
    color:var(--accent);background:var(--accent-wash);border-radius:6px;padding:3px 9px;margin-bottom:12px}
  .card h3{font-size:1.24rem;font-weight:800;margin-bottom:8px;line-height:1.2}
  .card p{font-size:.92rem;color:var(--ink-soft);line-height:1.55;padding-right:20px}

  .empty{text-align:center;color:var(--ink-faint);padding:60px 20px;font-size:1.05rem}
  footer{margin-top:60px;text-align:center;color:var(--ink-faint);font-size:.85rem}
</style>
</head>
<body>
  <div class="wrap">
    <header>
      <div class="kicker">人教版 · 小学数学</div>
      <h1>看得见的<em>数学</em></h1>
      <p class="sub">每一个知识点，都是一张能动手拖、能亲眼看见的画面。从小学地基一点一点补起。</p>
      <div class="count" id="count"></div>
    </header>

    <main id="catalog"></main>

    <footer>随做随长 · 这里只放已经做透、能用的知识点</footer>
  </div>

<script>
(() => {
  "use strict";

  // ===== 目录数据（随做随长：只登记已完成的知识点）=====
  const CATALOG = [
    {
      id: "frac-intro",
      title: "分数是什么",
      grade: "三年级",
      volume: "下册",
      unit: "分数的初步认识",
      action: "分解",
      href: "小学/分数是什么.html",
      desc: "把一个整体平均分，取出几份——圆和长条两种画面可切换。",
      done: "2026-07-08"
    }
  ];

  const GRADE_ORDER = ["一年级","二年级","三年级","四年级","五年级","六年级"];

  // 分组：grade -> unit -> [items]
  function groupCatalog(items){
    const byGrade = new Map();
    for(const it of items){
      if(!byGrade.has(it.grade)) byGrade.set(it.grade, new Map());
      const byUnit = byGrade.get(it.grade);
      if(!byUnit.has(it.unit)) byUnit.set(it.unit, []);
      byUnit.get(it.unit).push(it);
    }
    return byGrade;
  }

  function gradeRank(g){
    const i = GRADE_ORDER.indexOf(g);
    return i === -1 ? 999 : i;
  }

  function render(){
    const root = document.getElementById("catalog");
    const countEl = document.getElementById("count");
    countEl.innerHTML = `已完成 <b>${CATALOG.length}</b> 个知识点`;

    if(CATALOG.length === 0){
      root.innerHTML = `<div class="empty">还没有已完成的知识点。做好一个，这里就出现一个。</div>`;
      return;
    }

    const byGrade = groupCatalog(CATALOG);
    const grades = [...byGrade.keys()].sort((a,b)=>gradeRank(a)-gradeRank(b));

    let html = "";
    for(const grade of grades){
      html += `<section class="grade-group"><div class="grade-title"><h2>${grade}</h2><div class="line"></div></div>`;
      const byUnit = byGrade.get(grade);
      for(const [unit, items] of byUnit){
        html += `<div class="unit-block"><div class="unit-label">${unit}</div><div class="cards">`;
        for(const it of items){
          html += `<a class="card" href="${it.href}">
            <span class="tag">${it.action}</span>
            <h3>${it.title}</h3>
            <p>${it.desc}</p>
          </a>`;
        }
        html += `</div></div>`;
      }
      html += `</section>`;
    }
    root.innerHTML = html;
  }

  // 暴露给验证脚本
  window.__CATALOG__ = CATALOG;
  window.__groupCatalog__ = groupCatalog;

  render();
})();
</script>
</body>
</html>
```

- [ ] **Step 2: 用 Node 对目录逻辑做断言（数学/逻辑正确性这一半）**

创建临时验证脚本 `scratchpad/verify_catalog.mjs`（把 `目录.html` 里 `CATALOG`、`GRADE_ORDER`、`groupCatalog`、`gradeRank` 的逻辑复制过来，断言以下几条），运行 `node scratchpad/verify_catalog.mjs`：

```js
// 复制 CATALOG / GRADE_ORDER / groupCatalog / gradeRank 到这里（保持与 目录.html 一致）
let pass=0, fail=0;
function check(n,c,d=""){ c?pass++:(fail++,console.log(`❌ ${n} ${d}`)); }

// 1. 每条数据字段完整
const REQUIRED = ["id","title","grade","volume","unit","action","href","desc","done"];
for(const it of CATALOG){
  for(const k of REQUIRED) check(`字段 ${k} 存在于 ${it.id}`, it[k]!==undefined && it[k]!=="" );
}
// 2. id 唯一
const ids = CATALOG.map(x=>x.id);
check("id 全局唯一", new Set(ids).size === ids.length);
// 3. 分组不丢件：分组后所有 items 数量之和 == 原始数量
const byGrade = groupCatalog(CATALOG);
let counted=0;
for(const byUnit of byGrade.values()) for(const arr of byUnit.values()) counted+=arr.length;
check("分组不丢件", counted === CATALOG.length, `(分组后${counted} vs 原始${CATALOG.length})`);
// 4. 年级排序：已知年级 rank 严格递增且都能识别
for(const it of CATALOG) check(`年级 ${it.grade} 可识别`, GRADE_ORDER.includes(it.grade));

console.log(`\n结果：${pass} 通过, ${fail} 失败`);
process.exit(fail>0?1:0);
```

Expected: `结果：N 通过, 0 失败`（当前 1 条数据，约 12 条断言全过）。

- [ ] **Step 3: 交待"验了什么、没验什么"，然后交给用户双击终审**

不说空的"做完了"。明确交待：
- ✅ 已验（Node 断言）：目录数据字段完整、id 唯一、分组不丢件、年级可识别。
- ⚠️ 未验：`目录.html` 在浏览器里的**实际渲染与审美**（卡片好不好看、hover 动效、布局）——需要用户双击 `目录.html` 看。
- 请用户双击 [目录.html](../../../目录.html) 终审外观。

---

### Task 2: 给分数样本加"← 返回目录"链接，形成闭环

**Files:**
- Modify: `C:\Users\11386\Desktop\数学\math-viz\小学\分数是什么.html`

- [ ] **Step 1: 在 `<body>` 开头、`<header>` 之前插入返回链接**

在 `分数是什么.html` 的 `<body>` 标签之后、`<header>` 之前，插入：

```html
  <a href="../目录.html" class="back-link">← 返回目录</a>
```

- [ ] **Step 2: 在 `<style>` 末尾（`</style>` 之前）加返回链接的样式**

沿用纸墨基调，安静不抢戏：

```css
  .back-link{
    position:fixed;left:clamp(14px,2.5vw,28px);top:clamp(14px,2.5vw,28px);z-index:10;
    text-decoration:none;color:var(--ink-soft);font-weight:700;font-size:.92rem;
    background:#fdfaf3;border:1px solid var(--paper-line);border-radius:999px;
    padding:8px 16px;box-shadow:0 3px 10px rgba(43,58,85,.10);
    transition:all .22s cubic-bezier(.22,1,.36,1);
  }
  .back-link:hover{color:var(--accent);border-color:var(--accent-soft);transform:translateX(-2px)}
```

- [ ] **Step 3: 验证闭环存在（逻辑检查）**

运行一条 grep 断言，确认链接与其目标一致：

Run: `grep -c 'href="../目录.html"' "C:/Users/11386/Desktop/数学/math-viz/小学/分数是什么.html"`
Expected: `1`（恰好一个返回链接）

并确认目标文件存在：
Run: `test -f "C:/Users/11386/Desktop/数学/math-viz/目录.html" && echo "目标存在"`
Expected: `目标存在`

- [ ] **Step 4: 交待验证情况**

- ✅ 已验：返回链接存在且唯一、目标 `目录.html` 文件真实存在、相对路径 `../目录.html` 从 `小学/` 指向根正确。
- ⚠️ 未验：返回链接的实际外观 / fixed 定位有没有遮住分数标题——需用户双击看。
- 保证：未改动分数可视化逻辑（只加了一个链接和它的样式），71 条数学断言不受影响。

---

### Task 3: 端到端闭环终审（用户双击）

**Files:** 无（纯验证）

- [ ] **Step 1: 汇总"验了什么、没验什么"给用户**

我这一半（能抽成逻辑的）已用 Node/grep 断言验过：目录数据完整、分组正确、返回链接存在且路径正确、目标文件存在。

浏览器渲染这一半我若连不上浏览器则无法自验，交给用户。

- [ ] **Step 2: 请用户走一遍闭环**

请用户：
1. 双击打开 `目录.html` → 应看到"三年级 / 分数的初步认识"下有一张"分数是什么"卡片，右上角显示"已完成 1 个知识点"。
2. 点卡片 → 跳到分数可视化页。
3. 点左上角"← 返回目录" → 回到目录页。

- [ ] **Step 3: 根据用户反馈定夺**

- 闭环通 + 外观 OK → 第一阶段完成。之后按"深度优先、逐个验收、交付附验证说明"滚动做下一个知识点（下一个做哪个由用户定）。
- 有问题 → 按反馈修，重新交待验证情况。

---

## Self-Review（对照设计文档）

**1. Spec 覆盖：**
- §8 数据内联进 `目录.html`、双击即开 → Task 1 ✅
- §4 随做随长、只登记已完成、无空占位 → `CATALOG` 只含 1 条真货 + 空态处理 ✅
- §4 真实人教版单元名（分数初步认识在三年级下册）→ 数据契约已按真实教材填 ✅
- §6 纸墨设计基调保持家族感 → 目录页复用同一套 CSS 变量 ✅
- §3 交付透明"验了什么、没验什么" → 每个 Task 都有"交待验证"步骤 ✅
- §10 下一步"跑通目录→点开知识点闭环" → Task 2/3 加返回链接 + 端到端终审 ✅

**2. Placeholder 扫描：** 无 TBD/TODO/"稍后实现"；每个代码步骤都是完整可粘贴内容。✅

**3. 类型/命名一致性：** `CATALOG`、`groupCatalog`、`gradeRank`、`GRADE_ORDER` 在 Task 1 定义并在验证脚本中沿用同名；字段契约（id/title/grade/volume/unit/action/href/desc/done）在数据、验证断言、卡片渲染三处一致。✅

**已知非阻塞项：** 无浏览器连接时，渲染/审美这一半由用户终审——这正是设计文档 §3 选定的 B 模式（用户终审 + Claude 交待验证边界），非缺陷。
