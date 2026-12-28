const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const root = path.join(__dirname, "..");
const read = name => fs.readFileSync(path.join(root,name),"utf8");
function element() {
  return {dataset:{},style:{},classList:{add(){},remove(){},contains(){return false}},querySelector(){return element()},addEventListener(){},appendChild(){},append(){},insertAdjacentElement(){}};
}
test("all 13 live research loaders index exactly the published records", async () => {
  const w = {URL, console:{table(){},error(...args){throw Error(args.join(" "))}}, setTimeout, clearTimeout,
    document:{readyState:"loading",addEventListener(){},getElementById:element,createElement:element},
    dispatchEvent(){},CustomEvent:class{constructor(type,x){this.type=type;this.detail=x.detail}},
    fetch:()=>Promise.reject(Error("Network disabled in deterministic test"))};
  w.window=w; vm.createContext(w);
  for (const name of ["DesertBible Evidence Review.js","DesertBible Database.js","Research Categories Part 2.js","Research Categories.js","DesertBible Index.js"]) vm.runInContext(read(name),w,{filename:name});
  const report=await w.DesertBibleIndex.initialize();
  assert.equal(report.length,13);
  assert.ok(report.every(r=>r.status==="Indexed" && r.added>0));
  const records=w.DesertBibleDatabase.all();
  const published=JSON.parse(read("research-data.json"));
  assert.equal(records.length,1173); assert.equal(published.length,1173);
  const byId=new Map(published.map(r=>[r.id,r]));
  assert.equal(byId.size,published.length);
  for (const r of records) {
    assert.ok(byId.has(r.id),r.id);
    assert.deepEqual(JSON.parse(JSON.stringify(r)),byId.get(r.id),r.id);
  }
});
test("all local HTML JavaScript and styles exist and parse", () => {
  const html=read("index.html");
  for (const m of html.matchAll(/<(?:script|link)\b[^>]*?\b(?:src|href)="(\.\/[^"]+)"/g)) {
    const name=decodeURIComponent(m[1].split("?")[0]);
    assert.ok(fs.existsSync(path.join(root,name)),name);
    if(name.endsWith(".js")) new vm.Script(read(name),{filename:name});
  }
  for (const m of html.matchAll(/<script\b(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)) new vm.Script(m[1],{filename:"index.html inline"});
});
test("public search separates AI behind a session-only invited password",()=>{
  const nav=read("Research Navigator.js");
  assert.ok(nav.includes('if (!prototypeToken) {\n    return search('));
  assert.ok(nav.includes('let prototypeToken = "";'));
  assert.ok(nav.includes('"Authorization": `Bearer ${prototypeToken}`'));
  assert.ok(!/localStorage\.setItem\([^\n]*prototypeToken/.test(nav));
});
