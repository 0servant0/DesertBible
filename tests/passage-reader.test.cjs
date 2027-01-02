const test=require("node:test");
const assert=require("node:assert/strict");
const vm=require("node:vm"),fs=require("node:fs");
const ctx={window:{}};
vm.runInNewContext(fs.readFileSync("Passage Reader.js","utf8"),ctx);
const {notes,references,reason}=ctx.window.DBPassageReader;
test("commentary requires matching author, book, chapter and verse",async()=>{
  const data={commentary:{id:"adam-clarke"},book:{id:"JHN"},chapter:{number:3,content:[{type:"verse",number:16,text:"Test note"}]}};
  const get=(verse)=>notes({book:"John",chapter:3,verse},{John:"JHN"},async()=>data);
  assert.equal((await get(16)).text,"Test note");
  assert.equal(await get(15),null);
  for(const [object,key,value] of [[data.commentary,"id","other"],[data.book,"id","MAT"],[data.chapter,"number",4]]){
    const original=object[key]; object[key]=value;
    assert.equal(await get(16),null);
    object[key]=original;
  }
});
test("cross references retain ranges and omit duplicates or invalid destinations",()=>{
 const row={book:"JHN",chapter:3,verse:16,endVerse:18};
 const hits=references([row,row,{...row,verse:19},{...row,chapter:22},{...row,book:"X"}],{John:"JHN"},{John:21});
 assert.equal(hits.length,1);assert.equal(hits[0].end,18);
});
test("specific parallels, word matches and unexplained links are distinguished",()=>{
 assert.match(reason("John 3:16","Romans 5:8","",""),/Paul/);
 assert.match(reason("a","b","the wilderness","in the wilderness"),/shared|share/);
 assert.match(reason("a","b","a tree","a city"),/no specific reason/);
});
test("relevance and interpretive limits are separate in either direction",()=>{
 const {explain}=ctx.window.DBPassageReader;
 const a=explain("John 19:1","Isaiah 53:5","","");
 assert.match(a.why,/suffering/);
 assert.match(a.limit,/quoting/);
 assert.equal(explain("Isaiah 53:5","John 19:1","","").body,a.body);
 const match=explain("John 3:16","Romans 5:8","","");
 assert.match(match.body,/Paul/);
 assert.match(match.why,/love/);
 const fallback=explain("x","y","sea","grass");
 assert.equal(fallback.kind,"Suggested comparison");
 assert.ok(!fallback.why);
});
test("each scoped source in the current library has a relevance note",()=>{
 const entries=require("../research-data.json").filter(r=>r.sourceReview.status==="scope-checked");
 for(const item of entries)assert.ok(ctx.window.DBPassageReader.evidence(item.sourceReview.scope),item.id);
});
