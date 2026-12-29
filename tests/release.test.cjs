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

test("Pilate Stone search ranks the inscription ahead of unrelated stone topics",()=>{
  const nav=read("Research Navigator.js");
  const source=nav.slice(nav.indexOf("    function rank(item, query) {"),nav.indexOf("    let searchSequence",nav.indexOf("    function rank(item, query) {")));
  const normalize=v=>String(v||"").normalize("NFKD").replace(/\p{M}/gu,"").toLowerCase().trim();
  const researchWords=v=>normalize(v).match(/[\p{L}\p{N}]+/gu)||[];
  const rank=new Function("normalize","tokens","researchWords","parseResearchRange","recordRanges","researchRangeOverlap",source+";return rank;")(normalize,researchWords,researchWords,()=>null,()=>[],()=>false);
  const records=JSON.parse(read("research-data.json"));
  const results=records.map(r=>({r,score:rank(r,"Pilate Stone")})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score);
  assert.ok(results.length>0);
  assert.match(results[0].r.title,/pilate/i);
  assert.ok(!results.some(x=>x.r.title==="The rejected stone"||x.r.title==="Rosetta Stone"));
});

test("historical journey includes every timeline record exactly once",()=>{
  const nav=read("Research Navigator.js");
  const code=nav.slice(nav.indexOf("    const historyEras = ["),nav.indexOf("    function eraForRecord"));
  const {historyEras,eraEvents}=new Function(code+";return {historyEras,eraEvents};")();
  const records=JSON.parse(read("research-data.json"));
  const actual=historyEras.flatMap(era=>eraEvents(era,records).map(item=>item.id));
  assert.deepEqual(actual,records.filter(item=>/^HT-\d+$/.test(item.id)).map(item=>item.id).sort());
  for(const era of historyEras)assert.ok(fs.existsSync(path.join(root,"assets/history-"+era.art+".webp")));
});
test("passage journey preserves selected Scripture and explicit reference matching",()=>{
  const nav=read("Research Navigator.js"),study=read("DesertBible Study.js");
  assert.ok(study.includes("api.openPassageResearch(savedReference,category)"));
  assert.ok(nav.includes("researchState.passage={...reference}"));
  assert.ok(nav.includes("researchRangeOverlap(exact,r)"));
  assert.ok(nav.includes("openScripture(ref,{openResearch:false})"));
});
