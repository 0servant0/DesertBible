const test=require("node:test"),assert=require("node:assert/strict");
const vm=require("node:vm"),fs=require("node:fs");
const window={DesertBibleChronology:require("../DesertBible Chronology.js")};
vm.runInNewContext(fs.readFileSync("Research Article.js","utf8"),{window,URL});
const {compose}=window.DesertBibleArticle;
const records=require("../research-data.json");
test("every article has a substantive opening and omits duplicate paragraphs",()=>{
 for(const item of records){
  const doc=compose(item);
  assert.ok(doc.lead.trim(),item.id);
  assert.ok(!doc.sections.some(p=>p.text===doc.lead),item.id);
  assert.ok(doc.sources.every(s=>s.url.startsWith("https://")));
 }
});
test("relevance leads and missing data does not become filler",()=>{
 const pilate=records.find(r=>r.id==="ARC-031");
 assert.equal(compose(pilate).lead,pilate.significance);
 const thin=compose({id:"test",title:"Title",description:"Brief account.",date:"Undated",citations:[{title:"broken",url:"invalid"}],passages:[" "],limitations:"N/A"});
 assert.equal(thin.lead,"Brief account.");
 assert.equal(thin.date,"");
 assert.equal(thin.sources.length+thin.limits.length+thin.passages.length,0);
});
