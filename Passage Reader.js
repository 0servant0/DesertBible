(() => {
  "use strict";
  const add=(parent,tag,text,cls)=>{
    const node=document.createElement(tag);
    if(text) node.textContent=text;
    if(cls) node.className=cls;
    parent.append(node);
    return node;
  };
  const link=(parent,text,url)=>{
    const a=add(parent,"a",text+" ↗");
    a.href=url; a.target="_blank"; a.rel="noopener noreferrer";
  };
  const label=r=>r.book+" "+r.chapter+":"+r.verse;
  const readings=[
    ["John 3:16","Romans 5:8","John describes God giving his Son out of love for the world. Paul identifies Christ’s death as the act that demonstrates that love.","Paul shows when that love reaches people. Christ dies for them while they are still sinners."],
    ["John 3:16","1 John 4:9","Both passages describe God sending his Son so that people might live through him.","The letter explains how people can recognize the love John describes. They can see it in what God did."],
    ["John 3:16","John 3:15","Both verses promise eternal life to those who believe. Verse 16 explains what moved God to give his Son.","The promise rests on God’s love for the world."],
    ["John 3:16","Romans 8:32","John speaks of God giving his Son. Paul recalls the same gift as he asks what God will provide for believers.","Paul turns the gift of the Son into a reason to trust God in suffering."],
    ["John 3:16","John 11:25","John 3 promises eternal life to believers. Speaking to Martha after Lazarus dies, Jesus calls himself the resurrection and the life.","Martha’s grief gives the promise a human setting. Jesus speaks of life even in the face of death."],
    ["John 3:16","John 6:40","Both passages connect belief in the Son with eternal life. John 6 adds Jesus’ promise to raise believers on the last day.","Jesus connects the gift of life with the future resurrection."],
    ["John 3:16","John 3:36","Both verses describe life through faith in the Son. Verse 36 also describes the consequence of rejecting him.","The chapter closes by asking how people respond to the gift described in verse 16."],
    ["John 3:16","1 John 4:19","John describes God’s gift of his Son. The letter traces our capacity to love back to God loving us first.","The letter brings the gift into daily life. Love received from God becomes love offered to others."],
    ["Genesis 1:1","John 1:1","Both books open “In the beginning.” Genesis describes God creating the heavens and earth. John introduces the Word already present with God.","John places the story of Jesus within the story of creation. Read John 1:3 and 1:14 for the link between the Word, creation and human life."],
    ["Genesis 1:1","Hebrews 11:3","Genesis names God as Creator. Hebrews describes creation through God’s word as something believers understand by faith.","Creation is the first example Hebrews gives of faith reaching beyond what people can see."],
    ["Genesis 1:1","Isaiah 45:18","Genesis describes the creation of heaven and earth. Isaiah adds that God formed the earth to be inhabited.","Isaiah draws attention to the purpose of the created world as a home for life."],
    ["Genesis 1:1","Revelation 4:11","Genesis opens with God creating. In Revelation, the worshippers give creation as their reason for honoring God.","The opening act of Scripture becomes a reason for worship."],
    ["Psalms 23:1","Philippians 4:19","The psalmist trusts the shepherd to meet his needs. Paul assures the Philippians that God will supply theirs through Christ.","Paul applies trust in God’s provision to a community that had shared its resources with him."],
    ["Psalms 23:1","John 10:11","The psalmist calls the Lord his shepherd. Jesus says the good shepherd lays down his life for the sheep.","Jesus shows the personal cost of the shepherd’s care."],
    ["Psalms 23:1","Isaiah 40:11","Psalm 23 names the Lord as shepherd. Isaiah pictures a shepherd gathering lambs, carrying them and gently leading nursing ewes.","Isaiah gives a picture of what care looks like for the most vulnerable members of the flock."],
    ["Psalms 23:1","John 10:27","The psalmist says “my shepherd.” Jesus describes sheep who recognize his voice and follow him.","The image joins personal trust with listening and following."],
    ["Micah 1:13","2 Kings 18:17","Micah addresses Lachish and warns its people to harness their chariots. Kings describes an Assyrian force leaving Lachish for Jerusalem.","The route in Kings helps explain why danger at Lachish mattered to Jerusalem as well."],
    ["Micah 1:13","2 Chronicles 32:9","Micah warns Lachish. Chronicles places Sennacherib at Lachish while his servants carry a message to Jerusalem.","The siege gives historical context to the urgency of Micah’s warning."],
    ["Micah 1:13","Joshua 10:3","Micah names Lachish among Judah’s towns. Joshua names a king of Lachish among rulers called to join a military alliance.","Joshua introduces the city’s earlier political role, giving geographical depth to Micah’s address."],
    ["Micah 1:13","Joshua 15:39","Joshua lists Lachish among the towns allotted to Judah. Micah addresses that town directly.","The place list locates Micah’s warning within Judah’s own territory."],
    ["John 19:1","Matthew 27:26","Both Gospels describe Pilate having Jesus flogged. Matthew places the scene alongside the release of Barabbas.","Matthew makes the contrast between the prisoner released and the prisoner punished especially vivid."],
    ["John 19:1","Mark 15:15","Both accounts describe Jesus being flogged under Pilate. Mark adds Pilate’s desire to satisfy the crowd.","Mark highlights the pressure surrounding Pilate’s decision."],
    ["John 19:1","Isaiah 53:5","Christians read the flogging of Jesus alongside the wounds of Isaiah’s servant.","The servant passage gives Christians a way to understand Jesus’ suffering as suffering on behalf of others.","John 19:1 narrates the flogging without directly quoting Isaiah."]
  ];

  const chapterMessage={
    "John 3":"Jesus describes new birth by the Spirit. The promise of life through the Son leads into John the Baptist’s testimony about who Jesus is.",
    "Romans 5":"Paul begins with peace with God, explains how Christ reconciles enemies, then contrasts death through Adam with life through Christ.",
    "1 John 4":"The letter connects confessing Jesus Christ come in the flesh with loving others as God has loved us.",
    "Psalms 23":"The speaker moves from green pastures through a dark valley to a table surrounded by enemies. God’s presence holds those scenes together.",
    "Philippians 4":"Paul urges the church toward peace and prayer, then describes the contentment he learned through changing circumstances and the help he received.",
    "John 1":"The Word through whom the world came into being enters human life. The rest of the chapter follows witnesses learning to recognize Jesus.",
    "Genesis 1":"God brings order and life to the world and entrusts its creatures to human beings made in his image.",
    "Micah 1":"Micah traces the consequences of rebellion from Samaria to Judah’s towns and mourns as danger reaches Jerusalem.",
    "John 13":"Jesus washes his disciples’ feet before his departure and calls them to love one another as he has loved them.",
    "Ruth 2":"Ruth’s search for food brings her to Boaz’s field. Naomi recognizes that the man who protected Ruth is one of their family redeemers.",
    "Exodus 12":"The instructions for the Passover meal become a way for future generations to remember Israel’s deliverance from Egypt.",
    "Isaiah 53":"The speakers reconsider the servant’s suffering. They come to see a burden borne on behalf of others.",
    "John 19":"John follows Jesus from Pilate’s judgment to burial, identifying moments in the crucifixion that he reads as fulfillment of Scripture."
  };
  function context(label,end) {
    const [key,v]=label.split(":");
    const data=window.DBSections?.[key];
    if(!data) return;
    const [sections,notes]=data;
    const selected=sections.filter(([l,h])=>l<=(end||+v)&&h>=+v);
    if(!selected.length)return;
    const [lo,,title]=selected[0],hi=selected.at(-1)[1];
    const outline=notes.find(([l,h])=>l<=+v&&h>=+v);
    return {key,lo,hi,title,sections,selected,outline,message:chapterMessage[key]};
  }
  const range=(l,h)=>l===h?l:l+"–"+h;
  function showContext(parent,ref,end,index) {
    const info=context(ref,end);
    if(!info)return;
    const {key,sections,selected,message,outline}=info;
    const box=add(parent,"div",null,"db-reading-map");
    for(const [l,h,title] of selected) add(box,"strong",key+":"+range(l,h)+" · "+title);
    if(message)add(box,"p",message);
    else if(outline)add(box,"p","“"+outline[2]+"” — Adam Clarke, outline of "+key+":"+range(...outline));
    const drawer=add(box,"details");
    add(drawer,"summary","Read "+key+" in context");
    drawer.ontoggle=()=>{
      if(!drawer.open||drawer.childElementCount>1)return;
      for(const [l,h,title] of sections){
        const part=add(drawer,"details");
        add(part,"summary",range(l,h)+" · "+title);
        part.open=selected.some(s=>s[0]===l);
        for(let n=l;n<=h;n++){
          const text=index?.byRef.get(key+":"+n)?.text;
          if(text)add(part,"p",n+"  "+text,n>=+ref.split(":")[1]&&n<=(end||+ref.split(":")[1])?"db-focus-verse":"");
        }
      }
      add(drawer,"small","World English Bible · Berean Standard Bible headings adapted to WEB numbering");
    };
  }
  function links(ref,raw=[]) {
    const extra=[];
    for(const {pair,side} of window.DesertBibleProphecy?.lookup(ref)||[]){
      const [book,chapter,verse,end]=pair[3-side];
      extra.push({book,chapter,verse,end});
    }
    for(const hit of window.DBThreads?.lookup(ref)||[]) extra.push(hit.target);
    for(const hit of window.DBThreads?.cited(ref)||[]) extra.push(hit.target);
    for(const [a,b] of [...readings,...window.DesertBibleContext?.paths||[]]){
      const other=a===label(ref)?b:b===label(ref)?a:null;
      if(other&&window.DBThreads)extra.push(window.DBThreads.parse(other));
    }
    const all=[...raw,...extra];
    const unique=new Map(all.map(r=>[label(r)+"-"+r.end,r]));
    const ranked=[...unique.values()].map(r=>{
      const {priority=0,body}=explain(label(ref),label(r),"","",r.end);
      return {r,priority,body};
    });
    // Keep a specific verse reading, but group repeated pointers to the same study.
    const studies=new Set();
    return ranked.sort((a,b)=>b.priority-a.priority ||
      (a.priority>0 ? (b.r.end-b.r.verse)-(a.r.end-a.r.verse) : 0))
      .filter(({body,priority})=>{
        if(priority!==2 && priority!==3)return true;
        if(studies.has(body))return false;
        studies.add(body);
        return true;
      }).map(x=>x.r);
  }
  function explain(a,b,first,second,end) {
    const matches=([x,y])=>x===a&&y===b||y===a&&x===b;
    const pair=readings.find(matches);
    if(pair) return {priority:4,body:pair[2],why:pair[3],limit:pair[4]};
    const path=window.DesertBibleContext?.paths.find(matches);

    const passage=a.match(/^(.+) (\d+):(\d+)$/);
    if(passage && window.DesertBibleProphecy) {
      const hits=window.DesertBibleProphecy.lookup({book:passage[1],chapter:+passage[2],verse:+passage[3]});
      for(const {pair,side} of hits) {
        const [book,ch,start,last]=pair[3-side];
        const other=b.match(/^(.+) (\d+):(\d+)$/);
        if(other && other[1]===book && +other[2]===ch && (end||+other[3])>=start && +other[3]<=last)
          return {priority:3,body:pair[3]+" "+pair[4],why:window.DesertBibleProphecy.significance?.[pair[0]]||pair[5],kind:"Christian reading",limit:pair[5]};
      }
    }
    if(passage&&window.DBThreads){
      const ref=window.DBThreads.parse(a);
      const intersects=({target:r})=>
        b.split(":")[0]===r.book+" "+r.chapter && +b.split(":")[1]<=r.end && (end||+b.split(":")[1])>=r.verse;
      const hit=window.DBThreads.lookup(ref).find(intersects);
      if(hit)return {priority:2,kind:hit.title+" · Passage comparison",body:hit.body,why:hit.why,limit:"Read together · "+hit.here.replace("-","–")+" and "+hit.there.replace("-","–")};
      const citation=window.DBThreads.cited(ref).find(intersects);
      if(citation)return {priority:1.5,kind:"Scripture citation · "+citation.title,
        body:"The Berean Standard Bible footnote at "+citation.from+" points to "+citation.to.replace("-","–")+".",
        why:citation.why,limit:citation.note===citation.to.replace("-","–")?null:"BSB source note · "+citation.note};
    }
    if(path)return {priority:1,body:path[2],kind:"Christian reading"};
    const source=context(a),target=context(b,end);
    if(source&&target){
      const left=source.selected.map(s=>s[2]).join(" / ");
      const right=target.selected.map(s=>s[2]).join(" / ");
      if(source.key===target.key&&source.lo===target.lo)
        return {kind:"Within the same passage",body:a+" and "+b+" belong to “"+left+"” ("+source.key+":"+range(source.lo,source.hi)+").",why:source.message};
      return {kind:"Suggested comparison",body:a+" appears in “"+left+"”. "+b+" appears in “"+right+"”.",limit:"The index suggests this pairing. Its specific significance has not been verified."};
    }
    return {kind:"Suggested comparison",body:"OpenBible readers paired "+a+" with "+b+".",limit:"The index gives no specific reason for this pairing."};
  }
  function reason(...args) {
    const result=explain(...args);
    return [result.body,result.why,result.limit].filter(Boolean).join(" ");
  }
  function renderConnection(parent,a,b,first,second,end,index,showSource=true) {
    const result=explain(a,b,first,second,end);
    const section=add(parent,"section",null,"db-connection-note");
    add(section,"strong",result.kind||"How they connect");
    add(section,"p",result.body);
    if(result.why){
      add(section,"strong","Why it matters");
      add(section,"p",result.why);
    }
    if(result.limit) add(section,"small",result.limit);
    if(showSource)showContext(section,a,null,index);
    showContext(section,b,end,index);
  }
  const evidenceNotes=[
    [/1QIsa/, "The Great Isaiah Scroll lets readers compare Isaiah’s wording across more than two thousand years of transmission."],
    [/assault on Lachish/, "The relief shows how the Assyrian court depicted the siege of Lachish. It puts the military threat facing Judah into view."],
    [/BM 90920/, "The cylinder shows how Cyrus presented his rule in Babylon. It gives readers a Persian imperial perspective alongside the biblical account of restoration."],
    [/prefectural office/, "The inscription identifies Pilate’s public office. It helps explain why the Gospels bring Jesus before a Roman official with authority in Judea."],
    [/Codex Sinaiticus project/, "This early Greek Bible lets readers compare the text copied by scribes with the changes made by later correctors."],
    [/Annals 15\.44/, "Tacitus gives a Roman account of Jesus’ execution under Pilate. Readers can compare it with the Gospel accounts from a different historical perspective."],
    [/Antiquities 18/, "Josephus places James in the history of Jerusalem and identifies him through his relationship to Jesus. Scholars dispute the wording of the separate passage about Jesus."]
  ];
  function evidence(scope) {
    return evidenceNotes.find(([pattern])=>pattern.test(scope))?.[1] || "";
  }
  function connectionInEdition(ref,related,ids,index){
    const name=Object.keys(ids).find(book=>ids[book]===related.book);
    const from=label(ref),to=name+" "+related.chapter+":"+related.verse;
    const first=index.byRef.get(from);
    const lines=[];
    for(let i=+related.verse;i<=+(related.endVerse??related.verse)&&i<=200;i++){
      const row=index.byRef.get(name+" "+related.chapter+":"+i);
      if(!row)return null;
      lines.push(row.text);
    }
    return first&&lines.length?[from,to,first.text,lines.join(" "),+(related.endVerse??related.verse),index]:null;
  }
  function references(raw,ids,counts) {
    const seen=new Set(), result=[];
    for(const r of raw) {
      const book=Object.keys(ids).find(name=>ids[name]===r.book);
      const chapter=Number(r.chapter),verse=Number(r.verse),end=Number(r.endVerse??verse);
      if(!book||![chapter,verse,end].every(Number.isInteger)||chapter<1||chapter>counts[book]||verse<1||end<verse||end>200) continue;
      const row={book,chapter,verse,end,score:Number(r.score)||0};
      const id=label(row)+"-"+end;
      if(!seen.has(id)) result.push(row);
      seen.add(id);
    }
    return result.sort((a,b)=>b.score-a.score);
  }

  async function notes(ref,ids,get) {
    const api=window.DBCommentary,code=ids[ref.book];
    const sources=api.sources(code);
    const fetchNote=source=>api.lookup(source,ref,code,get).catch(()=>null);
    if(!sources.length)return null;
    const first=await fetchNote(sources[0]);
    const others=onNote=>Promise.all(sources.slice(1).map(async source=>{
      const result=await fetchNote(source);
      if(result&&onNote)onNote(result);
      return result;
    })).then(rows=>rows.filter(Boolean));
    if(first)return {...first,others};
    const [fallback,...rest]=await others();
    return fallback?{...fallback,others:async onNote=>rest.forEach(onNote)}:null;
  }
  function quote(parent,note,ref) {
    if(!note)return;
    displayNote(parent,note,ref);
    const more=add(parent,"details",null,"db-more-scholars");
    add(more,"summary","Compare scholars on "+label(ref));
    const status=add(more,"p","Loading commentary…");
    more.ontoggle=async()=>{
      if(!more.open)return;
      more.ontoggle=null;
      const list=add(more,"div");
      const directory=add(more,"details");
      add(directory,"summary","More chapter commentaries");
      const authors=[["ellicott","Ellicott"],["pulpit","The Pulpit Commentary"],["poole","Matthew Poole and contributors"],["wesley","John Wesley"],["haydock","Haydock Catholic Bible Commentary"]];
      if(ref.book==="Psalms")authors.push(["spurgeon","Spurgeon · The Treasury of David"]);
      if(window.DBCommentary.sources(window.DBCommentary.books[ref.book]).some(s=>s.scope==="nt"))authors.push(["meyer","Meyer"],["vincent","Vincent’s Word Studies"]);
      for(const [id,name] of authors)link(directory,name+" · "+ref.book+" "+ref.chapter,window.DBCommentary.chapterLink(id,ref.book,ref.chapter));
      link(more,"Compare editions on Bible Hub",window.DBCommentary.compare(ref.book,ref.chapter,ref.verse));
      await note.others(item=>{
        const panel=add(list,"details");
        add(panel,"summary",item.source.name);
        displayNote(panel,item,ref);
      });
      status.remove();
    };
  }
  function displayNote(parent,note,ref) {
    const aside=add(parent,"aside",null,"db-scholar");
    add(aside,"strong",note.source.name+" · "+ref.book+" "+ref.chapter+":"+range(note.start,note.end));
    add(aside,"small",note.source.work);
    const text=add(aside,"p",note.text);
    if(note.text.length>440) {
      const short=note.text.slice(0,420).replace(/\s+\S*$/,"")+"…";
      text.textContent=short;
      const expand=add(aside,"button","Read full note");
      expand.type="button";
      expand.setAttribute("aria-expanded","false");
      expand.onclick=()=>{
        const open=expand.getAttribute("aria-expanded")==="true";
        text.textContent=open?short:note.text;
        expand.textContent=open?"Read full note":"Shorten note";
        expand.setAttribute("aria-expanded",String(!open));
        if(open) aside.scrollIntoView({block:"nearest"});
      };
    }
    link(aside,"Read chapter commentary",note.url);
  }
  async function cross(parent,ref,refs,ids,get) {
    const status=add(parent,"p","Opening connected passages…");
    let index;
    try { index=await window.DesertBibleAnswers.load(bibleChapterCounts); }
    catch { status.textContent="The passage text could not load. Select Cross-references again to retry."; return; }
    if(!parent.isConnected) return;
    const selected=index.byRef.get(label(ref));
    status.textContent="World English Bible · "+refs.length+" linked passages";
    if(selected) add(parent,"blockquote",selected.text);
    showContext(parent,label(ref),null,index);
    const list=add(parent,"div");
    const more=add(parent,"button","Read more passages");
    more.type="button";
    let offset=0;
    const next=()=>{
      const batch=refs.slice(offset,offset+4);
      for(const r of batch) {
        const title=label(r)+(r.end>r.verse?"–"+r.end:"");
        const article=add(list,"article",null,"db-related-text");
        add(article,"h4",title);
        const lines=[];
        for(let n=r.verse;n<=r.end;n++) {
          const row=index.byRef.get(label({...r,verse:n}));
          if(row) lines.push(row.text);
        }
        if(lines.length===r.end-r.verse+1) {
          add(article,"blockquote",lines.join(" "));
          if(selected) {
            renderConnection(article,label(ref),label(r),selected.text,lines.join(" "),r.end,index,false);
          }
        } else add(article,"p","The complete range is unavailable in this edition.");
        const commentary=add(article,"div");
        notes(r,ids,get).then(note=>{
          if(!commentary.isConnected)return;
          if(!note){
            link(commentary,"Compare commentaries on "+label(r),window.DBCommentary.compare(r.book,r.chapter,r.verse));
            return;
          }
          const drawer=commentary.closest("#dbStudyResearch");
          const before=commentary.getBoundingClientRect();
          const above=drawer && before.bottom<drawer.getBoundingClientRect().top;
          quote(commentary,note,r);
          if(above) drawer.scrollTop+=commentary.getBoundingClientRect().height-before.height;
        }).catch(()=>{});
        const open=add(article,"button","Read "+r.book+" "+r.chapter+" in context");
        open.type="button";
        open.onclick=()=>window.DesertBibleNavigator.openScripture({...r,translation:"WEB"},{openResearch:false});
      }
      offset+=batch.length;
      more.hidden=offset>=refs.length;
      more.textContent="More passages · "+offset+" of "+refs.length;
    };
    more.onclick=next;
    next();
    const footer=add(parent,"footer");
    add(footer,"p","Passage comparisons are editorial readings. Section headings are from the Berean Standard Bible. Named notes are historical interpretations of the indicated verse.");
    link(footer,"OpenBible.info cross-references via HelloAO","https://www.openbible.info/labs/cross-references/");
    link(footer,"CC BY 4.0 · ranked and grouped","https://creativecommons.org/licenses/by/4.0/");
    link(footer,"Berean Standard Bible","https://berean.bible/");
    link(footer,"Compare commentaries on "+label(ref),window.DBCommentary.compare(ref.book,ref.chapter,ref.verse));
    link(footer,"World English Bible","https://ebible.org/engwebp/");
  }
  window.DBPassageReader={context,links,reason,explain,renderConnection,evidence,connectionInEdition,references,notes,quote,cross};
})();
