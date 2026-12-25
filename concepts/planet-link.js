// All blog pages reuse the same local shortcut. Only the edge and the relative height persist.
(()=>{
  'use strict';
  const orb=document.querySelector('body > a.planet-link');
  if(!orb)return;
  const key='walle.planet.shortcut.v1';
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const viewport=window.visualViewport;
  const clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v));
  const transform=(x,y)=>'translate3d('+x+'px,'+y+'px,0)';
  let edge='right',ratio=matchMedia('(max-width:680px)').matches?.055:.58,drag=null,snap=null,timer,frame=0,ignoreClick=false;
  orb.draggable=false;
  function load(){
    try{
      const saved=JSON.parse(localStorage.getItem(key));
      if(saved&&['left','right'].includes(saved.edge)&&Number.isFinite(saved.ratio)){
        edge=saved.edge;ratio=clamp(saved.ratio,0,1);
      }
    }catch{} // File viewers may disable storage.
  }
  function save(){
    try{localStorage.setItem(key,JSON.stringify({edge,ratio}))}catch{}
  }
  function limits(){
    const css=getComputedStyle(orb);
    const w=viewport?.width||document.documentElement.clientWidth;
    const h=viewport?.height||innerHeight;
    const ox=viewport?.offsetLeft||0,oy=viewport?.offsetTop||0;
    const left=ox+parseFloat(css.scrollMarginLeft),top=oy+parseFloat(css.scrollMarginTop);
    const right=ox+w-orb.offsetWidth-parseFloat(css.scrollMarginRight);
    const bottom=oy+h-orb.offsetHeight-parseFloat(css.scrollMarginBottom);
    return {left,right:Math.max(left,right),top:Math.min(top,bottom),bottom,oy,h};
  }
  function wake(){
    clearTimeout(timer);orb.classList.remove('rest');
    timer=setTimeout(()=>orb.classList.add('rest'),2900);
  }
  function dock(animate=false){
    if(drag)return;
    const from=orb.getBoundingClientRect(),box=limits();
    const y=clamp(box.oy+box.h*ratio-orb.offsetHeight/2,box.top,box.bottom);
    const to=transform(box[edge],y);
    snap?.cancel();
    orb.dataset.edge=edge;
    orb.style.transform=to;
    if(animate&&!motion.matches&&orb.animate){
      snap=orb.animate([{transform:transform(from.left,from.top)},{transform:to}],
         {duration:310,easing:'cubic-bezier(.22,.8,.22,1)'});
    }
  }
  function fit(){
    if(frame)return;
    frame=requestAnimationFrame(()=>{frame=0;dock()});
  }
  function restore(){
    load();dock();wake();
  }
  orb.addEventListener('pointerdown',e=>{
    if(drag||e.button!==0||!e.isPrimary)return;
    ignoreClick=false;
    const box=orb.getBoundingClientRect();
    snap?.cancel();
    orb.style.transform=transform(box.left,box.top);
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,left:box.left,top:box.top,bounds:limits(),moved:false};
    orb.setPointerCapture(e.pointerId);
    wake();
  });
  function move(e){
    if(!drag||drag.id!==e.pointerId)return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(!drag.moved&&Math.hypot(dx,dy)<(e.pointerType==='touch'?7:4))return;
    drag.moved=true;
    const b=drag.bounds;
    drag.px=clamp(drag.left+dx,b.left,b.right);
    drag.py=clamp(drag.top+dy,b.top,b.bottom);
    orb.classList.add('dragging');
    orb.style.transform=transform(drag.px,drag.py);
  }
  function release(e){
    if(!drag||e.pointerId!==drag.id)return;
    if(e.type==='pointerup')move(e);
    const d=drag;drag=null;
    orb.classList.remove('dragging');
    if(d.moved){
      ignoreClick=true;
      const b=d.bounds;
      edge=d.px<(b.left+b.right)/2?'left':'right';
      ratio=(d.py+orb.offsetHeight/2-b.oy)/b.h;
      save();
    }
    dock(true);wake();
  }
  orb.addEventListener('pointermove',move);
  for(const type of ['pointerup','pointercancel','lostpointercapture'])orb.addEventListener(type,release);
  orb.addEventListener('dragstart',e=>e.preventDefault());
  orb.addEventListener('click',e=>{
    if(ignoreClick&&e.detail!==0){e.preventDefault();e.stopImmediatePropagation()}
    ignoreClick=false;
  },true);
  orb.addEventListener('keydown',e=>{
    if(drag||e.metaKey||e.ctrlKey||e.altKey)return;
    const b=limits();
    if(e.key==='ArrowLeft')edge='left';
    else if(e.key==='ArrowRight')edge='right';
    else if(e.key==='ArrowUp'||e.key==='ArrowDown'){
      const py=clamp(b.h*ratio+b.oy-orb.offsetHeight/2+(e.key==='ArrowDown'?36:-36),b.top,b.bottom);
      ratio=(py+orb.offsetHeight/2-b.oy)/b.h;
    }else if(e.key==='Home'){edge='right';ratio=.58}
    else return;
    e.preventDefault();e.stopPropagation();
    save();dock(true);wake();
  });
  // Reposition in the resize event so the first landscape frame is already usable.
  window.addEventListener('resize',()=>dock());
  viewport?.addEventListener('resize',fit);
  viewport?.addEventListener('scroll',fit);
  window.addEventListener('pageshow',restore);
  window.addEventListener('storage',e=>{if(e.key===key&&!drag)restore()});
  restore();
})();
