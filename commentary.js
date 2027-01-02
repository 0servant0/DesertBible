(() => {
  "use strict";
  const library=[
    ["adam-clarke","Adam Clarke","Commentary and Critical Notes"],
    ["barnes","Albert Barnes","Notes on the New Testament","nt"],
    ["john-gill","John Gill","Exposition of the Old and New Testaments"],
    ["jamieson-fausset-brown","Jamieson, Fausset and Brown","Commentary Critical and Explanatory on the Whole Bible"],
    ["john-calvin","John Calvin","Commentaries on Scripture"],
    ["matthew-henry","Matthew Henry and continuators","Commentary on the Whole Bible"],
    ["keil-delitzsch","Keil and Delitzsch","Biblical Commentary on the Old Testament","ot"],
    ["burkitt","William Burkitt","Expository Notes on the New Testament","nt"],
    ["catena","Thomas Aquinas, compiler","Catena Aurea · Commentary from the Church Fathers","gospels"]
  ].map(([id,name,work,scope])=>({id,name,work,scope}));
  const books={
    "Genesis":"GEN","Exodus":"EXO","Leviticus":"LEV",
    "Numbers":"NUM","Deuteronomy":"DEU","Joshua":"JOS",
    "Judges":"JDG","Ruth":"RUT","1 Samuel":"1SA",
    "2 Samuel":"2SA","1 Kings":"1KI","2 Kings":"2KI",
    "1 Chronicles":"1CH","2 Chronicles":"2CH","Ezra":"EZR",
    "Nehemiah":"NEH","Esther":"EST","Job":"JOB",
    "Psalms":"PSA","Proverbs":"PRO","Ecclesiastes":"ECC",
    "Song of Solomon":"SNG","Isaiah":"ISA","Jeremiah":"JER",
    "Lamentations":"LAM","Ezekiel":"EZK","Daniel":"DAN",
    "Hosea":"HOS","Joel":"JOL","Amos":"AMO","Obadiah":"OBA",
    "Jonah":"JON","Micah":"MIC","Nahum":"NAM",
    "Habakkuk":"HAB","Zephaniah":"ZEP","Haggai":"HAG",
    "Zechariah":"ZEC","Malachi":"MAL","Matthew":"MAT",
    "Mark":"MRK","Luke":"LUK","John":"JHN","Acts":"ACT",
    "Romans":"ROM","1 Corinthians":"1CO","2 Corinthians":"2CO",
    "Galatians":"GAL","Ephesians":"EPH","Philippians":"PHP",
    "Colossians":"COL","1 Thessalonians":"1TH",
    "2 Thessalonians":"2TH","1 Timothy":"1TI","2 Timothy":"2TI",
    "Titus":"TIT","Philemon":"PHM","Hebrews":"HEB",
    "James":"JAS","1 Peter":"1PE","2 Peter":"2PE",
    "1 John":"1JN","2 John":"2JN","3 John":"3JN",
    "Jude":"JUD","Revelation":"REV"
  };
  const codes=Object.values(books);
  function sources(book) {
    const i=codes.indexOf(book);
    if(i<0)return [];
    return library.filter(({scope})=>!scope||(scope==="ot"?i<39:scope==="nt"?i>=39:i>=39&&i<=42));
  }
  const page=(id,book,chapter,verse=1)=>new URL("./commentary.html?"+new URLSearchParams({id,book,chapter,verse}),location.href).href;
  function compare(book,chapter,verse){
    const slug=book==="Song of Solomon"?"songs":book.toLowerCase().replaceAll(" ","_");
    return "https://biblehub.com/commentaries/"+slug+"/"+chapter+(verse?"-"+verse:"")+".htm";
  }
  function chapterLink(id,book,chapter){
    const slug=book==="Song of Solomon"?"songs":book.toLowerCase().replaceAll(" ","_");
    const section=({keil:"kad",vincent:"vws",wesley:"wes",matthew:"mhcw",spurgeon:"tod"})[id]||id;
    if(id==="robertson"){
      const key=slug.replaceAll("_","-");
      return "https://www.biblestudytools.com/commentaries/robertsons-word-pictures/"+key+"/"+key+"-"+chapter+".html";
    }
    return "https://biblehub.com/commentaries/"+section+"/"+slug+"/"+chapter+".htm";
  }
  async function read(source,code,chapter,get){
    const data=await get("https://bible.helloao.org/api/c/"+source.id+"/"+code+"/"+chapter+".simple.json");
    if(data?.commentary?.id!==source.id||data.book?.id!==code||Number(data.chapter?.number)!==+chapter||!Array.isArray(data.chapter.content))return null;
    const entries=data.chapter.content.filter(r=>r.type==="verse"&&Number.isInteger(+r.number)&&+r.number>0&&typeof r.text==="string"&&r.text.trim()).map(r=>{
      const start=+r.number,text=r.text.trim();
      const range=text.match(/^(?:[1-3] )?[A-Za-z ]+ (\d+):(\d+)[–-](\d+)\s*\n/);
      const end=range&&+range[1]===+chapter&&+range[2]===start&&+range[3]>=start?+range[3]:start;
      return {start,end,text};
    });
    return {entries,intro:data.chapter.introduction,edition:data.commentary.name};
  }
  const match=(entries,verse)=>entries.find(e=>e.start===+verse)||entries.find(e=>e.start<+verse&&e.end>=+verse);
  async function lookup(source,ref,code,get){
    const data=await read(source,code,ref.chapter,get);
    if(!data)return null;
    const entry=match(data.entries,ref.verse);
    if(!entry)return null;
    return {...entry,source,url:page(source.id,code,ref.chapter,ref.verse)};
  }
  window.DBCommentary={books,library,sources,page,compare,chapterLink,read,match,lookup};
})();
