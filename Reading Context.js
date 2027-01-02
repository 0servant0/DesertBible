(() => {
  "use strict";
  // Book-level reading pairs. These are thematic comparisons unless the note identifies a quotation.
  const paths = [
    ["Genesis 1:1","John 1:1","John opens with the same beginning as Genesis and describes creation through the Word who became flesh (John 1:14)."],
    ["Exodus 12:11","1 Corinthians 5:7","Paul draws on the Passover meal to describe Christ as the Passover sacrifice."],
    ["Leviticus 19:18","James 2:8","James calls love of neighbor the royal law and applies it to favoritism. Jesus names the same command in Mark 12:31."],
    ["Numbers 21:9","John 3:14","Jesus compares the lifting up of the bronze serpent with the lifting up of the Son of Man."],
    ["Deuteronomy 6:5","Mark 12:30","Jesus draws on Israel’s confession of faith to describe wholehearted love for God."],
    ["Joshua 21:44","Hebrews 4:8","Hebrews distinguishes the rest Israel received under Joshua from the rest still offered to God’s people."],
    ["Judges 6:15","Hebrews 11:32","Gideon initially questions his ability to serve. Hebrews remembers him among witnesses of faith before turning to Jesus in 12:2."],
    ["Ruth 4:17","Matthew 1:5","Ruth’s family line leads to David. Matthew includes her by name in the genealogy of Jesus."],
    ["1 Samuel 2:1","Luke 1:46","Hannah and Mary praise God for lifting up the lowly. Listen for the reversal of fortunes in both songs."],
    ["2 Samuel 7:16","Luke 1:32","The promise of David’s enduring house gives meaning to Gabriel’s announcement about Jesus’ throne."],
    ["1 Kings 17:9","Luke 4:26","Jesus recalls Elijah’s visit to a widow outside Israel when speaking to his hometown."],
    ["2 Kings 5:14","Luke 4:27","Jesus points to Naaman the Syrian as an example of healing beyond Israel."],
    ["1 Chronicles 17:11","Acts 13:23","Paul’s speech in Acts presents Jesus as the promised Savior from David’s descendants."],
    ["2 Chronicles 36:22","Ezra 1:1","Ezra opens where Chronicles ends, with Cyrus and the return from exile. Matthew 1:12 also marks exile as a turning point in Jesus’ family line."],
    ["Nehemiah 8:8","Luke 4:16","Compare the public reading of the Law in Jerusalem with Jesus reading Isaiah in Nazareth. Both scenes ask how hearers receive Scripture."],
    ["Esther 4:16","John 15:13","Esther risks her life for her people. Jesus describes laying down one’s life for friends as love’s greatest expression."],
    ["Job 42:10","James 5:11","James invites suffering believers awaiting the Lord to remember Job’s endurance and God’s mercy."],
    ["Psalms 23:1","John 10:11","The psalm pictures the Lord as shepherd. Jesus describes the good shepherd giving his life for the sheep."],
    ["Proverbs 3:11","Hebrews 12:5","Hebrews quotes the father’s counsel in Proverbs while encouraging readers to endure hardship and look to Jesus."],
    ["Ecclesiastes 5:10","Luke 12:15","Compare the teacher’s warning about the hunger for money with Jesus’ parable of the rich fool."],
    ["Song of Solomon 8:6","Ephesians 5:25","The poem celebrates human love. Ephesians uses marriage to speak about Christ’s love for the church. Read the two images alongside one another."],
    ["Isaiah 40:3","Mark 1:3","Mark applies Isaiah’s voice in the wilderness to John preparing the way for Jesus."],
    ["Jeremiah 31:31","Hebrews 8:8","Hebrews quotes Jeremiah’s promise to Israel and Judah in its account of Jesus as mediator of a new covenant."],
    ["Lamentations 3:22","2 Corinthians 1:3","The lament finds mercy amid devastation. Paul describes receiving comfort through Christ and sharing it with others."],
    ["Ezekiel 36:26","Titus 3:5","Compare the promise of a new heart and spirit with the letter’s description of renewal through the Holy Spirit."],
    ["Daniel 7:13","Mark 14:62","Jesus draws on Daniel’s vision of one like a son of man coming with the clouds."],
    ["Hosea 6:6","Matthew 9:13","Jesus quotes Hosea’s call for mercy when asked why he eats with tax collectors and sinners."],
    ["Joel 2:28","Acts 2:17","Peter quotes Joel to explain Pentecost and connects the outpouring of the Spirit to Jesus in Acts 2:33."],
    ["Amos 9:11","Acts 15:16","James draws on the Greek wording of Amos to explain why Gentiles can belong to the community of Jesus."],
    ["Obadiah 1:15","Matthew 7:2","Compare Obadiah’s warning to the nations with Jesus’ warning to his disciples about the measure they use to judge."],
    ["Jonah 1:17","Matthew 12:40","Jesus uses Jonah’s three days in the fish as a sign pointing to his own burial."],
    ["Micah 7:6","Matthew 10:35","Jesus echoes Micah’s description of a divided household when warning about the cost of following him."],
    ["Nahum 1:15","Romans 10:15","Nahum celebrates a messenger bringing peace to Judah. Paul uses similar language from Isaiah 52:7 for messengers of Christ."],
    ["Habakkuk 2:4","Romans 1:17","Paul quotes Habakkuk while describing faith and the righteousness of God in the gospel."],
    ["Zephaniah 3:14","Philippians 4:4","Compare Zion’s joy in God’s presence with Paul’s invitation to rejoice in the Lord who is near."],
    ["Haggai 2:6","Hebrews 12:26","Hebrews quotes Haggai’s shaking of heaven and earth to describe a kingdom that endures."],
    ["Zechariah 13:7","Mark 14:27","Jesus quotes the image of scattered sheep when predicting that his disciples will abandon him."],
    ["Malachi 3:1","Luke 7:27","Jesus applies the image of a messenger preparing the way to John the Baptist."],
    ["Galatians 3:8","Genesis 12:3","Paul reads the promise of blessing for all families through Abraham in light of Christ and the inclusion of Gentiles."],
    ["Colossians 1:16","Revelation 5:13","Colossians describes creation through Christ. Revelation pictures all creation praising God and the Lamb."],
    ["1 Thessalonians 4:16","2 Thessalonians 2:1","Both letters discuss gathering to Christ. One consoles grieving believers and the other addresses alarm about the Lord’s coming."],
    ["1 Timothy 4:12","2 Timothy 2:2","Compare the call to model faith for others with the charge to pass on the teaching about Christ."],
    ["Philemon 1:16","Galatians 3:28","Paul asks Philemon to welcome Onesimus as a brother. Galatians describes unity in Christ across the divisions of slavery and freedom."],
    ["1 Peter 1:3","2 Peter 1:16","The first letter grounds hope in Jesus’ resurrection. The second appeals to the testimony of his majesty on the mountain."],
    ["1 John 4:19","2 John 1:6","Love begins with God’s love for us and takes shape in a life of obedience to Christ."],
    ["3 John 1:8","Matthew 10:40","Compare supporting traveling teachers with Jesus’ teaching about welcoming those he sends."],
    ["Jude 1:21","2 Peter 3:13","Both letters ask how believers should live while awaiting Christ’s mercy and God’s promised future."],
    ["John 19:1","Isaiah 53:5","John describes Jesus being flogged. Christians have read his suffering alongside Isaiah’s wounded servant, a connection also made in 1 Peter 2:24."]
  ];
  function parse(label) {
    const [,book,chapter,verse] = label.match(/^(.+) (\d+):(\d+)$/);
    return {book,chapter:+chapter,verse:+verse};
  }
  function pick(ref) {
    let best, score = 0;
    for (const path of paths) for (const label of path.slice(0,2)) {
      const v = parse(label);
      if (v.book !== ref.book) continue;
      const rank = v.chapter !== +ref.chapter ? 1 : v.verse === +ref.verse ? 3 : 2;
      if (rank > score) { best = path; score = rank; }
    }
    return best;
  }
  const field = (record,key) => record?.description.split("\n").find(s=>s.startsWith(key+": "))?.slice(key.length+2);
  let trail=[];
  const same=(a,b)=>a && a.book===b.book && +a.chapter===+b.chapter && +a.verse===+b.verse;
  function mount(parent,ref,translation) {
    function add(node,tag,text="") {
      const el=document.createElement(tag);
      el.textContent=text;
      node.append(el);
      return el;
    }
    const box=add(parent,"details");
    box.className="db-context";
    const prophecy=window.DesertBibleProphecy.lookup(ref,translation)[0];
    add(box,"summary","Literary Lens" + (prophecy ? " · Prophecy" : " · Context"));
    if (!same(trail.at(-1),ref)) trail=[];
    if (trail.length>1) {
      const previous=trail.at(-2);
      const back=add(box,"button","← Back to "+previous.book+" "+previous.chapter+":"+previous.verse);
      back.type="button";
      back.onclick=()=>{
        trail.pop();
        window.DesertBibleNavigator.openScripture(previous);
      };
      box.open=true;
    }
    function follow(target) {
      if (same(ref,target)) return;
      if (!trail.length) trail.push({...ref,translation});
      trail.push({...target,translation});
      trail=trail.slice(-12);
      window.DesertBibleNavigator.openScripture(trail.at(-1));
    }
    window.DesertBibleProphecy.mount(box,ref,translation,follow);
    if (prophecy) box.querySelector(".db-prophecy").name="db-reading-topic";
    const row = title => {
      const node=add(box,"details");
      node.name="db-reading-topic";
      add(node,"summary",title);
      return node;
    };
    if(translation!=="LXX" && window.DBThreads) {
      const hits=window.DBThreads.lookup(ref);
      for(const hit of window.DBThreads.cited(ref)){
        if(hits.some(h=>h.target.book===hit.target.book&&h.target.chapter===hit.target.chapter&&h.target.verse<=hit.target.verse&&h.target.end>=hit.target.end))continue;
        hits.push({...hit,body:"Berean Standard Bible footnote at "+hit.from+" · "+hit.note});
      }
      const current=ref.book+" "+ref.chapter+":"+ref.verse;
      const map=window.DBPassageReader.context(current);
      if(map) {
        const panel=row("Passage in context · "+map.title);
        if(map.message)add(panel,"p",map.message);
        for(const [lo,hi,title] of map.sections) {
          const line=add(panel,"p");
          add(line,lo===map.lo?"strong":"span",lo+(lo===hi?"":"–"+hi)+" · "+title);
        }
        add(panel,"small","Berean Standard Bible headings · adapted to WEB numbering");
      }
      if(hits.length) {
        const panel=row("Connected passages · "+hits.length);
        for(const hit of hits) {
          const card=add(panel,"article");
          add(card,"h3",hit.title);
          add(card,"small",hit.here.replace("-","–")+" · "+hit.there.replace("-","–"));
          add(card,"p",hit.body);
          add(card,"strong","Why it matters");
          add(card,"p",hit.why);
          const button=add(card,"button","Read "+hit.there.replace("-","–")+" ↗");
          button.type="button";
          button.onclick=()=>follow(hit.target);
        }
      }
    }
    const path=pick(ref);
    if (path && translation!=="LXX") {
      const panel=row("Christ connection");
      add(panel,"small","Christian reading · Book comparison");
      add(panel,"p",path[2]);
      for (const label of path.slice(0,2)) {
        const button=add(panel,"button",label+" ↗");
        button.type="button";
        if (same(ref,parse(label))) {
          button.disabled=true;
          button.textContent=label+" · here";
        } else button.onclick=()=>follow(parse(label));
      }
    }
    const status=add(box,"small","Loading book notes…");
    window.DesertBibleIndex.initialize().then(()=>{
      if (!box.isConnected) return;
      const records=window.DesertBibleDatabase.all();
      const byBook = prefix=>records.find(r=>r.id.startsWith(prefix)&&r.passages[0]===ref.book);
      const history=byBook("HC-BOOK-"), literary=byBook("LA-BOOK-");
      const chapter=translation==="LXX"?null:records.find(r=>r.id.startsWith("HC-STUDY-")&&r.passages[0]===ref.book+" "+ref.chapter);
      if (!history||!literary) throw Error();
      status.remove();
      const context=row("Where this fits");
      add(context,"small","Biblical context · "+ref.book);
      add(context,"p",field(literary,"Major themes"));
      for (const part of (field(literary,"Book structure")||"").split(" | ")) {
        const line=add(context,"div",part);
        const range=part.match(/^(\d+)(?:[–-](\d+))?:/);
        if (translation!=="LXX" && range && +ref.chapter>=+range[1] && +ref.chapter<=+(range[2]||range[1])) {
          line.className="db-here";
          line.textContent="You’re here · "+part;
        }
      }
      const setting=row("Setting & original audience");
      if (chapter) {
        add(setting,"small","Biblical account · "+chapter.passages[0]);
        add(setting,"p",field(chapter,"Historical setting"));
      }
      add(setting,"small","Book background · "+ref.book);
      add(setting,"p",field(history,"Historical background")+" "+history.date);
      add(setting,"small","Audience · Historical interpretation");
      add(setting,"p",field(history,"Audience"));
      const authorship=field(history,"Authorship");
      if (authorship) {
        add(setting,"small",/debat|disput|uncertain/i.test(authorship)?"Scholarly debate":"Authorship");
        add(setting,"p",authorship);
      }
      if (translation==="LXX") return;
      const topics=window.DesertBibleNavigator.checkedVerseTopics(ref,records,bibleChapterCounts);
      const seen=new Set();
      let evidence;
      for(const entries of topics.values()) for(const entry of entries) {
        if(seen.has(entry.scope)) continue;
        seen.add(entry.scope);
        evidence ||= row("Historical evidence");
        add(evidence,"small",(entry.exact?"Passage":"Wider context")+" · "+entry.match);
        const meaning=window.DBPassageReader.evidence(entry.scope);
        if(meaning){
          add(evidence,"p",meaning);
          add(evidence,"small","Source and limits");
        }
        add(evidence,"p",entry.scope);
        for(const source of entry.sources) {
          const a=add(evidence,"a",source.title+" ↗");
          a.href=source.url;
          a.target="_blank";
          a.rel="noopener noreferrer";
        }
      }
    }).catch(()=>{status.textContent="Book notes unavailable. Select the verse again to retry."});
  }
  window.DesertBibleContext={mount,pick,parse,paths};
})();
