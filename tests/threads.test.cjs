const test=require("node:test"),assert=require("node:assert/strict");
const vm=require("node:vm"),fs=require("node:fs");
const window={};
for(const file of ["section-guide","Passage Threads","DesertBible Prophecy","Reading Context","Search Answers","Passage Reader"])
  vm.runInNewContext(fs.readFileSync(file+".js","utf8"),{window});
const counts=JSON.parse(fs.readFileSync("index.html","utf8").match(/const bibleChapterCounts = (\{[^;]+\});/)[1]);
const {byRef}=window.DesertBibleAnswers.build(fs.readFileSync("assets/engwebp_vpl.txt","utf8"),counts);
const {links,context,explain}=window.DBPassageReader;
const {entries,parse}=window.DBThreads;
test("every verse with WEB text has a passage in its chapter",()=>{
  assert.equal(Object.keys(window.DBSections).length,1189);
  for(const key of byRef.keys())assert.ok(context(key),key);
});
test("each passage study works in both directions and cites existing scripture",()=>{
  for(const [title,a,b] of entries)for(const [left,right] of [[a,b],[b,a]]){
    const ref=parse(left),target=parse(right);
    for(const verse of [ref.verse,ref.end]){
      const key=ref.book+" "+ref.chapter+":"+verse;
      assert.ok(byRef.has(key),key);
      assert.ok(links({...ref,verse}).some(r=>r.book===target.book&&r.chapter===target.chapter&&r.verse===target.verse&&r.end===target.end),title);
      assert.ok(explain(key,right.split("-")[0],"","",target.end).why,title);
    }
  }
});
test("customs stay specific, chapter context does not imply a prophecy",()=>{
  assert.match(explain("Ruth 4:7","Deuteronomy 25:9").why,/transfer|right to redeem/);
  assert.match(explain("Philippians 4:12","Psalms 23:4").why,/community/);
  assert.equal(explain("Ruth 4:18","Deuteronomy 25:9","sandal","sandal").priority,undefined);
  assert.match(explain("Matthew 2:15","Hosea 11:1").why,/Israel/);
  assert.match(explain("Hosea 11:1","Matthew 2:12","","",15).why,/Israel/);
});
test("indexed citations have a passage note, live WEB targets and a reverse lookup",()=>{
  for(const [from,to] of window.DBFootnotes){
    for(const [here,there] of [[from,to],[to,from]]){
      const ref=parse(here);
      for(let verse=ref.verse;verse<=ref.end;verse++){
        const key=ref.book+" "+ref.chapter+":"+verse;
        assert.ok(byRef.has(key),key);
        const hit=window.DBThreads.cited({...ref,verse}).find(x=>x.there===there);
        assert.ok(hit?.why,here+" -> "+there);
        assert.ok(explain(key,there.split("-")[0],"","",parse(there).end).why,here);
      }
    }
  }
});
test("a prophecy must intersect the actual cited verses",()=>{
  assert.equal(explain("Hosea 11:1","Matthew 2:1","","",3).priority,undefined);
});
