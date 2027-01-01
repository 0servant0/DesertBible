const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const context = {window:{}};
vm.runInNewContext(fs.readFileSync("DesertBible Prophecy.js","utf8"),context);
const {lookup} = context.window.DesertBibleProphecy;
test("both sides of a passage include their endpoints and respect numbering",()=>{
  for (const [book,chapter,start,end,role] of [
    ["Isaiah",7,14,16,"Prophecy"],["Matthew",1,20,23,"Fulfillment"],
    ["Hosea",11,1,1,"Earlier pattern"],["Psalms",22,18,18,"Earlier lament"]
  ]) {
    for(let verse=start-1;verse<=end+1;verse++) {
      const ref={book,chapter,verse};
      assert.equal(lookup(ref,"WEB")[0]?.role,verse>=start && verse<=end ? role : undefined);
      assert.equal(lookup(ref,"LXX").length,0);
    }
  }
});
test("parallel accounts stay distinct and link back to Zechariah",()=>{
  const hits=lookup({book:"Zechariah",chapter:9,verse:9},"WEB");
  assert.equal(hits.length,2);
  for(const {pair} of hits){
    const [book,chapter,verse]=pair[2];
    assert.equal(lookup({book,chapter,verse},"WEB")[0].pair,pair);
  }
});
