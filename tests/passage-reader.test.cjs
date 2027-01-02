const test=require("node:test");
const assert=require("node:assert/strict");
const vm=require("node:vm"),fs=require("node:fs");
const ctx={window:{},URL,URLSearchParams,location:{href:"https://example.org/DesertBible/"}};
vm.runInNewContext(fs.readFileSync("commentary.js","utf8"),ctx);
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
test("shared words alone do not establish significance",()=>{
 assert.match(reason("John 3:16","Romans 5:8","",""),/Paul/);
 assert.match(reason("a","b","the wilderness","in the wilderness"),/no specific reason/);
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
test("commentary opens readable pages and preserves explicit section ranges",async()=>{
 const api=ctx.window.DBCommentary;
 const data={commentary:{id:"john-calvin"},book:{id:"JHN"},chapter:{number:3,content:[{type:"verse",number:13,text:"John 3:13-18\n\nSection text"}]}};
 const get=async()=>data;
 const note=await notes({book:"John",chapter:3,verse:16},{John:"JHN"},get);
 assert.equal(note.source.name,"John Calvin");
 assert.equal(note.start,13);
 assert.equal(note.end,18);
 assert.match(note.url,/DesertBible\/commentary.html\?id=john-calvin&book=JHN&chapter=3&verse=16/);
 assert.equal(await notes({book:"John",chapter:3,verse:19},{John:"JHN"},get),null);
 assert.equal(api.sources("GEN").some(s=>s.id==="barnes"),false);
 assert.equal(api.sources("ROM").some(s=>s.id==="catena"),false);
 assert.equal(api.sources("JHN").some(s=>s.id==="catena"),true);
 assert.match(api.chapterLink("matthew","John",3),/mhcw\/john\/3.htm$/);
 assert.match(api.chapterLink("spurgeon","Psalms",23),/tod\/psalms\/23.htm$/);
});
test("multiple scholars can be read even if one provider fails",async()=>{
 const get=async url=>{
   const id=url.split("/c/")[1].split("/")[0];
   if(!["john-gill","barnes"].includes(id))throw Error("Unavailable");
   return {commentary:{id},book:{id:"JHN"},chapter:{number:3,content:[{type:"verse",number:16,text:id}]}};
 };
 const result=await notes({book:"John",chapter:3,verse:16},{John:"JHN"},get);
 assert.equal(result.source.name,"Albert Barnes");
 const names=[];
 await result.others(item=>names.push(item.source.name));
 assert.deepEqual(names,["John Gill"]);
});
