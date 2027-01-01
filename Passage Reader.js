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
  const pairs=[
    ["John 3:16","Romans 5:8","John describes God giving his Son out of love for the world. Paul describes how that love becomes visible in Christ’s death for sinners."],
    ["John 3:16","1 John 4:9","Both writers explain God’s love through the sending of his Son so that people can live through him."],
    ["John 3:16","John 3:15","The promise of eternal life through believing carries from one verse into the next. Verse 16 adds the reason for the gift."],
    ["John 3:16","Romans 8:32","Both passages speak of God giving his Son. Paul uses that gift to reassure believers of God’s generosity."],
    ["Genesis 1:1","John 1:1","John echoes the opening of Genesis and places the Word at the beginning, before creation."],
    ["Psalms 23:1","John 10:11","The psalmist trusts the Lord as shepherd. Jesus describes the good shepherd’s care in terms of giving his life for the sheep."],
    ["John 19:1","Matthew 27:26","Both Gospels describe Pilate having Jesus flogged. Matthew places the scene alongside the release of Barabbas."],
    ["John 19:1","Mark 15:15","Both accounts describe Jesus being flogged under Pilate. Mark also explains Pilate’s desire to satisfy the crowd."],
    ["John 19:1","Isaiah 53:5","Christians connect the flogging of Jesus with the servant’s wounds. John does not explicitly quote Isaiah in this verse."],
  ];
  const topics=[
    ["forgiveness",/\b(forgiv\w*|forgave|pardon\w*)\b/],
    ["resurrection",/\b(resurrection|raised from the dead|rise from the dead|rose from the dead)\b/],
    ["love",/\b(love|loves|loved|loving)\b/],
    ["trust",/\b(trust\w*|faith|believ\w*)\b/],
    ["deliverance",/\b(deliver\w*|salvation|saved|save|savior)\b/],
    ["prayer",/\b(pray\w*|supplication\w*)\b/],
    ["shepherding",/\b(shepherd\w*|flock|sheep)\b/]
  ];
  const ignore=new Set("there their shall them these those whom with will when your were from then into have they this that said says what which also every been some behold come came himself before after because would might should over even away could among things other unto until like made more many against through".split(" "));
  function reason(a,b,first,second) {
    const note=pairs.find(([x,y])=>x===a&&y===b||y===a&&x===b);
    if(note) return note[2];
    const x=first.toLowerCase(),y=second.toLowerCase();
    const topic=topics.find(([,pattern])=>pattern.test(x)&&pattern.test(y));
    const words=[...new Set(x.match(/[a-z]{4,}/g)||[])].filter(w=>!ignore.has(w)&&new RegExp("\\b"+w+"\\b").test(y)).sort((a,b)=>b.length-a.length);
    if(topic) return "Both passages use language of "+topic[0]+". Compare who is speaking and who receives the message.";
    if(words.length) return "The passages share the wording "+words.slice(0,3).map(w=>"“"+w+"”").join(", ")+". This word match alone cannot establish a direct quotation.";
    return "OpenBible readers linked these passages. The index gives no specific reason for the link.";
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
            add(article,"strong","How they connect");
            add(article,"p",reason(label(ref),label(r),selected.text,lines.join(" ")));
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
  window.DBPassageReader={reason,references,notes,quote,cross};
})();
