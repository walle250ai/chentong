(()=>{
const expand=()=>{const d=document.getElementById(location.hash.slice(1));if(d&&d.tagName==='DETAILS'){d.open=true;d.scrollIntoView({block:'start'})}};
addEventListener('hashchange',expand);expand();
const avatar=document.querySelector('.avatar');
if(avatar&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const left=avatar.querySelector('#leftIris'),right=avatar.querySelector('#rightIris');
 addEventListener('pointermove',e=>{
  const a=avatar.getBoundingClientRect(),x=e.clientX-a.left-a.width/2,y=e.clientY-a.top-a.height*.57,r=Math.hypot(x,y)+106;
  left.setAttribute('transform','translate('+(65.9+5*x/r)+' '+(105.1+2.9*y/r)+')');
  right.setAttribute('transform','translate('+(117.9+5*x/r)+' '+(104.25+2.9*y/r)+')')
 },{passive:true})
}
})();
