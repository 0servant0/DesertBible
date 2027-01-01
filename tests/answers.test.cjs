const test=require("node:test"), assert=require("node:assert/strict");
const fs=require("node:fs"),vm=require("node:vm");
const context={window:{}};
vm.runInNewContext(fs.readFileSync("Search Answers.js","utf8"),context);
const {answer,answers,passages,build}=context.window.DesertBibleAnswers;
const records=require("../research-data.json");
const counts=JSON.parse(fs.readFileSync("index.html","utf8").match(/const bibleChapterCounts = (\{[^;]+\});/)[1]);
const index=build(fs.readFileSync("assets/engwebp_vpl.txt","utf8"),counts);
test("every answer links to existing text and checked historical records",()=>{
 for(const [,text,refs,id] of answers){
   for(const ref of refs) assert.ok(index.byRef.has(ref),ref);
   if(id) assert.ok(records.find(r=>r.id===id&&r.sourceReview.status==="scope-checked"&&r.citations.some(c=>c.reviewStatus==="scope-checked")),text);
 }
 for(const book of Object.keys(counts)){
  assert.ok(answer("Who wrote "+book+"?",counts,records)?.text,book);
  assert.ok(index.byRef.has(book+" 1:1"),book);
 }
});
test("unsupported questions never inherit answers based on a shared name",()=>{
 for(const q of ["Did Pilate write Romans?","Was Moses born in Bethlehem?","Who was Pilate's wife?","What is faith without works?"]) assert.equal(answer(q,counts,records),undefined);
 assert.equal(answer("Who was Pilate?",counts,records).id,"ARC-031");
 assert.match(answer("Who wrote Hebrews?",counts,records).text,/unknown|anonymous/i);
});
test("search retrieves actual verses, exact phrases and bounded ranges",()=>{
 assert.equal(passages(index,"God so loved the world")[0].label,"John 3:16");
 const range={book:"John",chapter:3,endChapter:3,verse:16,endVerse:18};
 assert.equal(passages(index,"",range).length,3);
 assert.equal(passages(index,"",{...range,endVerse:999}).length,0);
 assert.equal(passages(index,"the").length,0);
});
test("reference questions preserve their intended scope",()=>{
 const api=context.window.DesertBibleAnswers;
 assert.equal(api.referenceText("What does John 3:16 mean?"),"John 3:16");
 assert.equal(api.referenceText("Explain Psalm 23:1–4"),"Psalm 23:1–4");
 assert.equal(answer("Who wrote the book of Hebrews?",counts,records).record.id,"HC-BOOK-58");
 assert.equal(answer("What does John 3:16 mean?",counts,records).refs[1],"John 3:17");
});
