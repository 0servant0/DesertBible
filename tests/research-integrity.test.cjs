const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const root = path.join(__dirname,"..");
const w = {URL}; w.window = w;
vm.createContext(w);
for(const file of ["DesertBible Evidence Review.js","DesertBible Database.js"]) vm.runInContext(fs.readFileSync(path.join(root,file),"utf8"),w);
const records = JSON.parse(fs.readFileSync(path.join(root,"research-data.json"),"utf8"));
for(const r of records) w.DesertBibleDatabase.register(r);
const get=w.DesertBibleDatabase.get, ground=w.DesertBibleEvidenceReview.ground;
test("corpus count, scoped audit and static/runtime parity",()=>{const audit=w.DesertBibleDatabase.audit();assert.equal(audit.totalRecords,1173);assert.equal(audit.independentlyVerifiedRecords,0);assert.equal(audit.scopedSourceCheckedRecords,25);for(const r of records){assert.equal(JSON.stringify(get(r.id).sourceReview),JSON.stringify(r.sourceReview));assert.equal(JSON.stringify(get(r.id).citations),JSON.stringify(r.citations));}});
test("source metadata is taken from database, not model",()=>{const result=ground("Pilate held office [1].",[{id:"ARC-031",number:1,title:"false",citations:[{url:"https://fake.example"}]}],get);assert.equal(result.ok,true);assert.equal(result.sources[0].title,"Pontius Pilate Inscription");assert.ok(!result.sources[0].citations.some(c=>c.url.includes("fake.example")));});
test("fail closed on absent, ambiguous, unreviewed, unknown or model links",()=>{for(const [answer,sources] of [["No citation",[]],["Claim [1]",[{id:"missing",number:1}]],["Claim [1]",[{id:"CL-housing",number:1}]],["Claim [1]",[{id:"ARC-031",number:1},{id:"AD-064",number:1}]],["Claim [1] [2]",[{id:"ARC-031",number:1}]],["Claim [1] https://fake.example",[{id:"ARC-031",number:1}]]]) assert.equal(ground(answer,sources,get).ok,false);});
test("each answer paragraph needs its own well-formed citation", () => {
  const refs = [{id:"ARC-031",number:1}];
  for (const text of ["Pilate [1].\n\nUnsupported claim.", "Pilate [1].\n\n[1]", "Pilate [1] [2,3]", "Pilate [01]"]) {
    assert.equal(ground(text, refs, get).ok, false);
  }
  assert.equal(ground("Pilate held office [1].\n\nThe inscription does not describe the trial [1].", refs, get).ok, true);
});
