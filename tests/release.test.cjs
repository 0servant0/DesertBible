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
  assert.ok(nav.includes("openScripture(ref,{openResearch:true})"));
});

test("journal activity is bounded and only tracks completed actions",()=>{
 const nav=read("Research Navigator.js");
 const start=nav.indexOf("    function journalDay("),end=nav.indexOf("    function journalDayState",start);
 const store={journalActivity:{"invalid":{write:true},"2026-12-28":{write:true,review:"yes"}}};
 const {cleanJournalActivity,journalActivityPatch,journalDay}=new Function("store",nav.slice(start,end)+";return {cleanJournalActivity,journalActivityPatch,journalDay};")(store);
 assert.deepEqual(cleanJournalActivity(store.journalActivity),{"2026-12-28":{write:true,review:false,quiz:false,match:false}});
 const timestamp=new Date(2026,11,28,12).getTime();
 assert.equal(journalDay(timestamp),"2026-12-28");
 assert.deepEqual(journalActivityPatch("review",timestamp)["2026-12-28"],{write:true,review:true,quiz:false,match:false});
 assert.equal(store.journalActivity["2026-12-28"].review,"yes");
});
test("matching game uses distinct questions and existing saved answers only",()=>{
 const nav=read("Research Navigator.js"),start=nav.indexOf("    function matchDeck("),end=nav.indexOf("    function renderJournalMatch",start);
 const matchDeck=new Function("normalize",nav.slice(start,end)+";return matchDeck;")(v=>String(v||"").trim().toLowerCase());
 const items=[{question:"A",answer:"One"},{question:"a",answer:"Two"},{question:"B",answer:"one"},{question:"C",answer:"Three"},{question:"D",answer:"Four"}];
 assert.deepEqual(matchDeck(items),[items[0],items[3],items[4]]);
});
test("journal and recall actions preserve storage and backup compatibility",()=>{
 const nav=read("Research Navigator.js");
 assert.ok(nav.includes('const storageKey = "DesertBible.Navigator.v2"'));
 assert.ok(nav.includes('next.journalActivity=cleanJournalActivity(data.journalActivity)'));
 assert.ok(nav.includes('journalActivity:journalActivityPatch("write")'));
 assert.ok(nav.includes('lastReviewed: new Date(now).toISOString()'));
});

test("verse topic routing distinguishes verse-specific from chapter-only links",()=>{
 const nav=read("Research Navigator.js");
 const a=nav.slice(nav.indexOf("    const verseTopics ="),nav.indexOf("    function investigatePassage"));
 const b=nav.slice(nav.indexOf("    function parseResearchRange("),nav.indexOf("    function libraryMatches("));
 const normalize=v=>String(v||"").toLowerCase().trim();
 const {scopedVerseRecords,verseTopics,verseMatchLabel,checkedVerseTopics}=new Function("normalize",a+b+";return {scopedVerseRecords,verseTopics,verseMatchLabel,checkedVerseTopics};")(normalize);
 const records=JSON.parse(read("research-data.json"));
 const topics=verse=>checkedVerseTopics({book:"Micah",chapter:1,verse},records,{Micah:7});
 assert.equal(topics(13).get("Archaeology")[0].exact,true);
 assert.equal(topics(12).size,0);
 const john=checkedVerseTopics({book:"John",chapter:18,verse:28},records,{John:21});
 assert.equal(john.get("Archaeology")[0].exact,false);
 assert.equal(john.has("Historical context"),false);
 assert.equal(checkedVerseTopics({book:"John",chapter:18,verse:28},
   records.map(r=>({...r,citations:[]})),{John:21}).size,0);
 const counts={John:21,Genesis:50};
 const scope={references:[{book:"John",chapter:18,verse:28}],categories:verseTopics.Archaeology};
 const items=[
  {title:"Exact",category:"Archaeology",passages:["John 18:28-30"]},
  {title:"Chapter only",category:"Archaeology",passages:["John 18"]},
  {title:"Wrong verse",category:"Archaeology",passages:["John 18:1-5"]},
  {title:"Wrong category",category:"Theology",passages:["John 18:28"]},
  {title:"Wrong book",category:"Archaeology",passages:["Genesis 18:28"]}
 ];
 assert.deepEqual(scopedVerseRecords(items,scope,counts).map(r=>r.title),["Exact"]);
 assert.match(verseMatchLabel(items[0],scope.references,counts),/Verse-range/);
 assert.match(verseMatchLabel(items[1],scope.references,counts),/Broader chapter context/);
 assert.match(verseMatchLabel(items[2],scope.references,counts),/not verse-specific/);
 assert.deepEqual(scopedVerseRecords(items,{...scope,chapter:true},counts).map(r=>r.title),["Exact","Chapter only","Wrong verse"]);
 assert.deepEqual(scopedVerseRecords(items,{...scope,references:[{book:"John",chapter:19,verse:1}]},counts),[]);
});
test("all fifteen verse paths route to an exact text tool or a scoped research subject",()=>{
 const html=read("index.html"),nav=read("Research Navigator.js"),study=read("DesertBible Study.js");
 const section=html.slice(html.indexOf("  const categories = [",html.indexOf("function showBibleVerseResearch")),html.indexOf("  const grid = make",html.indexOf("function showBibleVerseResearch")));
 assert.equal([...section.matchAll(/^\s*\["[^"]+",/gm)].length,15);
 assert.ok(html.includes("openVerseTopic({...reference,translation:dbTranslationSelect.value},topic)"));
 assert.ok(nav.includes("if (!chapterMatches.length)"));
 assert.ok(nav.includes("investigatePassage(ref,topic)"));
 for(const param of ["book","chapter","verse","translation"])assert.ok(study.includes('url.searchParams.set("'+param+'"'));
 assert.ok(study.includes("openScripture(ref,{openResearch:true})"));
});

test("investigation board restores saved notes, unresolved questions and recent discoveries without mutating data",()=>{
  const nav=read("Research Navigator.js");
  const start=nav.indexOf("    function boardText("),end=nav.indexOf("    function boardOpenNote(",start);
  const boardModel=new Function(nav.slice(start,end)+";return boardModel;")();
  const data={notes:[
    {title:"Answered",noteType:"Question",resolved:true,date:"2026-12-29"},
    {title:"Pilate question",text:"Why was Pilate in Jerusalem?",noteType:"Question",reference:{book:"John",chapter:18,verse:28},date:"2026-12-27"},
    {title:"Latest journal",text:"A reflection",date:"2026-12-28"}
  ],history:[{query:"Pilate Stone",date:"2026-12-28"},{query:"Isaiah",date:"2026-12-25"}],
  bookmarks:[{title:"Inscription",date:"2026-12-26"}],highlights:[{title:"John 18:28",date:"2026-12-29"}]};
  const previous=JSON.stringify(data),model=boardModel(data);
  assert.equal(model.note.title,"Answered");
  assert.equal(model.question,"Why was Pilate in Jerusalem?");
  assert.equal(model.term,"John 18:28");
  assert.equal(model.recent.query,"Pilate Stone");
  assert.equal(model.saved.boardKind,"Highlight");
  assert.equal(model.origin,"Based on your saved note");
  assert.equal(JSON.stringify(data),previous);
  const fallback=boardModel({notes:[],bookmarks:[],highlights:[],history:[]});
  assert.equal(fallback.origin,"A place to begin");
  assert.equal(fallback.term,"Pilate Stone");
  assert.equal(boardModel({notes:[{title:"Untitled note",text:"Grace and mercy"}]}).term,"Grace and mercy");
  assert.equal(boardModel({notes:[{title:"My question",noteType:"Question",text:"What is the Pilate Stone?"}]}).term,"What is the Pilate Stone?");
  assert.equal(boardModel({lastResearch:{id:"AR-001",title:"Pilate Inscription"}}).origin,"Based on your last research record");
  assert.equal(boardModel({notes:[{title:"Resolved",noteType:"Question",resolved:true}],history:[{query:"Lachish"}]}).origin,"Based on your recent search");
});
test("investigation room preserves the public search boundary and accessible reduced-motion opening",()=>{
  const nav=read("Research Navigator.js"),css=read("DesertBible Experience.css");
  const board=nav.slice(nav.indexOf("    function renderInvestigationBoard"),nav.indexOf("function renderDiscover()"));
  assert.ok(board.includes('if (prototypeToken) boardAction(actions,"Ask Navigator"'));
  assert.ok(board.includes('search(model.term)'));
  assert.ok(board.includes('openPassageResearch(model.focus.reference)'));
  assert.ok(board.includes('reopenSavedDiscovery(model.saved)'));
  assert.ok(board.includes('boardOpenNote(model.note)'));
  assert.ok(board.includes('prefers-reduced-motion: reduce'));
  assert.ok(board.includes('sessionStorage.getItem("DesertBible.BoardReveal.v1")'));
  assert.ok(css.includes('pointer-events:none;\n  background: #030302;'));
  assert.ok(fs.existsSync(path.join(root,"assets/investigation-room.webp")));
});

test("full-screen openings are scoped to landing pages and preserve workspace navigation",()=>{
 const nav=read("Research Navigator.js"),css=read("DesertBible Experience.css");
 assert.ok(nav.includes('currentTab === "Discover" || currentTab === "Research" || currentTab === "Notebook"'));
 assert.ok(nav.includes('.db-history-hero:not([hidden])'));
 assert.ok(nav.includes('hero.after(navigation, status)'));
 assert.ok(nav.includes('root.insertBefore(navigation, content)'));
 assert.ok(nav.includes('root.insertBefore(status, content)'));
 assert.ok(nav.includes('arrangeFullscreenOpening();'));
 assert.ok(nav.includes('if (tab === "Research") resetJourneyFilters();'));
 assert.ok(nav.includes('if (tab === "Notebook" && !studyUI.editor?.dirty)'));
 assert.ok(read("DesertBible Foundation.js").includes('openNavigator("Research", "categories", true)'));
 assert.ok(css.includes('min-height:100svh'));
 assert.ok(css.includes('body:has(#dbNavigator.db-immersive-opening:not([hidden])) > header'));
 assert.ok(css.includes('--db-opening-content-width:min(92%,1320px)'));
 assert.ok(css.includes('prefers-reduced-motion:reduce'));
 for(const img of ["investigation-room.webp","research-journey-hero.webp","study-journal-hero.webp"]){
  assert.ok(fs.existsSync(path.join(root,"assets",img)));
  assert.ok(css.includes(img));
 }
});

test("mobile opening moves the live composer and research caveats, and restores desktop order",()=>{
  const source=read("Research Navigator.js");
  const start=source.indexOf("    const mobileOpening = window.matchMedia");
  const end=source.indexOf("    // Decorative background motion",start);
  const media={matches:false,addEventListener(event,fn){this.change=fn}};
  class Node {
    constructor(name,classes=[]){this.name=name;this.children=[];this.classes=classes;this.classList={contains:c=>this.classes.includes(c)};}
    get className(){return this.classes.join(" ")}
    set className(v){this.classes=v.split(" ")}
    get parentElement(){return this.parent}
    remove(){if(this.parent){this.parent.children=this.parent.children.filter(x=>x!==this);this.parent=null;}}
    insertBefore(n,b){n.remove();this.children.splice(b?this.children.indexOf(b):this.children.length,0,n);n.parent=this;}
    append(...ns){ns.forEach(n=>this.insertBefore(n,null));}
    after(n){const p=this.parent,i=p.children.indexOf(this);p.insertBefore(n,p.children[i+1]||null);}
    querySelector(sel){const matches=n=>sel===":scope > button"?n.name==="button":sel.includes(":not")?n.classes.includes("db-opening-scroll")&&!n.classes.includes("db-mobile-search-link"):n.classes.includes(sel.slice(1));for(const n of this.children){if(matches(n))return n;const result=n.querySelector(sel);if(result)return result;}return null;}
  }
  const content=new Node("content");
  const home=new Node("home"),hero=new Node("hero",["db-fullscreen-hero","db-board-hero"]),search=new Node("search",["db-home-research"]),scroll=new Node("button",["db-opening-scroll"]),board=new Node("board");
  hero.append(search,scroll);home.append(hero,board);content.append(home);
  const make=(tag,_text,p)=>{const n=new Node(tag);p.append(n);return n;};
  const button=(p,text,fn)=>{const n=make("button",text,p);n.onClick=fn;return n;};
  new Function("window","content","make","button",source.slice(start,end))({matchMedia:()=>media},content,make,button);
  media.change();assert.deepEqual(hero.children,[search,scroll]);
  media.matches=true;media.change();assert.deepEqual(home.children,[hero,search,board]);assert.equal(hero.children.length,2);
  media.change();assert.equal(hero.children.length,2);
  media.matches=false;media.change();assert.deepEqual(hero.children,[search,scroll]);assert.deepEqual(home.children,[hero,board]);
  const library=new Node("library"),research=new Node("hero",["db-fullscreen-hero","db-history-hero"]),stats=new Node("stats",["db-research-stats"]),disclaimer=new Node("p",["db-research-disclaimer"]),action=new Node("button"),timeline=new Node("timeline");
  home.remove();research.append(stats,disclaimer,action);library.append(research,timeline);content.append(library);
  media.matches=true;media.change();const context=library.children[1];assert.deepEqual(context.children,[stats,disclaimer]);assert.deepEqual(research.children,[action]);assert.equal(library.children[2],timeline);
  media.matches=false;media.change();assert.deepEqual(research.children,[stats,disclaimer,action]);assert.deepEqual(library.children,[research,timeline]);
});

test("fresh visits autoplay; only an explicit pause persists during navigation",()=>{
  const source=read("Research Navigator.js"),css=read("DesertBible Experience.css");
  const start=source.indexOf("    const motionPreference =");
  const end=source.indexOf("    function arrangeFullscreenOpening",start);
  const node=()=>({children:[],attrs:{},classes:new Set(),setAttribute(k,v){this.attrs[k]=v}});
  const hero=()=>{const h=node();h.classList={toggle:(c,on)=>on?h.classes.add(c):h.classes.delete(c)};return h};
  const make=(tag,t,p)=>{const n=node();n.tag=tag;p.children.push(n);return n};
  const button=(p,t,fn)=>{const n=make("button",t,p);n.click=fn;return n};
  const instances=[];
  const createMount=(reduced=false)=>{
    const media={matches:reduced,addEventListener(type,fn){this.change=fn}};
    const window={matchMedia:()=>media,DesertBibleLiveArt:{mount(){const art={setPlaying(value){this.playing=value},destroy(){this.destroyed=true}};instances.push(art);return art}}};
    const mount=new Function("window","make","button",source.slice(start,end)+"\nreturn mountHeroMotion;")(window,make,button);
    return {mount,media};
  };
  const {mount,media}=createMount();
  const first=hero();mount(first);
  const scene=first.children[0],toggle=first.children[1].children[0];
  assert.equal(scene.attrs["aria-hidden"],"true");
  assert.equal(toggle.attrs["aria-label"],"Pause background animation");
  assert.equal(instances.at(-1).playing,true);
  toggle.click();assert.ok(first.classes.has("db-motion-paused"));
  assert.equal(instances.at(-1).playing,false);
  const second=hero();mount(second);
  assert.ok(instances.at(-2).destroyed);
  assert.equal(instances.at(-1).playing,false);
  second.children[1].children[0].click();
  assert.equal(instances.at(-1).playing,true);
  media.change({matches:true});assert.equal(instances.at(-1).playing,false);
  second.children[1].children[0].click();assert.equal(instances.at(-1).playing,true);
  const fresh=hero();createMount().mount(fresh);assert.equal(instances.at(-1).playing,true);
  const accessible=hero();createMount(true).mount(accessible);
  assert.equal(instances.at(-1).playing,false);
  assert.equal(accessible.children[1].children[0].attrs["aria-label"],"Play background animation");
  accessible.children[1].children[0].click();assert.equal(instances.at(-1).playing,true);
  assert.ok(!source.slice(start,end).includes("localStorage"));
  assert.ok(!source.slice(start,end).includes("IntersectionObserver"));
  assert.ok(!source.slice(start,end).includes("document.hidden"));
  assert.ok(source.includes("mountHeroMotion(active ? hero : null)"));
  assert.match(css,/animation-play-state:paused/);
  assert.match(css,/#dbNavigator\[data-theme="contrast"\] \.db-live-scene/);
  assert.ok(read("index.html").includes("Experience.css?v=21"));
  assert.ok(read("index.html").includes("Navigator.js?v=52"));
});
 
test("living art draws original images with continuous scene motion and pauses correctly",()=>{
  const source=read("DesertBible Living Art.js");
  let next=0,callbacks=new Map(),draws=[],loaded,gradientCount=0;
  const ctx={
    setTransform(){},clearRect(){},translate(){},scale(){},save(){},restore(){},
    createRadialGradient(){gradientCount++;return{addColorStop(){}}},
    fillRect(){},beginPath(){},moveTo(){},lineTo(){},closePath(){},clip(){},
    drawImage(...args){draws.push(args)}
  };
  const window={devicePixelRatio:2,matchMedia:()=>({matches:false,addEventListener(){},removeEventListener(){}}),addEventListener(){},removeEventListener(){}};
  const canvas={className:"",setAttribute(){},getContext:()=>ctx,remove(){}};
  class Image {constructor(){loaded=this;this.naturalWidth=1600;this.naturalHeight=900;}set src(value){this.url=value}}
  const document={hidden:false,createElement:()=>canvas};
  const sandbox={window,document,Image,requestAnimationFrame(fn){callbacks.set(++next,fn);return next},cancelAnimationFrame(id){callbacks.delete(id)},getComputedStyle:()=>({backgroundPosition:"center, 96% center",backgroundImage:'linear-gradient(0deg,black,transparent), url("original.webp")'})};
  vm.runInNewContext(source,sandbox);
  const api=window.DesertBibleLiveArt;
  for(const [kind,asset] of [["db-board-hero","investigation-room.webp"],["db-history-hero","research-journey-hero.webp"],["ms-hero","study-journal-hero.webp"]]){
    const scene={clientWidth:390,clientHeight:844,prepend(){},style:{setProperty(){}},classList:{add(){}}};
    const hero={classList:{contains:c=>c===kind},closest:()=>null};
    const art=api.mount(scene,hero);
    assert.equal(loaded.url,"./assets/"+asset);
    art.setPlaying(true);loaded.onload();
    assert.equal(canvas.width,585);
    assert.ok(callbacks.size);
    const step=stamp=>{const batch=[...callbacks.values()];callbacks.clear();batch.forEach(fn=>fn(stamp))};
    const start=draws.length;step(100);step(150);step(200);
    assert.ok(draws.length>start);
    if(kind==="db-history-hero")assert.ok(draws.some(d=>d.length===9));
    assert.ok(gradientCount>0);
    art.setPlaying(false);assert.equal(callbacks.size,0);
    art.setPlaying(true);assert.equal(callbacks.size,1);
    art.destroy();assert.equal(callbacks.size,0);
  }
  const c=api.crop(390,844,1600,900,.96,.5,1.1,[.79,.48]);
  assert.ok(c.x<=0&&c.y<=0&&c.x+1600*c.scale>=390&&c.y+900*c.scale>=844);
});
