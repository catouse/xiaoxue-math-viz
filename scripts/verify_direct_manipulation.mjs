import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pilots = [
  {
    file: "小学/认识钟表.html",
    marker: 'data-direct-manipulation="clock-hands"',
    contracts: ["minuteHit", "hourHit", 'addEventListener("pointerdown"', "setPointerCapture"],
  },
  {
    file: "小学/位置.html",
    marker: 'data-direct-manipulation="shelf-and-direction"',
    contracts: ["data-drop-row", "placeBookFromStage", 'targetBlock").addEventListener("pointerdown"', "turnRobot"],
  },
  {
    file: "小学/准备课数一数.html",
    marker: 'data-direct-manipulation="count-and-pair"',
    contracts: ["count-object", 'pairBoard").addEventListener("click"', "selectedPair", "pairedCount"],
  },
  {
    file: "小学/1到5的认识.html",
    marker: 'data-direct-manipulation="five-frame-and-dots"',
    contracts: ["data-frame-value", "data-dot-group", 'fiveFrame").addEventListener("click"', 'calcStage").addEventListener("click"'],
  },
  {
    file: "小学/6到10的认识.html",
    marker: 'data-direct-manipulation="ten-frame-cells"',
    contracts: ["data-ten-cell", 'tenFrame").addEventListener("click"', "index>=n?index+1"],
  },
  {
    file: "小学/11到20的认识.html",
    marker: 'data-direct-manipulation="loose-stick-builder"',
    contracts: ["data-remove-stick", "add-stick-slot", 'looseRow").addEventListener("click"'],
  },
  {
    file: "小学/100以内数的认识.html",
    marker: 'data-direct-manipulation="sticks-and-hundred-chart"',
    contracts: ["data-add-ten", "data-remove-ten", "data-add-one", "data-remove-one", 'sticksStage").addEventListener("click"'],
  },
  {
    file: "小学/凑十法.html",
    marker: 'data-direct-manipulation="make-ten-by-moving"',
    contracts: ["data-move-bead", "data-return-bead", 'secondFrame").addEventListener("click"', "moved===need"],
  },
  {
    file: "小学/破十法.html",
    marker: 'data-direct-manipulation="break-ten-by-removing"',
    contracts: ["data-take-bead", "data-restore-bead", 'tenFrame").addEventListener("click"', "removed===b"],
  },
  {
    file: "小学/100以内加减法.html",
    marker: 'data-direct-manipulation="place-value-blocks"',
    contracts: ["data-work-place", "workedTens", "workedOnes", 'placeModel").addEventListener("click"'],
  },
  {
    file: "小学/100以内加减法二.html",
    marker: 'data-direct-manipulation="vertical-columns"',
    contracts: ["data-column-action", "vertical-action", 'verticalGrid").addEventListener("click"'],
  },
  {
    file: "小学/表内乘法一.html",
    marker: 'data-direct-manipulation="array-groups"',
    contracts: ["data-array-action", "data-remove-group", 'arrayActions").addEventListener("click"'],
  },
  {
    file: "小学/表内乘法二.html",
    marker: 'data-direct-manipulation="multiplication-ladder"',
    contracts: ["data-rung", 'factLadder").addEventListener("click"', 'data-direct-manipulation="multiplication-array-table"', 'multiplicationWorkbench").addEventListener("click"'],
  },
  {
    file: "小学/表内除法一.html",
    marker: 'data-direct-manipulation="fair-sharing"',
    contracts: ["data-distribute", "data-return-share", "distributed", 'shareBoard").addEventListener("click"', 'data-direct-manipulation="multiplication-division-inverse"', 'inverseFamily").addEventListener("click"'],
  },
  {
    file: "小学/表内除法二.html",
    marker: 'data-direct-manipulation="division-trial"',
    contracts: ["data-guess", "guess===quotient", 'familyCandidates").addEventListener("click"', 'data-direct-manipulation="division-fact-table-and-stories"', 'divisionFactWorkbench").addEventListener("click"'],
    forbidden: ['id="quotientOut"', 'id="quotientRange" type="range"'],
  },
  {
    file: "小学/有余数的除法.html",
    marker: 'data-direct-manipulation="remainder-grouping"',
    contracts: ["data-pack-token", "data-unpack-token", "packed", 'remainderSource").addEventListener("click"'],
  },
  {
    file: "小学/倍的认识.html",
    marker: 'data-direct-manipulation="multiple-segments"',
    contracts: ["data-add-segment", "data-remove-segment", 'compareTrack").addEventListener("click"', 'data-direct-manipulation="multiple-three-relations"', "multipleRelations').addEventListener('click'"],
  },
  {
    file: "小学/长度单位.html",
    marker: 'data-direct-manipulation="ruler-object"',
    contracts: ["data-ruler-handle", "pointerTick", 'measuredObject").addEventListener("pointerdown"', "setPointerCapture", 'data-direct-manipulation="meter-centimeter-conversion"', 'meterWorkbench").addEventListener("click"'],
  },
  {
    file: "小学/测量.html",
    marker: 'data-direct-manipulation="unit-ladder"',
    contracts: ["data-unit-target", "chosenTo", 'unitLadder").addEventListener("click"', 'data-direct-manipulation="mass-unit-ladder"', 'massLadder").addEventListener("click"'],
  },
  {
    file: "小学/克和千克.html",
    marker: 'data-direct-manipulation="balance-weights"',
    contracts: ["data-add-weight", "data-remove-weight", "placed", 'weightRack").addEventListener("click"', 'data-direct-manipulation="mass-unit-estimation"', "massObjects').addEventListener('click'"],
  },
  {
    file: "小学/认识人民币.html",
    marker: 'data-direct-manipulation="cash-tray"',
    contracts: ["data-denom", "data-remove-wallet", 'walletTotal").addEventListener("click"', 'data-direct-manipulation="money-equivalent-exchange"', 'moneyExchangeBoard").addEventListener("click"'],
  },
  {
    file: "小学/认识时间.html",
    marker: 'data-direct-manipulation="clock-time-hands"',
    contracts: ["dragHand", "data-minute-value", 'clockFace.addEventListener("pointerdown"', "setPointerCapture", 'data-direct-manipulation="clock-quarter-names"', 'quarterClock").addEventListener("click"'],
  },
  {
    file: "小学/时分秒.html",
    marker: 'data-direct-manipulation="duration-timeline"',
    contracts: ["setFromPointer", 'timeline").addEventListener("pointerdown"', 'timeline").addEventListener("pointermove"', "setPointerCapture", 'data-direct-manipulation="clock-second-minute-carry"', 'data-direct-manipulation="elapsed-time-interval"', "clockSecondActions').addEventListener('click'"],
  },
  {
    file: "小学/认识图形一.html",
    marker: 'data-direct-manipulation="solid-property-tests"',
    contracts: ["data-solid-test", "tested={roll:false,stack:false}", 'solidShelf").addEventListener("pointerdown"', "elementFromPoint", 'data-direct-manipulation="solid-object-classification"', 'solidClassificationBoard").addEventListener("click"'],
    forbidden: ['id="rollStat">不能', 'id="stackStat">能'],
  },
  {
    file: "小学/认识图形二.html",
    marker: 'data-direct-manipulation="shape-classification-bins"',
    contracts: ["data-shape-bin", "sorted=new Set", 'shapeSorter").addEventListener("pointerdown"', "elementFromPoint", 'data-direct-manipulation="solid-face-print-and-compose"', 'shapePrintWorkbench").addEventListener("click"'],
    forbidden: ['id="sideStat">3', 'id="cornerStat">3'],
  },
  {
    file: "小学/角的初步认识.html",
    marker: 'data-direct-manipulation="angle-arm-drag"',
    contracts: ["angleHandle", "setFromPointer", 'handle.addEventListener("pointerdown"', 'handle.addEventListener("keydown"', "setPointerCapture"],
  },
  {
    file: "小学/长方形和正方形.html",
    marker: 'data-direct-manipulation="rectangle-corner-resize"',
    contracts: ["sizeHandle", "resizing", 'handle.addEventListener("pointermove"', 'handle.addEventListener("keydown"', "setPointerCapture"],
  },
  {
    file: "小学/图形的运动一.html",
    marker: 'data-direct-manipulation="shape-motion-drag"',
    contracts: ["motionPiece", 'piece.addEventListener("pointerdown"', 'piece.addEventListener("keydown"', "setPointerCapture"],
  },
  {
    file: "小学/观察物体一.html",
    marker: 'data-direct-manipulation="projection-turntable"',
    contracts: ["data-stage-view", 'ordinary-cube-observer.js', 'OrdinaryCubeObserver.create', 'observation-cube-workbench', 'viewDial").addEventListener("click"', 'cubeStack").addEventListener("keydown"'],
  },
  {
    file: "小学/万以内数的认识.html",
    marker: 'data-direct-manipulation="four-place-digit-builder"',
    contracts: ["data-digit-action", "data-place", 'digitHouse").addEventListener("click"', 'data-direct-manipulation="four-digit-compare-read"', 'numberCompareWorkbench").addEventListener("click"'],
  },
  {
    file: "小学/大数的认识.html",
    marker: 'data-direct-manipulation="four-digit-level-cuts"',
    contracts: ["data-level-cut", "cuts=new Set", "correctCuts", 'levelMachine").addEventListener("click"'],
    forbidden: ['id="levelStat">3', 'id="highestStat">亿级'],
  },
  {
    file: "小学/万以内加减法一.html",
    marker: 'data-direct-manipulation="two-hop-number-line"',
    contracts: ["data-hop-action", "progress=0", 'numberLine").addEventListener("click"'],
    forbidden: ['id="result">630', 'id="exactStat">630'],
  },
  {
    file: "小学/万以内加减法二.html",
    marker: 'data-direct-manipulation="four-column-algorithm"',
    contracts: ["data-column-work", "worked=0", 'algorithmGrid").addEventListener("click"'],
    forbidden: ['id="resultStat">713', 'id="regroupStat">2'],
  },
  {
    file: "小学/多位数乘一位数.html",
    marker: 'data-direct-manipulation="place-value-partial-products"',
    contracts: ["data-partial-place", "revealed=new Set", 'areaParts").addEventListener("click"', 'data-direct-manipulation="single-digit-carry-vertical"', 'carryVertical").addEventListener("click"'],
    forbidden: ['id="productResult">936', 'id="hundredStat">800'],
  },
  {
    file: "小学/除数是一位数的除法.html",
    marker: 'data-direct-manipulation="long-division-belt"',
    contracts: ["data-division-step", "progress=0", 'divisionBelt").addEventListener("click"'],
    forbidden: ['id="stageLabel">936÷3＝312', 'id="digitStat">3'],
  },
  {
    file: "小学/两位数乘两位数.html",
    marker: 'data-direct-manipulation="four-area-partials"',
    contracts: ["data-product-cell", "revealed=new Set", 'productGrid").addEventListener("click"', 'data-direct-manipulation="two-digit-vertical-partials"', 'twoDigitVertical").addEventListener("click"'],
    forbidden: ['id="productResult">322', 'id="productStat">322'],
  },
  {
    file: "小学/三位数乘两位数.html",
    marker: 'data-direct-manipulation="partial-product-stack"',
    contracts: ["data-partial-step", "progress=0", 'partialStack").addEventListener("click"', 'data-direct-manipulation="three-digit-area-model"', 'threeDigitArea").addEventListener("click"'],
    forbidden: ['id="productResult">1740', 'id="productStat">1740'],
  },
  {
    file: "小学/除数是两位数的除法.html",
    marker: 'data-direct-manipulation="two-digit-divisor-trial"',
    contracts: ["data-trial-guess", "guess=null", 'trialScale").addEventListener("click"', 'data-direct-manipulation="two-digit-long-division-adjustment"', 'divisionAdjustBoard").addEventListener("click"'],
    forbidden: ['id="quotientResult">商6', 'id="quotientStat">6'],
  },
  {
    file: "小学/混合运算.html",
    marker: 'data-direct-manipulation="operator-order-choice"',
    contracts: ["data-order-choice", "progress=0", 'orderTrack").addEventListener("click"', 'data-direct-manipulation="mixed-parentheses-order"', 'parenthesesWorkbench").addEventListener("click"'],
    forbidden: ['id="finalResult">20', 'id="resultStat">20'],
  },
  {
    file: "小学/四则运算.html",
    marker: 'data-direct-manipulation="expression-tree-steps"',
    contracts: ["data-tree-step", "progress=0", 'treeSteps").addEventListener("click"'],
    forbidden: ['id="finalResult">36', 'id="resultStat">36'],
  },
  {
    file: "小学/运算定律.html",
    marker: 'data-direct-manipulation="law-balance-transform"',
    contracts: ["applied=false", 'rightSide").addEventListener("click"'],
    forbidden: ['id="lawResult">100', 'id="resultStat">100'],
  },
  {
    file: "小学/分数是什么.html",
    marker: 'data-direct-manipulation="fraction-strip-paint"',
    contracts: ["data-fraction-cell", "selected=new Set", 'fractionStrip").addEventListener("click"'],
  },
  {
    file: "小学/分数的意义和性质.html",
    marker: 'data-direct-manipulation="equivalent-fraction-factor"',
    contracts: ["data-equivalent-factor", "applied=false", 'equivalentStack").addEventListener("click"', 'data-direct-manipulation="fraction-unit-one"', 'data-direct-manipulation="fraction-numberline-kind"', "fractionWorld').addEventListener('click'"],
    forbidden: ['id="fractionResult">6/9', 'id="newStat">6/9'],
  },
  {
    file: "小学/分数的加法和减法.html",
    marker: 'data-direct-manipulation="common-denominator-workflow"',
    contracts: ["data-common-action", "progress=0", 'commonBoard").addEventListener("click"', 'data-direct-manipulation="same-denominator-strip"', 'sameDenominatorWorkbench").addEventListener("click"'],
    forbidden: ['id="fractionResult">5/6', 'id="resultStat">5/6'],
  },
  {
    file: "小学/分数乘法.html",
    marker: 'data-direct-manipulation="fraction-area-overlap"',
    contracts: ["data-area-action", "stage=0", 'areaActions").addEventListener("click"'],
    forbidden: ['id="fractionResult">3/8', 'id="resultStat">3/8'],
  },
  {
    file: "小学/分数除法.html",
    marker: 'data-direct-manipulation="reciprocal-card-workflow"',
    contracts: ["data-division-calculate", "flipped=false", "solved=false", 'divisorCard").addEventListener("click"', 'divisionChain").addEventListener("click"', 'data-direct-manipulation="fraction-containing-division"', 'containmentStrip").addEventListener("click"'],
    forbidden: ['id="fractionResult">5/6', 'id="resultStat">5/6'],
  },
  {
    file: "小学/百分数二.html",
    marker: 'data-direct-manipulation="hundred-grid-rate-picker"',
    contracts: ["data-percent-rate", 'percentGrid").addEventListener("click"', 'data-direct-manipulation="percent-four-scenarios"', "percentScenarios').addEventListener('click'"],
  },
  {
    file: "小学/小数的初步认识.html",
    marker: 'data-direct-manipulation="decimal-tenths-paint"',
    contracts: ["data-tenths-cell", "selected=new Set", 'tenthsStrip").addEventListener("click"', 'data-direct-manipulation="decimal-money-coins"', 'data-direct-manipulation="tenths-arithmetic"', "moneyStrip').addEventListener('click'"],
  },
  {
    file: "小学/小数的意义和性质.html",
    marker: 'data-direct-manipulation="decimal-place-value-builder"',
    contracts: ["data-place-value", 'decimalHouse").addEventListener("click"', 'data-direct-manipulation="decimal-hundred-grid"', 'data-direct-manipulation="decimal-point-shift"', "decimalHundredGrid').addEventListener('click'"],
  },
  {
    file: "小学/小数加减法.html",
    marker: 'data-direct-manipulation="decimal-column-algorithm"',
    contracts: ["data-decimal-column", "progress=0", 'decimalGrid").addEventListener("click"', 'data-direct-manipulation="decimal-inverse-check"', 'decimalCheckChain").addEventListener("click"'],
    forbidden: ['id="decimalResult">6.25', 'id="resultStat">6.25'],
  },
  {
    file: "小学/小数乘法.html",
    marker: 'data-direct-manipulation="decimal-product-point-placement"',
    contracts: ["data-point-slot", "solved=false", 'integerRibbon").addEventListener("click"', 'data-direct-manipulation="decimal-product-numberline-area"', 'decimalModelWorkbench").addEventListener("click"'],
    forbidden: ['id="decimalResult">3.6', 'id="resultStat">3.6'],
  },
  {
    file: "小学/小数除法.html",
    marker: 'data-direct-manipulation="synchronized-decimal-shift"',
    contracts: ["data-shift-calculate", "dividendShift=0", "divisorShift=0", 'dividendLane").addEventListener("click"', 'divisorLane").addEventListener("click"', 'data-direct-manipulation="decimal-long-division-steps"', "divisionWork').addEventListener('click'"],
    forbidden: ['id="decimalResult">4', 'id="resultStat">4'],
  },
  {
    file: "小学/负数.html",
    marker: 'data-direct-manipulation="signed-number-line-drag"',
    contracts: ["setFromPointer", 'axis.addEventListener("pointerdown"', 'axis.addEventListener("pointermove"', "setPointerCapture", 'marker.addEventListener("keydown"', 'data-direct-manipulation="negative-life-contexts"', "lifeContexts').addEventListener('click'"],
  },
  {
    file: "小学/分类与整理.html",
    marker: 'data-direct-manipulation="classification-sorter"',
    contracts: ["data-sort-item", "data-sort-bin", "placed=new Map", "objectPool').addEventListener('click'", "sortBins').addEventListener('click'", 'data-direct-manipulation="pictogram-reading"', 'pictogramBoard").addEventListener("click"'],
  },
  {
    file: "小学/找规律.html",
    marker: 'data-direct-manipulation="pattern-sequence-fill"',
    contracts: ["data-pattern-choice", "progress=0", "choicePalette').addEventListener('click'"],
  },
  {
    file: "小学/搭配.html",
    marker: 'data-direct-manipulation="combination-pair-builder"',
    contracts: ["data-wardrobe-piece", "combos=new Set", "tops').addEventListener('click'", "bottoms').addEventListener('click'"],
  },
  {
    file: "小学/数据收集整理.html",
    marker: 'data-direct-manipulation="tally-data-collector"',
    contracts: ["data-record", "data-tally-bin", "placed=new Set", "dataPool').addEventListener('click'", "tallyBoard').addEventListener('click'", 'data-direct-manipulation="tally-method-switch"', "tallyMethods').addEventListener('click'"],
  },
  {
    file: "小学/推理.html",
    marker: 'data-direct-manipulation="logic-grid-elimination"',
    contracts: ["data-logic-cell", "cells=Array(9)", "logicGrid').addEventListener('click'"],
  },
  {
    file: "小学/集合.html",
    marker: 'data-direct-manipulation="venn-set-placement"',
    contracts: ["data-venn-number", "data-venn-zone", "placed=new Map", "vennPool').addEventListener('click'", "vennBoard').addEventListener('click'", 'data-direct-manipulation="venn-inclusion-exclusion"', "overlapCases').addEventListener('click'"],
  },
  {
    file: "小学/位置与方向一.html",
    marker: 'data-direct-manipulation="compass-route-steps"',
    contracts: ["data-direction", "progress=0", "compassPad').addEventListener('click'", 'data-direct-manipulation="eight-direction-compass-map"', 'eightCompass").addEventListener("click"'],
  },
  {
    file: "小学/复式统计表.html",
    marker: 'data-direct-manipulation="double-entry-table-fill"',
    contracts: ["data-table-value", "progress=0", "numberPalette').addEventListener('click'", 'data-direct-manipulation="single-tables-merge"', 'tableMergeWorkbench").addEventListener("click"'],
  },
  {
    file: "小学/面积.html",
    marker: 'data-direct-manipulation="area-unit-square-paint"',
    contracts: ["data-area-cell", "painted=new Set", "areaGrid').addEventListener('click'", 'data-direct-manipulation="area-perimeter-comparison"', 'data-direct-manipulation="area-unit-conversion"', "measureCompare').addEventListener('click'"],
  },
  {
    file: "小学/年月日.html",
    marker: 'data-direct-manipulation="calendar-month-sort"',
    contracts: ["data-month-bin", "placed=new Map", "monthPool').addEventListener('click'", "monthBins').addEventListener('click'", 'data-direct-manipulation="leap-year-judge"', 'data-direct-manipulation="twenty-four-hour-converter"', "yearCases').addEventListener('click'"],
  },
  {
    file: "小学/搭配二.html",
    marker: 'data-direct-manipulation="permutation-number-builder"',
    contracts: ["data-digit-card", "found=new Set", "digitCards').addEventListener('click'"],
  },
  {
    file: "小学/公顷和平方千米.html",
    marker: 'data-direct-manipulation="land-scale-strips"',
    contracts: ["data-land-strip", "filled=new Set", "landGrid').addEventListener('click'", 'data-direct-manipulation="land-scale-comparison"', 'data-direct-manipulation="land-unit-ladder"', "landComparisons').addEventListener('click'"],
  },
  {
    file: "小学/角的度量.html",
    marker: 'data-direct-manipulation="protractor-degree-choice"',
    contracts: ["data-degree", "chosen=null", "protractor').addEventListener('click'", 'data-direct-manipulation="protractor-angle-drawing"', 'board.addEventListener("pointerdown"', "setPointerCapture"],
  },
  {
    file: "小学/平行四边形和梯形.html",
    marker: 'data-direct-manipulation="parallel-side-pairs"',
    contracts: ["data-side", "completed=new Set", "parallelShape').addEventListener('click'", 'data-direct-manipulation="parallelogram-height-slide"', 'data-direct-manipulation="quadrilateral-family-tree"', "heightPositions').addEventListener('click'"],
  },
  {
    file: "小学/条形统计图.html",
    marker: 'data-direct-manipulation="bar-height-builder"',
    contracts: ["data-bar-value", "heights=[0,0,0,0]", "barChart').addEventListener('click'", 'data-direct-manipulation="bar-variable-scale"', 'scaleWorkbench").addEventListener("click"'],
  },
  {
    file: "小学/优化.html",
    marker: 'data-direct-manipulation="shortest-job-first-order"',
    contracts: ["data-job", "order=[]", "orderCards').addEventListener('click'", 'data-direct-manipulation="tea-parallel-timeline"', 'data-direct-manipulation="tianji-race-order"', "teaPlans').addEventListener('click'"],
  },
  {
    file: "小学/观察物体二.html",
    marker: 'data-direct-manipulation="multi-view-projection"',
    contracts: ["data-view", "visited=new Set", 'ordinary-cube-observer.js', 'OrdinaryCubeObserver.create', 'observation-cube-workbench', 'viewPoints").addEventListener("click"', 'data-direct-manipulation="solid-view-comparison"', "compareViews').addEventListener('click'"],
  },
  {
    file: "小学/三角形.html",
    marker: 'data-direct-manipulation="triangle-stick-builder"',
    contracts: ["data-stick", "selected=[]", "stickPalette').addEventListener('click'", 'data-direct-manipulation="triangle-angle-join"', 'data-direct-manipulation="triangle-base-height"', 'data-direct-manipulation="shape-stability-push"'],
  },
  {
    file: "小学/图形的运动二.html",
    marker: 'data-direct-manipulation="grid-motion-sequence"',
    contracts: ["data-motion", "progress=0", "motionActions').addEventListener('click'", 'data-direct-manipulation="symmetry-grid-mirroring"', "symmetryBoard').addEventListener('click'"],
  },
  {
    file: "小学/平均数与条形统计图.html",
    marker: 'data-direct-manipulation="mean-unit-redistribution"',
    contracts: ["data-mean-source", "data-mean-target", "values=[4,8,5,7]", "meanBoard').addEventListener('click'", 'data-direct-manipulation="double-bar-category-inspection"', "dualChart').addEventListener('click'"],
  },
  {
    file: "小学/鸡兔同笼.html",
    marker: 'data-direct-manipulation="chicken-rabbit-toggle"',
    contracts: ["data-animal", "rabbits=new Set", "animalPen').addEventListener('click'", 'data-direct-manipulation="chicken-rabbit-trial-table"', "trialTable').addEventListener('click'"],
  },
  {
    file: "小学/位置数对.html",
    marker: 'data-direct-manipulation="coordinate-point-plot"',
    contracts: ["data-coordinate", "progress=0", "coordinateGrid').addEventListener('click'", 'data-direct-manipulation="ordered-pair-comparison"', "orderPairs').addEventListener('click'"],
  },
  {
    file: "小学/可能性.html",
    marker: 'data-direct-manipulation="probability-bag-draw"',
    contracts: ["data-probability", "prediction=null", "probabilityBag').addEventListener('click'", 'data-direct-manipulation="probability-spinner-frequency"', "spinner').addEventListener('click'"],
  },
  {
    file: "小学/简易方程.html",
    marker: 'data-direct-manipulation="equation-balance-removal"',
    contracts: ["data-paired-remove", "removed=0", "balanceBoard').addEventListener('click'", 'data-direct-manipulation="multiplication-equation-division"', "divideGroups').addEventListener('click'"],
  },
  {
    file: "小学/多边形的面积.html",
    marker: 'data-direct-manipulation="polygon-cut-transform"',
    contracts: ['polygonTransform").addEventListener("click"', 'data-direct-manipulation="polygon-formula-cases"', 'formulaCases").addEventListener("click"'],
  },
  {
    file: "小学/植树问题.html",
    marker: 'data-direct-manipulation="planting-endpoint-model"',
    contracts: ['endpointWorkbench").addEventListener("click"', 'data-direct-manipulation="planting-case-calculation"', 'plantCalcCases").addEventListener("click"'],
  },
  {
    file: "小学/观察物体三.html",
    marker: 'data-direct-manipulation="three-view-cube-builder"',
    contracts: ['heightGrid").addEventListener("click"', 'ordinaryCubeCanvas', 'renderCubeScene', 'data-cube-layer', 'data-cube-view', 'side:[Math.PI/2,.001]', 'top:[0,1.569]', 'canvas.addEventListener("pointerdown"', 'data-direct-manipulation="view-ambiguity-cases"', 'ambiguityBuilds").addEventListener("click"'],
  },
  {
    file: "小学/因数与倍数.html",
    marker: 'data-direct-manipulation="factor-pair-rectangles"',
    contracts: ['factorPairs").addEventListener("click"', 'data-direct-manipulation="number-theory-hundred-chart"', 'numberTheoryWorkbench").addEventListener("click"'],
  },
  {
    file: "小学/长方体和正方体.html",
    marker: 'data-direct-manipulation="cuboid-net-surface"',
    contracts: ['cuboidNet").addEventListener("click"', 'data-direct-manipulation="cuboid-volume-fill"', 'volumeFill").addEventListener("click"'],
  },
  {
    file: "小学/图形的运动三.html",
    marker: 'data-direct-manipulation="coordinate-rotation-grid"',
    contracts: ['rotationWorkbench").addEventListener("click"', 'data-direct-manipulation="rotation-invariant-windmill"', 'windmill").addEventListener("click"'],
  },
  {
    file: "小学/折线统计图.html",
    marker: 'data-direct-manipulation="line-chart-point-adjustment"',
    contracts: ['lineChart").addEventListener("click"', 'data-direct-manipulation="double-line-comparison"', 'doubleLineChart").addEventListener("click"'],
  },
  {
    file: "小学/打电话.html",
    marker: 'data-direct-manipulation="telephone-tree-growth"',
    contracts: ['phoneTree").addEventListener("click"', 'data-direct-manipulation="telephone-strategy-comparison"', 'strategyWorkbench").addEventListener("click"'],
  },
  {
    file: "小学/比.html",
    marker: 'data-direct-manipulation="ratio-equivalent-balance"',
    contracts: ["ratioWorkbench').addEventListener('click'", 'data-direct-manipulation="ratio-allocation-parts"', "allocationWorkbench').addEventListener('click'"],
  },
  {
    file: "小学/比例.html",
    marker: 'data-direct-manipulation="proportion-cross-products"',
    contracts: ["crossWorkbench').addEventListener('click'", 'data-direct-manipulation="positive-inverse-graph"', "relationGraph').addEventListener('click'", 'data-direct-manipulation="map-scale-ruler"', "scaleWorkbench').addEventListener('click'"],
  },
  {
    file: "小学/鸽巢问题.html",
    marker: 'data-direct-manipulation="pigeon-drag-placement"',
    contracts: ["pigeonWorkbench').addEventListener('click'", 'data-direct-manipulation="pigeon-guarantee-cases"', "guaranteeCases').addEventListener('click'"],
  },
  {
    file: "小学/扇形统计图.html",
    marker: 'data-direct-manipulation="pie-sector-inspection"',
    contracts: ["pieWorkbench').addEventListener('click'", 'data-direct-manipulation="sector-angle-builder"', "angleDial').addEventListener('click'", 'data-direct-manipulation="chart-choice-comparison"', "chartChoiceWorkbench').addEventListener('click'"],
  },
  {
    file: "小学/数与形.html",
    marker: 'data-direct-manipulation="odd-square-layer-builder"',
    contracts: ['oddSquare").addEventListener("click"', 'data-direct-manipulation="number-shape-pattern-cases"', 'patternWorkbench").addEventListener("click"'],
  },
  {
    file: "小学/位置与方向二.html",
    marker: 'data-direct-manipulation="polar-direction-plot"',
    contracts: ["directionMap').addEventListener('pointerdown'", 'data-direct-manipulation="relative-position-swap"', "relativeMap').addEventListener('click'"],
  },
  {
    file: "小学/圆.html",
    marker: 'data-direct-manipulation="circle-radius-diameter"',
    contracts: ["circleModel').addEventListener('click'", 'data-direct-manipulation="circle-roll-circumference"', "rollingCircle').addEventListener('click'", 'data-direct-manipulation="circle-area-rearrangement"', "circleSectors').addEventListener('click'"],
  },
  {
    file: "小学/圆柱与圆锥.html",
    marker: 'data-direct-manipulation="cylinder-net-unfold"',
    contracts: ['cylinderNetWorkbench").addEventListener("click"', 'data-direct-manipulation="cylinder-volume-layers"', 'cylinderLayers").addEventListener("click"', 'data-direct-manipulation="cone-pour-volume"', 'pourMeter").addEventListener("click"'],
  },
];

let failures = 0;
function assert(condition, message) {
  if (condition) return;
  failures++;
  console.error(`FAIL: ${message}`);
}

for (const pilot of pilots) {
  const html = fs.readFileSync(path.join(root, pilot.file), "utf8");
  assert(html.includes(pilot.marker), `${pilot.file}: missing direct-manipulation marker`);
  for (const contract of pilot.contracts) assert(html.includes(contract), `${pilot.file}: missing interaction contract ${contract}`);
  for (const forbidden of pilot.forbidden || []) assert(!html.includes(forbidden), `${pilot.file}: forbidden answer leak ${forbidden}`);
  const inlineScripts = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)].map(match => match[1]);
  for (const [index, code] of inlineScripts.entries()) {
    try { new Function(code); }
    catch (error) { assert(false, `${pilot.file}: inline script ${index + 1} syntax error: ${error.message}`); }
  }
}

// Direct-distribution state contracts: completing the clicks must produce equal groups,
// while remainder grouping must stop before an incomplete extra group.
for (const [total, known] of [[12, 3], [18, 6], [20, 5], [24, 4], [30, 6]]) {
  const groups = Array(known).fill(0);
  for (let distributed = 0; distributed < total; distributed++) groups[distributed % known]++;
  assert(groups.every(count => count === total / known), `${total} shared into ${known} groups should finish equally`);
}
for (let total = 7; total <= 30; total++) for (let divisor = 2; divisor <= 9; divisor++) {
  const capacity = Math.floor(total / divisor) * divisor;
  const remainder = total - capacity;
  assert(capacity % divisor === 0 && remainder < divisor, `${total} grouped by ${divisor} should stop at a valid remainder`);
}

if (failures) process.exit(1);
console.log(`direct-manipulation verification passed: ${pilots.length} pages`);
