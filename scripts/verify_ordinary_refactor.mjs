import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pages = [
  { file: "小学/准备课数一数.html", answers: ["7", "blue", "8"] },
  { file: "小学/位置.html", answers: ["上|上面", "右|右边", "前|前面"] },
];

let failures = 0;
const assert = (condition, message) => {
  if (condition) return;
  failures++;
  console.error(`FAIL: ${message}`);
};

for (const spec of pages) {
  const filename = path.join(root, spec.file);
  const html = fs.readFileSync(filename, "utf8");
  const ids = [...html.matchAll(/\bid=["']([^"']+)["']/gi)].map(match => match[1]);
  const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);
  const answers = [...html.matchAll(/class=["'][^"']*challenge-card[^"']*["'][^>]*data-answer=["']([^"']+)["']/gi)].map(match => match[1]);
  const inlineScripts = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)].map(match => match[1]);
  const localRefs = [...html.matchAll(/\b(?:src|href)=["']([^"']+)["']/gi)].map(match => match[1]).filter(ref => !/^(?:#|https?:|data:|javascript:)/i.test(ref));

  assert((html.match(/<h1\b/gi) || []).length === 1, `${spec.file}: should have exactly one h1`);
  assert((html.match(/class=["'][^"']*lesson-section/gi) || []).length === 2, `${spec.file}: should have exactly two core lesson sections`);
  assert((html.match(/class=["'][^"']*challenge-card/gi) || []).length === 3, `${spec.file}: should have three challenge cards`);
  assert(html.includes("../assets/ordinary-lesson.css"), `${spec.file}: missing ordinary lesson CSS`);
  assert(html.includes("../assets/ordinary-lesson.js"), `${spec.file}: missing ordinary lesson quiz logic`);
  assert(html.includes('src="侧边目录.js"'), `${spec.file}: missing course sidebar`);
  assert(!html.includes("ordinary-quick-check.js"), `${spec.file}: should not mount the legacy generic quick check`);
  assert(duplicateIds.length === 0, `${spec.file}: duplicate ids ${duplicateIds.join(", ")}`);
  assert(JSON.stringify(answers) === JSON.stringify(spec.answers), `${spec.file}: unexpected answer contract ${JSON.stringify(answers)}`);

  for (const ref of localRefs) {
    const target = path.resolve(path.dirname(filename), ref.split(/[?#]/)[0]);
    assert(fs.existsSync(target), `${spec.file}: missing local resource ${ref}`);
  }
  for (const [index, code] of inlineScripts.entries()) {
    try { new Function(code); }
    catch (error) { assert(false, `${spec.file}: inline script ${index + 1} syntax error: ${error.message}`); }
  }
}

// Position model: rotating the learner also rotates every relative direction.
const rotate = ([x, y], turns) => {
  let result = [x, y];
  for (let i = 0; i < turns; i++) result = [-result[1], result[0]];
  return result;
};
assert(JSON.stringify(rotate([0, -1], 1)) === JSON.stringify([1, 0]), "front should become screen-right after a right turn");
assert(JSON.stringify(rotate([1, 0], 2)) === JSON.stringify([-1, 0]), "relative right should become screen-left after turning around");
assert(JSON.stringify(rotate([0, 1], 3)) === JSON.stringify([1, 0]), "relative back should rotate consistently after a left turn");

if (failures) process.exit(1);
console.log(`ordinary-refactor verification passed: ${pages.length} pages, 6 challenges`);
