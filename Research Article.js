(() => {
  "use strict";
  const clean=value=>{
    const text=String(value||"").trim();
    return /^(?:undated|unknown|none|n\/a|unavailable|not (?:available|provided|specified|applicable|recorded|listed|supplied))\.?$/i.test(text)?"":text;
  };
  function compose(item) {
    const chronology=window.DesertBibleChronology;
    const parts=chronology.sections(item.description||item.text)
      .map(p=>({...p,text:clean(p.text)})).filter(p=>p.text);
    const timing=chronology.classify(item);
    let lead=clean(item.significance);
    let label="Why it matters";
    const id=item.id;
    // A period name is a sorting label, not an explanation of the event.
    if(/^HT-|^HC-BOOK-/.test(id)) lead="";
    if(id.startsWith("SC-GUIDE-")) {
      const topics=parts.flatMap(p=>p.text.split("\n")).map(t=>t.replace(/^•\s*/,"")).filter(Boolean);
      if(topics.length){
        lead=topics.join(" · ");
        label="What to study";
        parts.length=0;
      }
    } else if (id.startsWith("LA-BOOK-") && lead) {
      label="Central themes";
    } else if(id.startsWith("OL-VOCAB-")) label="Meaning in context";
    else if(id.startsWith("TH-THINKER-")) label="Key ideas";
    if(!lead && parts.length) {
      const first=parts.find(p=>/^(historical background|doctrinal emphasis|summary|definition|meaning)$/i.test(p.heading))||parts[0];
      lead=first.text;
      label=first.heading || (lead.endsWith("?")?"The central question":"In brief");
    }
    const key=text=>text.toLowerCase().replace(/\s+/g," ").trim();
    const seen=new Set([lead,item.title].map(key));
    function distinct(text) {
      const value=clean(text);
      if(!value || seen.has(key(value))) return "";
      seen.add(key(value));
      return value;
    }
    const sections=parts.filter(p=>distinct(p.text));
    const date=distinct(timing.date),origin=distinct(item.provenance);
    const scope=item.sourceReview?.status==="scope-checked"?distinct(item.sourceReview.scope):"";
    const limits=String(item.limitations||"").split(/\n\s*\n/).map(distinct).filter(Boolean);
    const sources=[];
    for(const source of item.citations||[]){
      if(!clean(source.title)) continue;
      try {
        const url=new URL(source.url);
        if(url.protocol==="https:"&&!sources.some(s=>s.url===url.href)) sources.push({...source,url:url.href});
      } catch {}
    }
    const passages=[...new Set((item.passages||[]).flatMap(p=>p.split(";")).map(clean).filter(Boolean))];
    return {lead,label,sections,date,origin,scope,limits,sources,passages,check:timing.check};
  }
  window.DesertBibleArticle={compose};
})();
