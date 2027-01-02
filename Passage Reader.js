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

  // These are reading aids, distinct from the attributed commentary below.
  const themes=[
    [/\b(forgiv\w*|forgave|pardon\w*)\b/,"forgiveness","Look at who grants forgiveness and who receives it. That distinction helps separate a promise of mercy from a call to extend it."],
    [/\b(resurrection|raised from the dead|rise from the dead|rose from the dead)\b/,"resurrection","Notice whose life is restored or promised. That helps distinguish testimony about an event from hope for the future."],
    [/\b(eternal life|everlasting life)\b/,"eternal life","Read the words immediately around the promise to see who receives life and how each writer describes it."],
    [/\b(shepherd\w*|flock|sheep)\b/,"shepherding","The image makes dependence concrete. Look for the person responsible for the flock and what the sheep need."],
    [/\b(covenant|covenants)\b/,"covenant","Identifying the parties to each covenant clarifies who receives a promise or takes on an obligation."],
    [/\b(sacrifice\w*|offering\w*)\b/,"offerings","Compare what is offered and why. The purpose of a gift can change the meaning of an otherwise similar act."],
    [/\b(pray\w*|supplication\w*)\b/,"prayer","The speaker and the request reveal what the people in each passage are seeking from God."],
    [/\b(love|loves|loved|loving)\b/,"love","The person who loves and the action that follows show what each writer means by love."],
    [/\b(trust\w*|faith|believ\w*)\b/,"trust","Follow the object of trust in each verse. It helps explain the choices or hopes each writer describes."],
    [/\b(deliverance|salvation|saved|save|savior)\b/,"deliverance","Identify the danger in each setting. Rescue from an enemy and salvation from sin can use similar vocabulary."],
    [/\b(kingdom|throne|reign\w*)\b/,"rule and authority","Compare who holds authority and how it is exercised to see the kind of rule each passage describes."],
    [/\b(wisdom|wise|understanding)\b/,"wisdom","Look for the decision or action shaped by wisdom. This shows what each writer wants the reader to practice."],
    [/\b(sin|sins|sinner|sinners|transgression\w*)\b/,"sin","Compare the action described with its consequences. This helps identify the particular harm or remedy each writer emphasizes."],
    [/\b(grace|mercy|merciful)\b/,"grace and mercy","Identify who receives help and what changes for them. That brings the effect of mercy into view."],
    [/\b(fear|afraid|terrified)\b/,"fear","What prompts the fear matters. The context can distinguish reverence from a response to danger."]
  ];
  const ignore=new Set("there their shall them these those whom with will when your were from then into have they this that said says what which also every been some behold come came himself before after because would might should over even away could among things other unto until like made more many against through about went very same therefore yourselves himself again only still being another saying answered having under while toward where every these".split(" "));
  const words=text=>text.toLowerCase().match(/[a-z]+/g)||[];
  function excerpt(text,word){
    const tokens=text.trim().split(/\s+/);
    const i=tokens.findIndex(t=>words(t).includes(word));
    return (i>4?"…":"")+tokens.slice(Math.max(0,i-4),i+5).join(" ")+(i+5<tokens.length?"…":"");
  }
  function explain(a,b,first,second) {
    const matches=([x,y])=>x===a&&y===b||y===a&&x===b;
    const pair=readings.find(matches);
    if(pair) return {body:pair[2],why:pair[3],limit:pair[4]};
    const path=window.DesertBibleContext?.paths.find(matches);
    if(path) return {body:path[2],kind:"Christian reading"};
    const passage=a.match(/^(.+) (\d+):(\d+)$/);
    if(passage && window.DesertBibleProphecy) {
      const hits=window.DesertBibleProphecy.lookup({book:passage[1],chapter:+passage[2],verse:+passage[3]});
      for(const {pair,side} of hits) {
        const [book,ch,start,end]=pair[3-side];
        const other=b.match(/^(.+) (\d+):(\d+)$/);
        if(other && other[1]===book && +other[2]===ch && +other[3]>=start && +other[3]<=end)
          return {body:pair[3]+" "+pair[4],why:window.DesertBibleProphecy.significance?.[pair[0]]||pair[5],kind:"Christian reading"};
      }
    }
    const theme=themes.find(([pattern])=>pattern.test(first.toLowerCase())&&pattern.test(second.toLowerCase()));
    if(theme) {
      const [pattern,name,why]=theme;
      const one=first.toLowerCase().match(pattern)[0],two=second.toLowerCase().match(pattern)[0];
      return {body:a+" reads “"+excerpt(first,words(one)[0])+"” and "+b+" reads “"+excerpt(second,words(two)[0])+"”",why,kind:"Shared theme · "+name};
    }
    const left=words(first),right=words(second),set=new Set(right);
    const common=[...new Set(left)].filter(w=>w.length>=4&&!ignore.has(w)&&set.has(w)).sort((x,y)=>y.length-x.length);
    if(common.length){
      const word=common[0];
      return {kind:"Shared wording",body:"The verses share the word “"+word+".” "+a+" reads “"+excerpt(first)+"” and "+b+" reads “"+excerpt(second)+"”",why:"Reading “"+word+"” in each sentence helps you compare how the two writers use it.",limit:"The wording alone does not establish a direct quotation."};
    }
    const chapter=a.split(":")[0];
    if(chapter===b.split(":")[0]) return {kind:"Chapter context",body:a+" and "+b+" belong to the same chapter.",why:"Read the verses between them to trace how the passage develops.",limit:"The index gives no specific reason for this pairing."};
    return {kind:"Suggested comparison",body:"OpenBible readers paired "+a+" with "+b+".",limit:"The index gives no specific reason for this pairing."};
  }
  function reason(...args) {
    const result=explain(...args);
    return [result.body,result.why,result.limit].filter(Boolean).join(" ");
  }
  function renderConnection(parent,a,b,first,second) {
    const result=explain(a,b,first,second);
    const section=add(parent,"section",null,"db-connection-note");
    add(section,"strong",result.kind||"How they connect");
    add(section,"p",result.body);
    if(result.why){
      add(section,"strong","Why it matters");
      add(section,"p",result.why);
    }
    if(result.limit) add(section,"small",result.limit);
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
    return first&&lines.length?[from,to,first.text,lines.join(" ")]:null;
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
    const url="https://bible.helloao.org/api/c/adam-clarke/"+ids[ref.book]+"/"+ref.chapter+".simple.json";
    const data=await get(url);
    if(data.commentary?.id!=="adam-clarke"||data.book?.id!==ids[ref.book]||Number(data.chapter?.number)!==+ref.chapter) return null;
    const text=data.chapter.content.find(item=>item.type==="verse"&&Number(item.number)===+ref.verse)?.text?.trim();
    return text?{url,text}:null;
  }
  function quote(parent,note,ref) {
    if(!note) return;
    const aside=add(parent,"aside",null,"db-scholar");
    add(aside,"strong","Adam Clarke · "+label(ref));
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
    link(aside,"Commentary and Critical Notes on the Bible · Chapter source",note.url);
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
            renderConnection(article,label(ref),label(r),selected.text,lines.join(" "));
          }
        } else add(article,"p","The complete range is unavailable in this edition.");
        const commentary=add(article,"div");
        notes(r,ids,get).then(note=>{
          if(!note || !commentary.isConnected) return;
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
    add(footer,"p","Connections are editorial comparisons or shared wording. Named notes are historical interpretations of the indicated verse.");
    link(footer,"OpenBible.info cross-references via HelloAO","https://www.openbible.info/labs/cross-references/");
    link(footer,"CC BY 4.0 · ranked and grouped","https://creativecommons.org/licenses/by/4.0/");
    link(footer,"World English Bible","https://ebible.org/engwebp/");
  }
  window.DBPassageReader={reason,explain,renderConnection,evidence,connectionInEdition,references,notes,quote,cross};
})();
