/* Original-art cinemagraphs: image-aligned lighting, dust, river reflections
   and tea steam. No external assets, video decoding, or network service. */
(() => {
  "use strict";
  const TAU = Math.PI * 2;
  const scenes = {
    board: {file:"investigation-room.webp", period:12, origin:[.79,.48]},
    history: {file:"research-journey-hero.webp", period:14, origin:[.62,.54]},
    journal: {file:"study-journal-hero.webp", period:13, origin:[.70,.52]}
  };
  function crop(w,h,iw,ih,px,py,zoom=1,origin=[.5,.5]) {
    const scale=Math.max(w/iw,h/ih);
    const x=(w-iw*scale)*px,y=(h-ih*scale)*py;
    const ox=origin[0]*w,oy=origin[1]*h;
    return {scale:scale*zoom,x:ox+(x-ox)*zoom,y:oy+(y-oy)*zoom};
  }
  function percent(v) {
    return v==="left"||v==="top"?0:v==="right"||v==="bottom"?1:v==="center"?.5:Number.parseFloat(v)/100 || 0;
  }
  const random = n => ((Math.sin(n*127.1+311.7)*43758.5453)%1+1)%1;
  function glow(ctx,x,y,rx,ry,strength, rgb) {
    ctx.save();ctx.translate(x,y);ctx.scale(rx,ry);
    const g=ctx.createRadialGradient(0,0,0,0,0,1);
    g.addColorStop(0,`rgba(${rgb},${strength})`);
    g.addColorStop(.42,`rgba(${rgb},${strength*.5})`);
    g.addColorStop(1,`rgba(${rgb},0)`);
    ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore();
  }
  function motes(ctx,t,kind) {
    // Each mote fades before wrapping: no jumps or flashing.
    for(let i=0;i<(kind==="board"?38:23);i++){
      const a=random(i*7+1),b=random(i*7+2),c=random(i*7+3);
      const phase=(t/(6+b*7)+c)%1;
      const x=(kind==="board"?.65:.40)+a*(kind==="board"?.30:.55)+Math.sin(phase*TAU+b*3)*.021;
      const y=(kind==="board"?.25:.22)+b*.30+(phase-.5)*.19;
      const alpha=Math.sin(Math.PI*phase)**2*(.22+c*.55);
      const r=.00075+c*.00165;
      glow(ctx,x,y,r,r*1.65,alpha,"255,221,156");
    }
  }
  function board(ctx,t) {
    const pulse=.5+.5*Math.sin(TAU*t/5.8);
    ctx.globalCompositeOperation="screen";
    glow(ctx,.76,.35,.20,.33,.09+.19*pulse,"249,155,64");
    glow(ctx,.74,.83,.27,.12,.06+.15*pulse,"255,177,79");
    motes(ctx,t,"board");
    ctx.globalCompositeOperation="source-over";
  }
  function river(ctx,img,t) {
    // Displace the existing water reflections, never the city, banks or camels.
    // Render narrow bands sourced from the original photograph.
    const iw=img.naturalWidth,ih=img.naturalHeight;
    ctx.save();ctx.beginPath();
    [[.04,.585],[.16,.592],[.36,.619],[.50,.625],[.68,.606],[.86,.589],
      [.88,.604],[.70,.643],[.61,.704],[.45,.726],[.26,.710],[.10,.684],[.04,.659]]
      .forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
    ctx.closePath();ctx.clip();
    const start=.58,end=.73,step=2/ih;
    for(let y=start;y<end;y+=step){
      const dx=(Math.sin(y*165+TAU*t/3.7)+.5*Math.sin(y*271-TAU*t/5.2))*.0027;
      const sy=Math.max(0,y*ih);
      ctx.drawImage(img,0,sy,iw,Math.min(3,ih-sy),dx,y,1,step*1.5);
    }
    // Moving gold highlights, kept within the river silhouette.
    ctx.globalCompositeOperation="screen";
    for(let i=0;i<26;i++){
      const x=.08+random(i*11+3)*.79, y=.59+random(i*11+4)*.13;
      const phase=(t/(2.6+random(i*11+5)*3)+random(i*11+6))%1;
      glow(ctx,x+(phase-.5)*.037,y,.008+random(i*11+7)*.023,.0014,Math.sin(phase*Math.PI)**2*.48,"244,180,94");
    }
    ctx.restore();
  }
  function history(ctx,img,t){
    river(ctx,img,t);
    ctx.globalCompositeOperation="screen";
    glow(ctx,.85+Math.sin(t*.27)*.15,.12,.45,.22,.10+.09*Math.sin(t*.55),"255,189,107");
    ctx.globalCompositeOperation="source-over";
  }
  function journal(ctx,t){
    // Steam rises from the original cup, curls and dissipates naturally.
    ctx.globalCompositeOperation="screen";
    glow(ctx,.77+Math.sin(t*.50)*.11,.29,.32,.31,.06+.14*(.5+.5*Math.sin(t*.67)),"255,221,149");
    for(let i=0;i<7;i++){
      const phase=(t/5.4+i/7)%1;
      const y=.184-phase*.177;
      const x=.819+Math.sin(phase*8+i)*.012+phase*.014;
      const strength=Math.sin(Math.PI*phase)**1.4*.24;
      glow(ctx,x,y,.010+phase*.018,.014+phase*.022,strength,"252,242,213");
    }
    motes(ctx,t,"journal");
    ctx.globalCompositeOperation="source-over";
  }
  function mount(scene,hero){
    const kind=hero.classList.contains("db-board-hero")?"board":hero.classList.contains("db-history-hero")?"history":"journal";
    const spec=scenes[kind], img=new Image(), canvas=document.createElement("canvas");
    const ctx=canvas.getContext("2d",{alpha:true});
    if(!ctx)return null;
    canvas.className="db-cinemagraph";
    canvas.setAttribute("aria-hidden","true");
    scene.prepend(canvas);
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
    let playing=false,dead=false,frame=0,last=0,elapsed=0,ready=false,w=0,h=0,dpr=1,px=.5,py=.5;
    function size(){
      if(dead)return;
      const style=getComputedStyle(hero);
      const positions=style.backgroundPosition.split(",");
      const xy=positions[positions.length-1].trim().split(/\s+/);
      px=percent(xy[0]);py=percent(xy[1]||"center");
      const shade=style.backgroundImage.replace(/,\s*url\([^)]*\)\s*$/,"");
      if(shade.includes("gradient"))scene.style.setProperty("--db-cinemagraph-shade",shade);
      w=scene.clientWidth;h=scene.clientHeight;
      dpr=Math.min(window.devicePixelRatio||1,1.5,1500/Math.max(w,h,1));
      canvas.width=Math.max(1,Math.round(w*dpr));
      canvas.height=Math.max(1,Math.round(h*dpr));
      if(ready)draw();
    }
    function draw(){
      if(!w||!h||!ready)return;
      const t=elapsed/1000;
      // A continuous, immediate camera drift; the scene effects are independent.
      const zoom=1.018+.090*(.5+.5*Math.sin(TAU*t/spec.period-.8));
      const c=crop(w,h,img.naturalWidth,img.naturalHeight,px,py,zoom,spec.origin);
      ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
      ctx.translate(c.x,c.y);ctx.scale(c.scale*img.naturalWidth,c.scale*img.naturalHeight);
      ctx.drawImage(img,0,0,1,1);
      if(kind==="board")board(ctx,t);
      else if(kind==="history")history(ctx,img,t);
      else journal(ctx,t);
    }
    function allowed(){return playing&&!dead&&ready&&!reduced.matches&&!document.hidden&&!hero.closest('[data-theme="contrast"]');}
    function schedule(){if(!frame&&allowed())frame=requestAnimationFrame(tick);}
    function tick(now){
      frame=0;if(!allowed()){last=0;return;}
      if(!last||now-last>=32){
        elapsed+=last?Math.min(now-last,100):0;last=now;draw();
      }
      schedule();
    }
    function setPlaying(value){
      playing=value;
      if(!allowed()){if(frame)cancelAnimationFrame(frame);frame=0;last=0;}
      else schedule();
    }
    function preference(){setPlaying(playing);}
    const observer=typeof ResizeObserver==="function"?new ResizeObserver(size):null;
    observer?.observe(scene);
    window.addEventListener("resize",size,{passive:true});
    reduced.addEventListener("change",preference);
    img.onload=()=>{if(dead)return;ready=true;size();scene.classList.add("db-cinemagraph-ready");schedule();};
    img.onerror=()=>{canvas.remove();};
    img.src="./assets/"+spec.file;
    return {setPlaying,destroy(){
      dead=true;setPlaying(false);observer?.disconnect();window.removeEventListener("resize",size);
      reduced.removeEventListener("change",preference);img.onload=img.onerror=null;
    }};
  }
  window.DesertBibleLiveArt={mount,crop};
})();
