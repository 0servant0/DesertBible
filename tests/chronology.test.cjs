const test=require("node:test"),assert=require("node:assert/strict");
const chron=require("../DesertBible Chronology.js"),records=require("../research-data.json");
test("every collection record has one place; dates are ordered and original dates preserved",()=>{
 const groups=chron.group(records),entries=groups.flatMap(g=>g.records);
 assert.equal(entries.length,1173);assert.equal(new Set(entries.map(x=>x.item.id)).size,records.length);
 assert.ok(entries.every(x=>!x.info.unknownDate&&x.info.date===String(x.item.date||"").trim()));
 assert.equal(groups[0].id,"narrative");assert.equal(groups.at(-1).id,"undated");
 for(const g of groups){const dated=g.records.filter(x=>x.info.start!==null);assert.ok(dated.every((x,i)=>!i||dated[i-1].info.start<=x.info.start));}
 assert.ok(records.filter(x=>!x.date).every(x=>chron.classify(x).start===null));
 assert.ok(groups.find(g=>g.id==="undated").records.every(x=>x.info.start===null));
 assert.ok(groups.find(g=>g.id==="across").records.every(x=>x.info.start===null));
 assert.ok(chron.classify({date:"Not a known date"}).unknownDate);
});
test("artifact and event dates remain distinct, and references explicitly scoped",()=>{
 const get=id=>chron.classify(records.find(x=>x.id===id));
 assert.equal(get("ARC-006").start,-691);assert.match(get("ARC-006").check.scope,/701 BCE/);
 assert.equal(get("ARC-004").start,-825);assert.equal(get("ARC-001").start,-1208);
 assert.deepEqual(get("VE022").check.bounds,[-830,-805]);
 const checked=records.filter(x=>chron.classify(x).check);
 assert.equal(checked.length,17);
 for(const r of checked)assert.equal(new URL(chron.classify(r).check.url).protocol,"https:");
});
test("overview rendering preserves all substantive text",()=>{
 for(const r of records){
  assert.ok(chron.preview(r).length>0);
  const reconstructed=chron.sections(r.description).map(p=>(p.heading?p.heading+": ":"")+p.text).join(" ");
  const normalize=s=>s.replace(/\s+/g," ").trim();
  assert.equal(normalize(reconstructed),normalize(r.description),r.id);
 }
});
