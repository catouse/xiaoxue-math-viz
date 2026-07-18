(() => {
  "use strict";
  const CATALOG = [
  {
    "id": "prep-count",
    "title": "数一数 · 比多少",
    "grade": "一年级",
    "volume": "上册",
    "unit": "准备课",
    "action": "对应",
    "href": "准备课数一数.html",
    "desc": "逐个点数，再用一一对应连线比多少——不用会数数就知道谁多。"
  },
  {
    "id": "position",
    "title": "位置",
    "grade": "一年级",
    "volume": "上册",
    "unit": "位置",
    "action": "定位",
    "href": "位置.html",
    "desc": "上下左右前后都是相对的——让小熊转个身，左右和前后都会换。"
  },
  {
    "id": "num-1to5",
    "title": "1~5的认识和加减法",
    "grade": "一年级",
    "volume": "上册",
    "unit": "1~5的认识和加减法",
    "action": "对应",
    "href": "1到5的认识.html",
    "desc": "数字就是那么多个东西；加是合起来，减是拿走。"
  },
  {
    "id": "shapes-1",
    "title": "认识图形（一）",
    "grade": "一年级",
    "volume": "上册",
    "unit": "认识图形（一）",
    "action": "分类",
    "href": "认识图形一.html",
    "desc": "把物体按形状归类：长方体、正方体、圆柱、球。"
  },
  {
    "id": "num-6to10",
    "title": "6~10的认识和加减法",
    "grade": "一年级",
    "volume": "上册",
    "unit": "6~10的认识和加减法",
    "action": "对应",
    "href": "6到10的认识.html",
    "desc": "用十格阵摆 6~10，为“凑十”埋下伏笔；加减也在格子里看。"
  },
  {
    "id": "num-11to20",
    "title": "11~20各数的认识",
    "grade": "一年级",
    "volume": "上册",
    "unit": "11~20各数的认识",
    "action": "分解",
    "href": "11到20的认识.html",
    "desc": "十几，就是“一个十”和“几个一”——满十根就捆成一捆。"
  },
  {
    "id": "clock",
    "title": "认识钟表",
    "grade": "一年级",
    "volume": "上册",
    "unit": "认识钟表",
    "action": "变换",
    "href": "认识钟表.html",
    "desc": "拖分针，时针跟着走——认整时和半时，半时的时针在两数中间。"
  },
  {
    "id": "carry-add",
    "title": "凑十法 · 20以内进位加法",
    "grade": "一年级",
    "volume": "上册",
    "unit": "20以内的进位加法",
    "action": "变换",
    "href": "凑十法.html",
    "desc": "9加5怎么算？借1个先把9凑成10，剩下的直接加。"
  },
  {
    "id": "shapes-2",
    "title": "认识图形（二）",
    "grade": "一年级",
    "volume": "下册",
    "unit": "认识图形（二）",
    "action": "变换",
    "href": "认识图形二.html",
    "desc": "平面图形从哪来？立体图形的一个面印下来——再用小图拼大图。"
  },
  {
    "id": "sub-borrow",
    "title": "破十法 · 20以内退位减法",
    "grade": "一年级",
    "volume": "下册",
    "unit": "20以内的退位减法",
    "action": "变换",
    "href": "破十法.html",
    "desc": "13减8，个位不够减？把那个“十”破开来减——和凑十法正好相反。"
  },
  {
    "id": "classify",
    "title": "分类与整理",
    "grade": "一年级",
    "volume": "下册",
    "unit": "分类与整理",
    "action": "分类",
    "href": "分类与整理.html",
    "desc": "同一堆东西，按颜色分、按形状分，分出的堆不一样——数出象形统计图。"
  },
  {
    "id": "num-100",
    "title": "100以内数的认识",
    "grade": "一年级",
    "volume": "下册",
    "unit": "100以内数的认识",
    "action": "分解",
    "href": "100以内数的认识.html",
    "desc": "几十几就是几个十和几个一；百数表里点一个，看它的行和列。"
  },
  {
    "id": "money",
    "title": "认识人民币",
    "grade": "一年级",
    "volume": "下册",
    "unit": "认识人民币",
    "action": "对应",
    "href": "认识人民币.html",
    "desc": "元角分怎么换？同一个钱数能用不同面值凑——试着付钱找零。"
  },
  {
    "id": "addsub-100",
    "title": "100以内的加法和减法（一）",
    "grade": "一年级",
    "volume": "下册",
    "unit": "100以内的加法和减法（一）",
    "action": "变换",
    "href": "100以内加减法.html",
    "desc": "个位和个位算、十位和十位算——相同数位对齐了再加减。"
  },
  {
    "id": "pattern",
    "title": "找规律",
    "grade": "一年级",
    "volume": "下册",
    "unit": "找规律",
    "action": "定位",
    "href": "找规律.html",
    "desc": "红蓝红蓝……接下来是什么？找出重复的单元或每次变化的量。"
  },
  {
    "id": "length-unit",
    "title": "长度单位（厘米和米）",
    "grade": "二年级",
    "volume": "上册",
    "unit": "长度单位",
    "action": "对应",
    "href": "长度单位.html",
    "desc": "用尺子量一量，认识厘米有多长；1米=100厘米。"
  },
  {
    "id": "addsub-100b",
    "title": "100以内加减法（二）· 竖式",
    "grade": "二年级",
    "volume": "上册",
    "unit": "100以内的加法和减法（二）",
    "action": "变换",
    "href": "100以内加减法二.html",
    "desc": "竖式怎么进位、怎么退位？个位满十进一、不够减就拆一捆借十。"
  },
  {
    "id": "angle",
    "title": "角的初步认识",
    "grade": "二年级",
    "volume": "上册",
    "unit": "角的初步认识",
    "action": "变换",
    "href": "角的初步认识.html",
    "desc": "拖开两条边看角的大小——角只看张开程度，和边画多长无关。"
  },
  {
    "id": "mult-1",
    "title": "表内乘法（一）· 2~6的口诀",
    "grade": "二年级",
    "volume": "上册",
    "unit": "表内乘法（一）",
    "action": "分解",
    "href": "表内乘法一.html",
    "desc": "乘法就是几个几相加——点阵行×列，口诀是这么来的。"
  },
  {
    "id": "observe-1",
    "title": "观察物体（一）",
    "grade": "二年级",
    "volume": "上册",
    "unit": "观察物体（一）",
    "action": "变换",
    "href": "观察物体一.html",
    "desc": "同一个物体，从前面、上面、侧面看，形状不一样。"
  },
  {
    "id": "mult-2",
    "title": "表内乘法（二）· 7~9的口诀",
    "grade": "二年级",
    "volume": "上册",
    "unit": "表内乘法（二）",
    "action": "分解",
    "href": "表内乘法二.html",
    "desc": "接着点阵学 7、8、9 的口诀，再看整张九九乘法表的规律。"
  },
  {
    "id": "time-hm",
    "title": "认识时间（几时几分）",
    "grade": "二年级",
    "volume": "上册",
    "unit": "认识时间",
    "action": "变换",
    "href": "认识时间.html",
    "desc": "比钟表深一层：分针指几就是几个5分，1时=60分。"
  },
  {
    "id": "combos",
    "title": "数学广角 — 搭配",
    "grade": "二年级",
    "volume": "上册",
    "unit": "数学广角—搭配（一）",
    "action": "定位",
    "href": "搭配.html",
    "desc": "几件上衣配几条裤子有几种搭法？连线枚举，总数=a×b。"
  },
  {
    "id": "data-collect",
    "title": "数据收集整理",
    "grade": "二年级",
    "volume": "下册",
    "unit": "数据收集整理",
    "action": "对比",
    "href": "数据收集整理.html",
    "desc": "把投票和记录整理成条形图，一眼看出谁多谁少。"
  },
  {
    "id": "division-1",
    "title": "表内除法（一）",
    "grade": "二年级",
    "volume": "下册",
    "unit": "表内除法（一）",
    "action": "分解",
    "href": "表内除法一.html",
    "desc": "除法从平均分里长出来：每几个一组，能分几组。"
  },
  {
    "id": "motion-1",
    "title": "图形的运动（一）",
    "grade": "二年级",
    "volume": "下册",
    "unit": "图形的运动（一）",
    "action": "变换",
    "href": "图形的运动一.html",
    "desc": "平移只改变位置，不改变图形的大小和形状。"
  },
  {
    "id": "division-2",
    "title": "表内除法（二）",
    "grade": "二年级",
    "volume": "下册",
    "unit": "表内除法（二）",
    "action": "分解",
    "href": "表内除法二.html",
    "desc": "用 7、8、9 的口诀反着想除法，乘除互相对应。"
  },
  {
    "id": "mixed-ops-2",
    "title": "混合运算",
    "grade": "二年级",
    "volume": "下册",
    "unit": "混合运算",
    "action": "变换",
    "href": "混合运算.html",
    "desc": "有括号先算括号，没有括号先乘除后加减。"
  },
  {
    "id": "division-remainder",
    "title": "有余数的除法",
    "grade": "二年级",
    "volume": "下册",
    "unit": "有余数的除法",
    "action": "分解",
    "href": "有余数的除法.html",
    "desc": "分不完会剩下余数，余数一定要比除数小。"
  },
  {
    "id": "num-10000",
    "title": "万以内数的认识",
    "grade": "二年级",
    "volume": "下册",
    "unit": "万以内数的认识",
    "action": "分解",
    "href": "万以内数的认识.html",
    "desc": "从千位、百位、十位、个位看几千几百几十几。"
  },
  {
    "id": "gram-kg",
    "title": "克和千克",
    "grade": "二年级",
    "volume": "下册",
    "unit": "克和千克",
    "action": "换算",
    "href": "克和千克.html",
    "desc": "1 千克 = 1000 克，轻重单位也能换算。"
  },
  {
    "id": "reasoning",
    "title": "数学广角 — 推理",
    "grade": "二年级",
    "volume": "下册",
    "unit": "数学广角—推理",
    "action": "判断",
    "href": "推理.html",
    "desc": "线索多就画表格，把不可能的排除掉。"
  },
  {
    "id": "time-second",
    "title": "时、分、秒",
    "grade": "三年级",
    "volume": "上册",
    "unit": "时、分、秒",
    "action": "换算",
    "href": "时分秒.html",
    "desc": "秒针走一圈是 60 秒；把几分几秒拆成总秒数来看。"
  },
  {
    "id": "addsub-10000a",
    "title": "万以内的加法和减法（一）",
    "grade": "三年级",
    "volume": "上册",
    "unit": "万以内的加法和减法（一）",
    "action": "变换",
    "href": "万以内加减法一.html",
    "desc": "三位数加减先估算，再把相同数位对齐计算。"
  },
  {
    "id": "measure-grade3",
    "title": "测量（分米和厘米）",
    "grade": "三年级",
    "volume": "上册",
    "unit": "测量",
    "action": "换算",
    "href": "测量.html",
    "desc": "分米和厘米十进一：1 分米 = 10 厘米，拖尺子看长度换算。"
  },
  {
    "id": "addsub-10000b",
    "title": "万以内的加法和减法（二）",
    "grade": "三年级",
    "volume": "上册",
    "unit": "万以内的加法和减法（二）",
    "action": "变换",
    "href": "万以内加减法二.html",
    "desc": "连续进位和连续退位，本质仍是十进制交换。"
  },
  {
    "id": "times-meaning",
    "title": "倍的认识",
    "grade": "三年级",
    "volume": "上册",
    "unit": "倍的认识",
    "action": "分解",
    "href": "倍的认识.html",
    "desc": "倍不是多几个，而是几份同样多；把“1份”和“几倍”摆出来。"
  },
  {
    "id": "mult-one-digit",
    "title": "多位数乘一位数",
    "grade": "三年级",
    "volume": "上册",
    "unit": "多位数乘一位数",
    "action": "分解",
    "href": "多位数乘一位数.html",
    "desc": "把多位数按百、十、个拆开，再分别乘一位数。"
  },
  {
    "id": "rectangle-square",
    "title": "长方形和正方形",
    "grade": "三年级",
    "volume": "上册",
    "unit": "长方形和正方形",
    "action": "变换",
    "href": "长方形和正方形.html",
    "desc": "拖动长和宽，沿着边围一圈，看周长公式怎么来。"
  },
  {
    "id": "frac-intro",
    "title": "分数是什么",
    "grade": "三年级",
    "volume": "上册",
    "unit": "分数的初步认识",
    "action": "分解",
    "href": "分数是什么.html",
    "desc": "把一个整体平均分，取出几份——圆和长条两种画面可切换。"
  },
  {
    "id": "set-venn",
    "title": "数学广角 — 集合",
    "grade": "三年级",
    "volume": "上册",
    "unit": "数学广角—集合",
    "action": "对比",
    "href": "集合.html",
    "desc": "两个圈有重叠，中间的人只能算一次；用集合图看清重复。"
  },
  {
    "id": "direction-1",
    "title": "位置与方向（一）",
    "grade": "三年级",
    "volume": "下册",
    "unit": "位置与方向（一）",
    "action": "定位",
    "href": "位置与方向一.html",
    "desc": "从东南西北扩展到八个方向，在图上描述位置和路线。"
  },
  {
    "id": "division-one-digit",
    "title": "除数是一位数的除法",
    "grade": "三年级",
    "volume": "下册",
    "unit": "除数是一位数的除法",
    "action": "分解",
    "href": "除数是一位数的除法.html",
    "desc": "从最高位开始一位一位分，余数必须小于除数。"
  },
  {
    "id": "double-stat-table",
    "title": "复式统计表",
    "grade": "三年级",
    "volume": "下册",
    "unit": "复式统计表",
    "action": "对比",
    "href": "复式统计表.html",
    "desc": "一张表同时看两类信息，行合计、列合计都能比较。"
  },
  {
    "id": "mult-two-digit",
    "title": "两位数乘两位数",
    "grade": "三年级",
    "volume": "下册",
    "unit": "两位数乘两位数",
    "action": "分解",
    "href": "两位数乘两位数.html",
    "desc": "把两位数拆成整十和个位，分别乘再合起来。"
  },
  {
    "id": "area-intro",
    "title": "面积",
    "grade": "三年级",
    "volume": "下册",
    "unit": "面积",
    "action": "分解",
    "href": "面积.html",
    "desc": "周长看边线，面积看里面铺了多少个单位正方形。"
  },
  {
    "id": "date-calendar",
    "title": "年、月、日",
    "grade": "三年级",
    "volume": "下册",
    "unit": "年、月、日",
    "action": "定位",
    "href": "年月日.html",
    "desc": "大月小月各有多少天？选一个日期，看它是一年中的第几天。"
  },
  {
    "id": "decimal-intro",
    "title": "小数的初步认识",
    "grade": "三年级",
    "volume": "下册",
    "unit": "小数的初步认识",
    "action": "对应",
    "href": "小数的初步认识.html",
    "desc": "从几元几角看一位小数：0.1 元就是 1 角。"
  },
  {
    "id": "combos-2",
    "title": "数学广角 — 搭配（二）",
    "grade": "三年级",
    "volume": "下册",
    "unit": "数学广角—搭配（二）",
    "action": "定位",
    "href": "搭配二.html",
    "desc": "有顺序地连线枚举，做到不重复也不遗漏。"
  },
  {
    "id": "big-number",
    "title": "大数的认识",
    "grade": "四年级",
    "volume": "上册",
    "unit": "大数的认识",
    "action": "分解",
    "href": "大数的认识.html",
    "desc": "同一个数字站在不同数位上，表示的大小完全不同。"
  },
  {
    "id": "hectare-km2",
    "title": "公顷和平方千米",
    "grade": "四年级",
    "volume": "上册",
    "unit": "公顷和平方千米",
    "action": "换算",
    "href": "公顷和平方千米.html",
    "desc": "把 1 平方千米拆成 100 个公顷，看大面积单位之间的进率。"
  },
  {
    "id": "angle-measure",
    "title": "角的度量",
    "grade": "四年级",
    "volume": "上册",
    "unit": "角的度量",
    "action": "变换",
    "href": "角的度量.html",
    "desc": "拖动一条边，从锐角、直角、钝角一路看到平角。"
  },
  {
    "id": "mult-3x2",
    "title": "三位数乘两位数",
    "grade": "四年级",
    "volume": "上册",
    "unit": "三位数乘两位数",
    "action": "分解",
    "href": "三位数乘两位数.html",
    "desc": "把两位数拆成个位和整十，分别乘，再把部分积合起来。"
  },
  {
    "id": "parallelogram-trapezoid",
    "title": "平行四边形和梯形",
    "grade": "四年级",
    "volume": "上册",
    "unit": "平行四边形和梯形",
    "action": "变换",
    "href": "平行四边形和梯形.html",
    "desc": "拖动上底、下底和偏移，看一组平行还是两组平行。"
  },
  {
    "id": "division-2digit",
    "title": "除数是两位数的除法",
    "grade": "四年级",
    "volume": "上册",
    "unit": "除数是两位数的除法",
    "action": "分解",
    "href": "除数是两位数的除法.html",
    "desc": "先估商，再用商乘除数加余数检查，余数必须小于除数。"
  },
  {
    "id": "bar-chart",
    "title": "条形统计图",
    "grade": "四年级",
    "volume": "上册",
    "unit": "条形统计图",
    "action": "对比",
    "href": "条形统计图.html",
    "desc": "把数据变成高低不同的条，一眼比较谁多谁少。"
  },
  {
    "id": "optimize",
    "title": "数学广角 — 优化",
    "grade": "四年级",
    "volume": "上册",
    "unit": "数学广角—优化",
    "action": "定位",
    "href": "优化.html",
    "desc": "用烙饼问题看怎样安排更省时间，让空闲尽量少。"
  },
  {
    "id": "four-operations",
    "title": "四则运算",
    "grade": "四年级",
    "volume": "下册",
    "unit": "四则运算",
    "action": "变换",
    "href": "四则运算.html",
    "desc": "同样的数，括号和运算顺序一变，结果就可能不同。"
  },
  {
    "id": "observe-2",
    "title": "观察物体（二）",
    "grade": "四年级",
    "volume": "下册",
    "unit": "观察物体（二）",
    "action": "变换",
    "href": "观察物体二.html",
    "desc": "同一堆小方块，从前面、上面、侧面看到的平面图形不同。"
  },
  {
    "id": "operation-laws",
    "title": "运算定律",
    "grade": "四年级",
    "volume": "下册",
    "unit": "运算定律",
    "action": "分解",
    "href": "运算定律.html",
    "desc": "把乘法分配律拆开看：整体乘一个数，也能分开乘再相加。"
  },
  {
    "id": "decimal-meaning",
    "title": "小数的意义和性质",
    "grade": "四年级",
    "volume": "下册",
    "unit": "小数的意义和性质",
    "action": "分解",
    "href": "小数的意义和性质.html",
    "desc": "从个位、十分位、百分位看小数的数位和计数单位。"
  },
  {
    "id": "triangle",
    "title": "三角形",
    "grade": "四年级",
    "volume": "下册",
    "unit": "三角形",
    "action": "判断",
    "href": "三角形.html",
    "desc": "拖动三条边，看任意两边之和是否大于第三边。"
  },
  {
    "id": "decimal-add-sub",
    "title": "小数加减法",
    "grade": "四年级",
    "volume": "下册",
    "unit": "小数加减法",
    "action": "对应",
    "href": "小数加减法.html",
    "desc": "小数加减法要让小数点对齐，本质是相同数位对齐。"
  },
  {
    "id": "motion-2",
    "title": "图形的运动（二）",
    "grade": "四年级",
    "volume": "下册",
    "unit": "图形的运动（二）",
    "action": "变换",
    "href": "图形的运动二.html",
    "desc": "平移只改变图形的位置，不改变图形的大小和形状。"
  },
  {
    "id": "average-chart",
    "title": "平均数与条形统计图",
    "grade": "四年级",
    "volume": "下册",
    "unit": "平均数与条形统计图",
    "action": "对比",
    "href": "平均数与条形统计图.html",
    "desc": "把条形图拉成一条平均线，看平均数怎样代表整体水平。"
  },
  {
    "id": "chicken-rabbit",
    "title": "数学广角 — 鸡兔同笼",
    "grade": "四年级",
    "volume": "下册",
    "unit": "数学广角—鸡兔同笼",
    "action": "假设",
    "href": "鸡兔同笼.html",
    "desc": "先假设全是鸡，多出来的腿每 2 条就换成 1 只兔。"
  },
  {
    "id": "dec-mul",
    "title": "小数乘法",
    "grade": "五年级",
    "volume": "上册",
    "unit": "小数乘法",
    "action": "变换",
    "href": "小数乘法.html",
    "desc": "积的小数点点在哪？因数一共几位小数，积就几位——面积模型看明白。"
  },
  {
    "id": "position-pair",
    "title": "位置（数对）",
    "grade": "五年级",
    "volume": "上册",
    "unit": "位置",
    "action": "定位",
    "href": "位置数对.html",
    "desc": "用数对（列, 行）精确定位一个点——先列后行，(2,3)≠(3,2)。"
  },
  {
    "id": "dec-div",
    "title": "小数除法",
    "grade": "五年级",
    "volume": "上册",
    "unit": "小数除法",
    "action": "变换",
    "href": "小数除法.html",
    "desc": "除数是小数怎么办？两个小数点一起右移，把它变成整数来除。"
  },
  {
    "id": "probability",
    "title": "可能性",
    "grade": "五年级",
    "volume": "上册",
    "unit": "可能性",
    "action": "对应",
    "href": "可能性.html",
    "desc": "一定、可能、不可能——摸球调数量，看可能性怎么变大变小。"
  },
  {
    "id": "equation",
    "title": "简易方程",
    "grade": "五年级",
    "volume": "上册",
    "unit": "简易方程",
    "action": "变换",
    "href": "简易方程.html",
    "desc": "把方程看成天平：两边一起加减、一起分，把 x 单独留下来。"
  },
  {
    "id": "polygon-area",
    "title": "多边形的面积",
    "grade": "五年级",
    "volume": "上册",
    "unit": "多边形的面积",
    "action": "变换",
    "href": "多边形的面积.html",
    "desc": "剪一剪、拼一拼——平行四边形、三角形、梯形的面积公式是这么来的。"
  },
  {
    "id": "plant-tree",
    "title": "数学广角 — 植树问题",
    "grade": "五年级",
    "volume": "上册",
    "unit": "数学广角—植树问题",
    "action": "对应",
    "href": "植树问题.html",
    "desc": "两端都种为什么要+1？间隔数和棵数差一个——数点和数段不一样。"
  },
  {
    "id": "observe-3",
    "title": "观察物体（三）",
    "grade": "五年级",
    "volume": "下册",
    "unit": "观察物体（三）",
    "action": "变换",
    "href": "观察物体三.html",
    "desc": "反过来：给你前面和上面看到的形状，你能把小方块搭出来吗？"
  },
  {
    "id": "factor-multiple",
    "title": "因数与倍数",
    "grade": "五年级",
    "volume": "下册",
    "unit": "因数与倍数",
    "action": "分类",
    "href": "因数与倍数.html",
    "desc": "因数成对出现（摆长方形）；2/3/5的倍数特征；质数与合数。"
  },
  {
    "id": "cuboid",
    "title": "长方体和正方体",
    "grade": "五年级",
    "volume": "下册",
    "unit": "长方体和正方体",
    "action": "变换",
    "href": "长方体和正方体.html",
    "desc": "展开成平面看表面积、用小方块填满看体积——公式是这么来的。"
  },
  {
    "id": "frac-meaning",
    "title": "分数的意义和性质",
    "grade": "五年级",
    "volume": "下册",
    "unit": "分数的意义和性质",
    "action": "变换",
    "href": "分数的意义和性质.html",
    "desc": "分数就是除法；分子分母同乘同除大小不变——约分通分靠的就是它。"
  },
  {
    "id": "motion-3",
    "title": "图形的运动（三）· 旋转",
    "grade": "五年级",
    "volume": "下册",
    "unit": "图形的运动（三）",
    "action": "变换",
    "href": "图形的运动三.html",
    "desc": "旋转三要素：中心、方向、角度——每个点绕中心转相同角度、距离不变。"
  },
  {
    "id": "frac-addsub",
    "title": "分数的加法和减法",
    "grade": "五年级",
    "volume": "下册",
    "unit": "分数的加法和减法",
    "action": "变换",
    "href": "分数的加法和减法.html",
    "desc": "异分母为什么不能直接加？格子不一样大——先通分变成一样大再合。"
  },
  {
    "id": "line-chart",
    "title": "折线统计图",
    "grade": "五年级",
    "volume": "下册",
    "unit": "折线统计图",
    "action": "对应",
    "href": "折线统计图.html",
    "desc": "折线看的是趋势：哪段在升、哪段在降、最高最低在哪。"
  },
  {
    "id": "phone-call",
    "title": "数学广角 — 打电话",
    "grade": "五年级",
    "volume": "下册",
    "unit": "数学广角—打电话",
    "action": "对应",
    "href": "打电话.html",
    "desc": "怎样最快通知全班？每分钟知道的人翻倍，比一个个打快得多。"
  },
  {
    "id": "frac-mul",
    "title": "分数乘法",
    "grade": "六年级",
    "volume": "上册",
    "unit": "分数乘法",
    "action": "变换",
    "href": "分数乘法.html",
    "desc": "3/4的2/3是多少？取一部分的一部分——面积一重叠就看出来了。"
  },
  {
    "id": "position-dir-2",
    "title": "位置与方向（二）",
    "grade": "六年级",
    "volume": "上册",
    "unit": "位置与方向（二）",
    "action": "定位",
    "href": "位置与方向二.html",
    "desc": "北偏东30°、5千米——用方向加角度加距离，精确定位一个点。"
  },
  {
    "id": "frac-div",
    "title": "分数除法",
    "grade": "六年级",
    "volume": "上册",
    "unit": "分数除法",
    "action": "变换",
    "href": "分数除法.html",
    "desc": "除以一个数为什么等于乘它的倒数？数一数“里面有几个”就懂了。"
  },
  {
    "id": "ratio",
    "title": "比",
    "grade": "六年级",
    "volume": "上册",
    "unit": "比",
    "action": "分类",
    "href": "比.html",
    "desc": "比的化简（同乘同除不变）和按比分配——把总量分成几份。"
  },
  {
    "id": "circle",
    "title": "圆",
    "grade": "六年级",
    "volume": "上册",
    "unit": "圆",
    "action": "变换",
    "href": "圆.html",
    "desc": "滚一圈看π是怎么来的；把圆切碎拼成长方形，面积就是πr²。"
  },
  {
    "id": "pie-chart",
    "title": "扇形统计图",
    "grade": "六年级",
    "volume": "上册",
    "unit": "扇形统计图",
    "action": "对应",
    "href": "扇形统计图.html",
    "desc": "整个圆是100%=360°；每一类占多少，扇形就有多大。"
  },
  {
    "id": "num-shape",
    "title": "数学广角 — 数与形",
    "grade": "六年级",
    "volume": "上册",
    "unit": "数学广角—数与形",
    "action": "变换",
    "href": "数与形.html",
    "desc": "1+3+5+…为什么正好是平方数？点子一摆成正方形就看见了。"
  },
  {
    "id": "negative",
    "title": "负数",
    "grade": "六年级",
    "volume": "下册",
    "unit": "负数",
    "action": "定位",
    "href": "负数.html",
    "desc": "0的左边是负数——越往左越小，-1比-3大；温度、海拔都用得上。"
  },
  {
    "id": "percent-2",
    "title": "百分数（二）",
    "grade": "六年级",
    "volume": "下册",
    "unit": "百分数（二）",
    "action": "对应",
    "href": "百分数二.html",
    "desc": "打折、成数、税率、利息——其实都是“基数 × 百分率”。"
  },
  {
    "id": "cylinder-cone",
    "title": "圆柱与圆锥",
    "grade": "六年级",
    "volume": "下册",
    "unit": "圆柱与圆锥",
    "action": "变换",
    "href": "圆柱与圆锥.html",
    "desc": "圆柱侧面展开是长方形；圆锥体积是等底等高圆柱的1/3——灌3次正好满。"
  },
  {
    "id": "proportion",
    "title": "比例",
    "grade": "六年级",
    "volume": "下册",
    "unit": "比例",
    "action": "变换",
    "href": "比例.html",
    "desc": "两个比相等就是比例（交叉相乘）；正比例是直线、反比例是曲线。"
  },
  {
    "id": "pigeonhole",
    "title": "数学广角 — 鸽巢问题",
    "grade": "六年级",
    "volume": "下册",
    "unit": "数学广角—鸽巢问题",
    "action": "对应",
    "href": "鸽巢问题.html",
    "desc": "鸽子比巢多，怎么放都总有一个巢挤了2只——这就是抽屉原理。"
  }
];
  const GRADE_ORDER = ["一年级", "二年级", "三年级", "四年级", "五年级", "六年级"];
  const ACTION_COLOR = {"对应":"#3f78b5","定位":"#3f78b5","分类":"#d9613b","变换":"#d9613b","分解":"#5c9a6a","对比":"#5c9a6a","换算":"#c8963e","判断":"#d9613b","假设":"#c8963e"};
  const CSS_TEXT = "\nbody.math-side-ready .back-link{display:none!important}\n.math-side-toggle{position:fixed;left:14px;top:14px;z-index:80;width:44px;height:44px;border:1px solid var(--paper-line,#e7ddc9);border-radius:14px;background:rgba(253,250,243,.98);color:var(--ink,#2b3a55);box-shadow:0 10px 24px rgba(43,58,85,.16);display:none;place-items:center;font:900 20px/1 \"Noto Sans SC\",\"Microsoft YaHei\",sans-serif;cursor:pointer;backdrop-filter:blur(10px)}\n.math-side{position:fixed;left:18px;top:18px;bottom:18px;z-index:75;width:292px;color:var(--ink,#2b3a55);display:flex;flex-direction:column;overflow:hidden;border:1px solid var(--paper-line,#e7ddc9);border-radius:22px;background:linear-gradient(180deg,rgba(253,250,243,.98),rgba(247,241,230,.96));box-shadow:18px 24px 46px rgba(43,58,85,.16);backdrop-filter:blur(14px)}\n.math-side *{box-sizing:border-box}.math-side-head{padding:16px 16px 12px;border-bottom:1px solid var(--paper-line,#e7ddc9)}.math-side-top{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px}\n.math-side-home{text-decoration:none;color:var(--ink,#2b3a55);font-weight:900;font-size:1.04rem;display:inline-flex;align-items:center;gap:8px;letter-spacing:.02em}.math-side-home::before{content:\"\";width:10px;height:10px;border-radius:50%;background:var(--accent,#d9613b);box-shadow:14px 0 0 var(--blue,#3f78b5)}.math-side-count{color:var(--accent,#d9613b);font-weight:900;font-size:.8rem;background:var(--accent-wash,#f4d9cd);padding:4px 9px;border-radius:999px}\n.math-side-search{width:100%;height:38px;border-radius:12px;border:1px solid var(--paper-line,#e7ddc9);outline:none;background:#fffaf1;color:var(--ink,#2b3a55);padding:0 12px;font:800 .9rem \"Noto Sans SC\",\"Microsoft YaHei\",sans-serif}.math-side-search:focus{border-color:var(--accent-soft,#e89a7f);box-shadow:0 0 0 3px rgba(217,97,59,.12)}\n.math-side-current{margin-top:10px;padding:10px 12px;border-radius:14px;background:#efe7d6;border:1px dashed #d7c9ac;color:var(--ink-soft,#5a6b86);font:800 .82rem/1.45 \"Noto Sans SC\",\"Microsoft YaHei\",sans-serif}.math-side-current b{display:block;color:var(--ink,#2b3a55);font-size:.95rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.math-side-list{padding:10px;overflow:auto;scrollbar-width:thin;scrollbar-color:#d7c9ac transparent}.math-side-grade{margin-bottom:8px;border:1px solid rgba(231,221,201,.86);border-radius:16px;background:rgba(253,250,243,.62);overflow:hidden}.math-side-grade summary{cursor:pointer;list-style:none;display:flex;align-items:center;gap:8px;padding:11px 12px;color:var(--ink,#2b3a55);font:900 .92rem \"Noto Sans SC\",\"Microsoft YaHei\",sans-serif}.math-side-grade summary::-webkit-details-marker{display:none}.math-side-grade summary::after{content:\"⌄\";margin-left:auto;color:var(--ink-faint,#9aa6bb);font-weight:900;transition:transform .2s}.math-side-grade[open] summary::after{transform:rotate(180deg)}.math-side-grade summary span:last-child{color:var(--accent,#d9613b);font-size:.78rem;background:var(--accent-wash,#f4d9cd);border-radius:999px;padding:3px 8px}\n.math-side-items{padding:0 8px 10px;display:grid;gap:6px}.math-side-link{text-decoration:none;display:grid;grid-template-columns:auto minmax(0,1fr);gap:8px;align-items:start;padding:9px 10px;border-radius:12px;color:var(--ink-soft,#5a6b86);border:1px solid transparent;font:800 .84rem/1.35 \"Noto Sans SC\",\"Microsoft YaHei\",sans-serif;transition:background .18s,border-color .18s,color .18s,transform .18s}.math-side-link:hover{background:#fffaf1;border-color:var(--paper-line,#e7ddc9);color:var(--accent,#d9613b);transform:translateX(2px)}.math-side-link.is-active{background:#fff3ec;border-color:var(--accent-soft,#e89a7f);color:var(--accent,#d9613b);box-shadow:0 0 0 3px rgba(217,97,59,.08)}.math-side-dot{width:8px;height:8px;border-radius:50%;margin-top:.35em;background:var(--paper-line,#e7ddc9)}.math-side-link.is-active .math-side-dot{background:var(--accent,#d9613b)}.math-side-link small{grid-column:2;color:var(--ink-faint,#9aa6bb);font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.math-side-empty{display:none;padding:28px 12px;color:var(--ink-faint,#9aa6bb);text-align:center;font:800 .9rem \"Noto Sans SC\",\"Microsoft YaHei\",sans-serif}\n.math-side-foot{margin-top:auto;padding:12px;border-top:1px solid var(--paper-line,#e7ddc9);display:grid;grid-template-columns:1fr 1fr;gap:8px;background:rgba(253,250,243,.72)}.math-side-step{text-decoration:none;text-align:center;border:1px solid var(--paper-line,#e7ddc9);border-radius:999px;padding:8px 10px;color:var(--ink-soft,#5a6b86);background:#fffaf1;font:900 .82rem \"Noto Sans SC\",\"Microsoft YaHei\",sans-serif}.math-side-step:hover{color:var(--accent,#d9613b);border-color:var(--accent-soft,#e89a7f)}.math-side-step.is-disabled{opacity:.35;pointer-events:none}\n@media (min-width:1180px){body.math-side-ready{padding-left:326px!important;padding-right:28px!important}}\n@media (max-width:1179px){.math-side-toggle{display:grid}.math-side{left:12px;top:64px;bottom:12px;width:min(320px,calc(100vw - 24px));transform:translateX(calc(-100% - 22px));transition:transform .28s cubic-bezier(.22,1,.36,1)}body.math-side-open .math-side{transform:translateX(0)}body.math-side-open::after{content:\"\";position:fixed;inset:0;z-index:70;background:rgba(43,58,85,.18);backdrop-filter:blur(1px)}}\n";
  if (window.__mathSidebarMounted || !CATALOG.length) return;
  window.__mathSidebarMounted = true;
  const currentFile = decodeURIComponent((location.pathname.split("/").pop() || "").replace(/%20/g, " "));
  const currentIndex = CATALOG.findIndex(item => decodeURIComponent(item.href) === currentFile);
  const current = currentIndex >= 0 ? CATALOG[currentIndex] : null;
  const style = document.createElement("style");
  style.textContent = CSS_TEXT;
  document.head.appendChild(style);
  const grouped = new Map();
  for (const item of CATALOG) {
    if (!grouped.has(item.grade)) grouped.set(item.grade, []);
    grouped.get(item.grade).push(item);
  }
  const grades = [...grouped.keys()].sort((a, b) => GRADE_ORDER.indexOf(a) - GRADE_ORDER.indexOf(b));
  const linkOf = item => encodeURI(item.href);
  const searchText = item => (item.title + " " + item.grade + item.volume + " " + item.unit + " " + item.action + " " + item.desc).toLowerCase();
  const aside = document.createElement("aside");
  aside.className = "math-side";
  aside.setAttribute("aria-label", "课件目录");
  aside.innerHTML = '<div class="math-side-head"><div class="math-side-top"><a class="math-side-home" href="../目录.html">总目录</a><span class="math-side-count">' + CATALOG.length + '</span></div><input class="math-side-search" type="search" placeholder="搜索知识点" aria-label="搜索知识点"><div class="math-side-current">' + (current ? current.grade + current.volume + ' · ' + current.unit + '<b>' + current.title + '</b>' : '当前课件<b>' + (currentFile || '未识别') + '</b>') + '</div></div><div class="math-side-list">' + grades.map(grade => {
    const items = grouped.get(grade);
    const activeGrade = current && current.grade === grade;
    return '<details class="math-side-grade" ' + (activeGrade ? 'open' : '') + '><summary><span>' + grade + '</span><span>' + items.length + '</span></summary><div class="math-side-items">' + items.map(item => {
      const active = current && item.href === current.href;
      const color = ACTION_COLOR[item.action] || '#d9613b';
      return '<a class="math-side-link ' + (active ? 'is-active' : '') + '" href="' + linkOf(item) + '" data-search="' + searchText(item).replace(/"/g, '&quot;') + '"><span class="math-side-dot" style="background:' + (active ? 'var(--accent,#d9613b)' : color) + ';opacity:' + (active ? '1' : '.32') + '"></span><span>' + item.title + '</span><small>' + item.volume + ' · ' + item.unit + '</small></a>';
    }).join('') + '</div></details>';
  }).join('') + '<div class="math-side-empty">没有找到对应课件</div></div><div class="math-side-foot"><a class="math-side-step ' + (currentIndex <= 0 ? 'is-disabled' : '') + '" href="' + (currentIndex > 0 ? linkOf(CATALOG[currentIndex - 1]) : '#') + '">上一课</a><a class="math-side-step ' + (currentIndex < 0 || currentIndex >= CATALOG.length - 1 ? 'is-disabled' : '') + '" href="' + (currentIndex >= 0 && currentIndex < CATALOG.length - 1 ? linkOf(CATALOG[currentIndex + 1]) : '#') + '">下一课</a></div>';
  const toggle = document.createElement("button");
  toggle.className = "math-side-toggle";
  toggle.type = "button";
  toggle.textContent = "☰";
  toggle.setAttribute("aria-label", "打开课件目录");
  document.body.classList.add("math-side-ready");
  document.body.prepend(aside);
  document.body.prepend(toggle);
  const activeLink = aside.querySelector(".math-side-link.is-active");
  if (activeLink) requestAnimationFrame(() => activeLink.scrollIntoView({ block: "center" }));
  function closePanel(){document.body.classList.remove("math-side-open");toggle.textContent="☰";toggle.setAttribute("aria-label","打开课件目录");}
  function togglePanel(){const open=!document.body.classList.contains("math-side-open");document.body.classList.toggle("math-side-open",open);toggle.textContent=open?"×":"☰";toggle.setAttribute("aria-label",open?"关闭课件目录":"打开课件目录");}
  toggle.addEventListener("click", togglePanel);
  aside.addEventListener("click", event => { if (event.target.closest("a") && matchMedia("(max-width:1179px)").matches) closePanel(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape") closePanel(); });
  aside.querySelector(".math-side-search").addEventListener("input", event => {
    const query = event.target.value.trim().toLowerCase();
    let visibleTotal = 0;
    aside.querySelectorAll(".math-side-grade").forEach(group => {
      let groupVisible = 0;
      group.querySelectorAll(".math-side-link").forEach(link => {
        const show = !query || link.dataset.search.includes(query);
        link.style.display = show ? "" : "none";
        if (show) groupVisible++;
      });
      group.style.display = groupVisible ? "" : "none";
      if (query && groupVisible) group.open = true;
      visibleTotal += groupVisible;
    });
    aside.querySelector(".math-side-empty").style.display = visibleTotal ? "none" : "block";
  });
})();
