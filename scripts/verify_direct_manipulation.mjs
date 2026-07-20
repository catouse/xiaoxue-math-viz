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
  const inlineScripts = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)].map(match => match[1]);
  for (const [index, code] of inlineScripts.entries()) {
    try { new Function(code); }
    catch (error) { assert(false, `${pilot.file}: inline script ${index + 1} syntax error: ${error.message}`); }
  }
}

if (failures) process.exit(1);
console.log(`direct-manipulation verification passed: ${pilots.length} pages`);
