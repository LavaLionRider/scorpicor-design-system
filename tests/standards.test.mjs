import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = p => fs.readFileSync(path.join(root, p), "utf8");
const tokenSource = read("styles/tokens.css");
const light = tokenSource.split("/* Apply to navigation")[0];
const tokens = Object.fromEntries([...light.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map(m => [m[1], m[2].trim()]));
function value(name) {
  assert.ok(tokens[name], "Missing token " + name);
  const ref = /^var\((--[\w-]+)\)$/.exec(tokens[name]);
  return ref ? value(ref[1]) : tokens[name];
}
function luminance(color) {
  assert.match(color, /^#[0-9a-f]{6}$/i);
  return [1, 3, 5].map(i => parseInt(color.slice(i, i+2), 16)/255)
    .map(n => n <= .04045 ? n / 12.92 : ((n+.055)/1.055)**2.4)
    .reduce((sum, n, i) => sum + n * [.2126,.7152,.0722][i], 0);
}
test("canonical palette and interaction values", () => {
  for (const [key, expected] of Object.entries({
    "--navy":"#030b18","--cyan":"#22e1ed","--accent-blue":"#0789ff",
    "--paper":"#eff5fa","--surface":"#ffffff","--surface-raised":"#f6faff",
    "--ink":"#0a253c","--muted":"#3e5870","--accent":"#006b80","--line":"#c6d9e7",
    "--sds-control-height":"48px","--sds-sidebar-width":"224px","--sds-sidebar-compact-width":"72px",
    "--sds-space-1":"4px","--sds-space-2":"8px","--sds-space-3":"12px","--sds-space-4":"16px","--sds-space-6":"24px"
  })) assert.equal(value(key),expected,key);
});
test("core light text pairs meet 4.5:1", () => {
  const pairs = [["--ink","--paper"],["--muted","--surface"],["--accent","--surface"],
    ["--on-accent","--cyan"],["--sds-error","--sds-error-bg"],["--sds-warning","--sds-warning-bg"],
    ["--sds-success","--sds-success-bg"]];
  for (const [fg,bg] of pairs) {
    const [a,b] = [luminance(value(fg)),luminance(value(bg))].sort((a,b)=>b-a);
    assert.ok((a+.05)/(b+.05)>=4.5,fg+" on "+bg);
  }
});
test("all universal rule IDs retained", () => {
  const doc=read("docs/standard.md");
  for(let i=1;i<=14;i++) assert.match(doc,new RegExp("\\| SDS-"+String(i).padStart(3,"0")+" \\|"));
});
test("single ordered CSS entrypoint and package exports exist", () => {
  assert.deepEqual([...read("styles/index.css").matchAll(/@import "\.\/(.+)";/g)].map(m=>m[1]),
    ["tokens.css","base.css","controls.css","layout.css"]);
  const pkg=JSON.parse(read("package.json"));
  assert.equal(pkg.private,true);
  for(const file of Object.values(pkg.exports)) assert.ok(fs.existsSync(path.join(root,file)));
});
