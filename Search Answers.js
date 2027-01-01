// Public-domain World English Bible, Protestant edition, from
// https://ebible.org/Scriptures/engwebp_vpl.zip (trailing spaces removed).
(() => {
  "use strict";
  const codes="GEN EXO LEV NUM DEU JOS JDG RUT 1SA 2SA 1KI 2KI 1CH 2CH EZR NEH EST JOB PSA PRO ECC SOL ISA JER LAM EZE DAN HOS JOE AMO OBA JON MIC NAH HAB ZEP HAG ZEC MAL MAT MAR LUK JOH ACT ROM 1CO 2CO GAL EPH PHI COL 1TH 2TH 1TI 2TI TIT PHM HEB JAM 1PE 2PE 1JO 2JO 3JO JUD REV".split(" ");
  const clean = value => value.toLowerCase().replace(/[’']/g,"").replace(/[^\p{L}\p{N}]+/gu," ").trim();
  const filler = new Set("who what when where how why was is are were do did does the a an about in at to of and for can you me please show find tell say says bible biblical scripture scriptures according".split(" "));
  function terms(query) {
    return [...new Set(clean(query).split(" ").filter(w=>w.length>1&&!filler.has(w)))];
  }
  function build(text,counts) {
    const books=Object.keys(counts);
    const rows=[], byRef=new Map();
    for (const line of text.split(/\r?\n/)) {
      const m=line.match(/^(\w+) (\d+):(\d+) (.+)$/);
      if (!m) continue;
      const book=books[codes.indexOf(m[1])], chapter=+m[2], verse=+m[3];
      if (!book || counts[book]<chapter) throw Error("Unknown passage");
      const label=book+" "+chapter+":"+verse;
      const row={book,chapter,verse,label,text:m[4],words:" "+clean(m[4])+" "};
      rows.push(row);
      byRef.set(label,row);
    }
    if (byRef.size!==31098) throw Error("Incomplete Scripture index");
    return {rows,byRef};
  }
  let loading;
  function load(counts) {
    return loading ||= fetch("./assets/engwebp_vpl.txt?v=1").then(r=>{
      if (!r.ok) throw Error("Scripture unavailable");
      return r.text();
    }).then(text=>build(text,counts)).catch(error=>{loading=null;throw error;});
  }

  // Match complete questions. A shared keyword alone cannot establish an answer.
  const answers=[
    [/^(?:what does john 3 16 mean|explain john 3 16|meaning of john 3 16)$/, "John 3:16 describes God’s love as a gift of his Son and promises eternal life to those who believe in him. The next verse explains the purpose of that gift as saving the world.",["John 3:16","John 3:17"]],
    [/^(?:what does philippians 4 13 mean|explain philippians 4 13|meaning of philippians 4 13)$/, "Paul is describing the strength to remain content through both hunger and plenty. Read the preceding verses before applying this to personal goals.",["Philippians 4:11","Philippians 4:12","Philippians 4:13"]],
    [/^(?:what does jeremiah 29 11 mean|explain jeremiah 29 11|meaning of jeremiah 29 11)$/, "Jeremiah addresses Judean exiles in Babylon. The promise of a hopeful future comes alongside a long wait for restoration.",["Jeremiah 29:4","Jeremiah 29:10","Jeremiah 29:11"]],
    [/^(?:what does romans 8 28 mean|explain romans 8 28|meaning of romans 8 28)$/, "Paul speaks of God working for the good of those who love him. The following verse connects that purpose with becoming like Christ.",["Romans 8:28","Romans 8:29"]],
    [/^(?:who (?:is|was) )?(?:pontius )?pilate$|^(?:what (?:is|was) the )?(?:pontius )?pilate (?:stone|inscription)$/, "Pontius Pilate was the Roman prefect of Judea. An inscription from Caesarea preserves his name and office.",["John 18:28","John 19:1"],"ARC-031"],
    [/^(?:did (?:jesus|jesus christ) (?:really )?exist|was jesus (?:real|a real person)|historical evidence for jesus)$/, "Yes. Historians generally accept that Jesus existed. Tacitus reports his execution under Pilate. This later Roman account cannot establish claims about miracles or resurrection.",["Mark 15:15"],"AD-064"],
    [/^(?:what did tacitus (?:say|write) about jesus|tacitus on jesus)$/, "Tacitus reports that Christus was executed under Pontius Pilate during Tiberius’s reign.",[],"AD-064"],
    [/^(?:did josephus mention jesus|what did josephus (?:say|write) about jesus)$/, "Yes. The surviving text of Josephus mentions Jesus. Scholars dispute how much of the longer passage preserves Josephus’s wording.",[],"AD-062"],
    [/^(?:what (?:is|was) the )?cyrus cylinder$/, "The Cyrus Cylinder is a Babylonian account of Cyrus’s conquest in 539 BCE. It does not mention Jerusalem or quote the decree in Ezra.",["Ezra 1:1"],"ARC-022"],
    [/^(?:what (?:is|was) the )?great isaiah scroll$/, "The Great Isaiah Scroll is a Hebrew manuscript of Isaiah that predates Christianity and contains all 66 chapters.",["Isaiah 1:1"],"AD-005"],
    [/^(?:what are the )?dead sea scrolls$/, "The Dead Sea Scrolls are ancient Jewish manuscripts, including biblical texts and other writings. One example is the Great Isaiah Scroll.",[],"AD-005","https://www.deadseascrolls.org.il/learn-about-the-scrolls/introduction"],
    [/^(?:what is )?codex sinaiticus$/, "Codex Sinaiticus is a fourth-century Greek Bible manuscript.",[],"MS-034"],
    [/^where was jesus (?:christ )?born$/, "Matthew and Luke both place Jesus’ birth in Bethlehem in Judea.",["Matthew 2:1","Luke 2:4","Luke 2:7"]],
    [/^where was jesus crucified$/, "John identifies the place as Golgotha, the Place of a Skull, near the city.",["John 19:17","John 19:20"]],
    [/^who (?:was|is) jesus(?: christ)?$/, "The Gospels describe Jesus of Nazareth as a Jewish teacher. John presents him as the Messiah and Son of God.",["John 1:45","John 3:2","John 4:9","John 20:31"]],
    [/^who (?:was|is) moses$/, "Exodus describes Moses as the man God sent to Pharaoh to lead the Israelites out of Egypt.",["Exodus 3:10","Exodus 3:11"]],
    [/^who (?:was|is) abraham$/, "Genesis introduces Abraham as Abram. God calls him to leave his homeland and later promises that he will become the father of many nations.",["Genesis 12:1","Genesis 17:5"]],
    [/^who (?:was|is) (?:king )?david$/, "David was Jesse’s son, a shepherd whom the elders of Israel anointed as king.",["1 Samuel 16:11","1 Samuel 16:13","2 Samuel 5:3"]],
    [/^who (?:was|is) (?:the apostle )?paul$/, "Acts identifies Paul as Saul, a Jew from Tarsus. Paul describes his calling as an apostle to the Gentiles.",["Acts 13:9","Acts 22:3","Romans 11:13"]],
    [/^(?:what is )?faith(?: in the bible)?$/, "Hebrews describes faith as assurance of what we hope for and conviction about what we cannot see. The chapter illustrates this trust through people’s actions.",["Hebrews 11:1","Hebrews 11:8"]],
    [/^(?:what is )?grace(?: in the bible)?$/, "In Ephesians, grace is God’s freely given favor. Salvation is presented as a gift received through faith, with good works following from it.",["Ephesians 2:8","Ephesians 2:9","Ephesians 2:10"]],
    [/^(?:what does the bible say about |what is )?love(?: in the bible)?$/, "Paul describes love as patient and kind. Jesus teaches his disciples to love one another as he loved them.",["1 Corinthians 13:4","John 13:34"]],
    [/^(?:what does the bible say about |what is )?forgiveness$/, "Ephesians calls believers to forgive each other as God forgave them in Christ.",["Ephesians 4:32"]],
    [/^(?:what does the bible say about |what did jesus say about )(?:anxiety|worry)$/, "Jesus tells his listeners to take one day at a time. Paul encourages believers to bring their concerns to God in prayer.",["Matthew 6:34","Philippians 4:6","Philippians 4:7"]],
    [/^(?:where (?:are|is) (?:the )?)?(?:the )?(?:ten|10) commandments(?: in the bible)?$/, "The Ten Commandments appear in Exodus 20:1–17 and Deuteronomy 5:6–21.",["Exodus 20:1","Deuteronomy 5:6"]],
    [/^(?:where is (?:the )?)?(?:the )?lords prayer(?: in the bible)?$/, "Matthew 6:9–13 and Luke 11:2–4 preserve two forms of the prayer Jesus taught his disciples.",["Matthew 6:9","Luke 11:2"]]
  ];
  function answer(query,counts,records) {
    const q=clean(query).replace(/^(who wrote |what is |how many chapters are in )the book of /,"$1");
    const hit=answers.find(([pattern])=>pattern.test(q));
    if(hit) return {text:hit[1],refs:hit[2],id:hit[3],url:hit[4],kind:hit[3]?"Historical summary":"Biblical account"};
    if (/^how many books (?:are there |are )?in the bible$/.test(q))
      return {kind:"Edition facts",text:"DesertBible’s Protestant edition has "+Object.keys(counts).length+" books. Catholic and Orthodox canons include additional books."};
    for(const [book,n] of Object.entries(counts)) {
      const name=clean(book);
      if (["how many chapters in ","how many chapters are in ","how many chapters are there in "].some(prefix=>q===prefix+name))
        return {kind:"Edition facts",text:book+" has "+n+(n===1?" chapter.":" chapters."),refs:[book+" 1:1"]};
      const field = q==="who wrote "+name ? "Authorship" :
        q==="who was "+name+" written to" ? "Audience" :
        q===name || q==="what is "+name+" about" ? "Major themes" : null;
      if(!field) continue;
      const prefix=field==="Major themes"?"LA-BOOK-":"HC-BOOK-";
      const record=records.find(r=>r.id.startsWith(prefix)&&r.passages[0]===book);
      const line=record?.description.split("\n").find(s=>s.startsWith(field+": "));
      if(line) return {kind:book+" · "+field,text:line.slice(field.length+2),record};
    }
  }
  function referenceText(query) {
    const text=query.trim().replace(/[?.!]+$/,"");
    const question=text.match(/^(?:what does (.+?) (?:mean|say)|(?:explain|meaning of|read|show me) (.+))$/i);
    return question ? question[1]||question[2] : text;
  }
  function passages(index,query,range) {
    if(range) {
      const {book,chapter,verse,endChapter,endVerse}=range;
      if ((verse&&!index.byRef.has(book+" "+chapter+":"+verse)) ||
        (Number.isFinite(endVerse)&&!index.byRef.has(book+" "+endChapter+":"+endVerse))) return [];
      return index.rows.filter(v=>v.book===book&&v.chapter>=chapter&&v.chapter<=endChapter&&
        (v.chapter!==chapter||v.verse>=(verse||1))&&(v.chapter!==endChapter||v.verse<=endVerse));
    }
    const words=terms(query);
    if (!words.length) return [];
    const phrase=" "+clean(query)+" ";
    const matches=index.rows.filter(v=>words.every(w=>v.words.includes(" "+w+" ")));
    const exact=matches.filter(v=>v.words.includes(phrase));
    return exact.length ? exact : matches;
  }
  window.DesertBibleAnswers={load,answer,passages,build,answers,referenceText,clean};
})();
