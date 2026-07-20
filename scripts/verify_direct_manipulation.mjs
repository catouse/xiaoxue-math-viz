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
console.log(`direct-manipulation verification passed: ${pilots.length} pilot pages`);
