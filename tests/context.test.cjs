const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const vm=require("node:vm");
const context={window:{}};
vm.runInNewContext(fs.readFileSync("Reading Context.js","utf8"),context);
const {pick,parse,paths}=context.window.DesertBibleContext;
test("reading pairs cover every book and point to real chapters",()=>{
  const counts=JSON.parse(fs.readFileSync("index.html","utf8").match(/const bibleChapterCounts = (\{[^;]+\});/)[1]);
  for(const book of Object.keys(counts)) assert.ok(pick({book,chapter:1,verse:1}),book);
  for(const pair of paths) for(const label of pair.slice(0,2)){
    const ref=parse(label);
    assert.ok(ref.verse>0&&ref.chapter>0&&ref.chapter<=counts[ref.book],label);
    assert.ok(pick(ref).includes(label),label);
  }
});
