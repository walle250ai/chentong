// Procedural public illustrations, using no field images or captured geometry.
(function(){
'use strict';
const T=window.THREE,pi=Math.PI;
const modes=['navigation','band','football','mocap','dual','academic'];
const tones=[0x53dcff,0xffb678,0x68efbe,0xc1a1ff,0xff8459,0x7ebeff];
const canvas=document.querySelector('#stage');
if(!canvas||!T)return;
let gl;
try{gl=new T.WebGLRenderer({canvas,antialias:true,alpha:false,preserveDrawingBuffer:location.protocol==='file:'})}catch{return}
gl.outputColorSpace=T.SRGBColorSpace;
const scene=new T.Scene(),camera=new T.PerspectiveCamera(31,16/9,.05,80);
const V=(x,y,z)=>new T.Vector3(x,y,z);
function group(parent,x=0,y=0,z=0){const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g}
let root,accent,main,update=()=>{},width=0,height=0,aim=1,az=.8,dist=6,tilt=.32;
const mid=0x394458,black=0x141c2a,white=0xd9e6ec,metal=0x8497a8,dark=0x080e1b;
const mats=new Map(),geos=new Map();
function material(c){
 if(typeof c!=='number')return c;
 if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,metalness:.22,roughness:.35}));
 return mats.get(c)
}
function geo(k,make){if(!geos.has(k))geos.set(k,make());return geos.get(k)}
function glow(c,opacity=1){return new T.MeshBasicMaterial({color:c,opacity,transparent:opacity<1,depthWrite:opacity===1,side:T.DoubleSide})}
function mesh(g,shape,c,x,y,z){const m=new T.Mesh(shape,material(c));m.position.set(x,y,z);g.add(m);return m}
function box(g,c,x,y,z,a,b,d,r=0){
 r=Math.min(a*.4,b*.4,d*.4,r);
 if(!r){const m=mesh(g,geo('box',()=>new T.BoxGeometry()),c,x,y,z);m.scale.set(a,b,d);return m}
 const shape=geo([a,b,d,r].join(','),()=>{
  const s=new T.Shape(),u=a/2-r,v=b/2-r;s.moveTo(-u,-v);s.lineTo(u,-v);s.lineTo(u,v);s.lineTo(-u,v);s.closePath();
  return new T.ExtrudeGeometry(s,{depth:d-2*r,bevelEnabled:true,bevelSize:r,bevelThickness:r,bevelSegments:4,steps:1}).center();
 });
 return mesh(g,shape,c,x,y,z)
}
function sphere(g,c,x,y,z,r,b=r,d=r){const m=mesh(g,geo('s',()=>new T.SphereGeometry(1,32,20)),c,x,y,z);m.scale.set(r,b,d);return m}
function cyl(g,c,x,y,z,r,h,axis='',r2=r){
 const m=mesh(g,geo('c'+r2/r,()=>new T.CylinderGeometry(1,r2/r,1,40)),c,x,y,z);
 m.scale.set(r,h,r);if(axis==='z')m.rotation.x=pi/2;if(axis==='x')m.rotation.z=pi/2;return m
}
function pipe(g,c,p,q,r,r2=r){const a=V(...p),b=V(...q),mid=a.clone().lerp(b,.5),m=cyl(g,c,...mid,r,a.distanceTo(b),'',r2);
 m.quaternion.setFromUnitVectors(V(0,1,0),a.sub(b).normalize());return m}
function line(g,c,points,opacity=1){
 const m=new T.Line(new T.BufferGeometry().setFromPoints(points.map(a=>V(...a))),new T.LineBasicMaterial({color:c,transparent:true,opacity}));
 g.add(m);return m
}
function ring(g,c,x,y,z,r,th=.008,alpha=.65){
 const m=mesh(g,new T.TorusGeometry(r,th,6,80),glow(c,alpha),x,y,z);m.rotation.x=-pi/2;return m
}
function shadow(g,x,z,w,d,y=.012){
 const f=document.createElement('canvas');f.width=f.height=128;const ctx=f.getContext('2d'),gr=ctx.createRadialGradient(64,64,4,64,64,64);
 gr.addColorStop(0,'#000f');gr.addColorStop(.55,'#000a');gr.addColorStop(1,'#0000');ctx.fillStyle=gr;ctx.fillRect(0,0,128,128);
 let m=mesh(g,new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:new T.CanvasTexture(f),transparent:true,depthWrite:false}),x,y,z);
 m.rotation.x=-pi/2;
}
function joint(g,x,y,z,r,axis='z',tone=white){
 cyl(g,black,x,y,z,r*1.08,r*1.76,axis);cyl(g,tone,x,y,z,r,r*1.94,axis);
 cyl(g,mid,x,y,z,r*.71,r*2.01,axis);cyl(g,main,x,y,z,r*.45,r*2.04,axis);cyl(g,black,x,y,z,r*.32,r*2.08,axis);
}
function arm(g,x,y,z,dir,scale){
 const a=group(g,x,y,z);a.scale.set(dir*scale,scale,scale);
 cyl(a,black,0,.06,0,.32,.12);cyl(a,white,0,.21,0,.26,.19,'',.3);cyl(a,main,0,.305,0,.262,.03);cyl(a,mid,0,.37,0,.25,.1);
 const pts=[[0,.5,0],[-.48,1.65,0],[.68,1.97,0],[1.02,1.5,0],[1.02,1.23,0]];
 for(let i=0;i<4;i++){
   const p=pts[i],q=pts[i+1],r=[.18,.16,.125,.105][i];
   pipe(a,black,p,q,r*.93);pipe(a,white,V(...p).lerp(V(...q),.18).toArray(),V(...p).lerp(V(...q),.8).toArray(),r*1.12,r*.99);
   joint(a,...p,r*1.21);
   if(i<2)pipe(a,mid,[p[0],p[1]+.045,-.2],[q[0],q[1]+.045,-.2],.034);
 }
 const end=group(a,1.02,1.22,0);
 cyl(end,metal,0,0,0,.14,.14);cyl(end,black,0,-.089,0,.14,.07);cyl(end,main,0,-.122,0,.13,.018);
 box(end,mid,0,-.19,0,.23,.13,.42,.03);
 for(const e of [-1,1]){box(end,white,0,-.32,e*.18,.105,.24,.07,.016);box(end,black,0,-.405,e*.142,.115,.1,.04)}
}
function tracked(){
 aim=.8;dist=6.42;az=.68;tilt=.35;
 const a=group(root,-.67,0,.1);shadow(a,0,0,4.4,2.4);
 box(a,mid,0,.5,0,2.03,.39,1.05,.06);box(a,white,.01,.74,0,2.13,.17,1.36,.045);
 for(const s of [-1,1]){
   const z=.59*s;box(a,dark,0,.35,z,2.27,.59,.36,.135);
   for(let i=0;i<=5;i++){
     const x=-.91+i*.364;
     cyl(a,mid,x,.325,z,.176,.411,'z');cyl(a,metal,x,.325,z,.13,.421,'z');cyl(a,black,x,.325,z,.09,.44,'z');cyl(a,white,x,.325,z,.043,.46,'z');
   }
   for(let i=-9;i<=9;i++)for(const y of [.063,.637])box(a,mid,i*.113,y,z,.077,.062,.4,.009);
   for(const e of [-1,1])for(let i=-5;i<=5;i++){
    const t=i*pi/11;box(a,mid,e*(.945+.21*Math.cos(t)),.35+.282*Math.sin(t),z,.068,.084,.39).rotation.z=e*t;
   }
   box(a,black,0,.757,.685*s,1.8,.07,.022);box(a,main,.48,.757,.704*s,.7,.026,.015);box(a,main,1.077,.733,.417*s,.02,.08,.25);
 }
 arm(a,-.46,.83,0,1,.65);
 cyl(a,black,.75,.956,-.13,.135,.27);cyl(a,metal,.75,1.12,-.13,.19,.13);cyl(a,dark,.75,1.22,-.13,.18,.1);
 cyl(a,main,.75,1.235,-.13,.184,.023);cyl(a,white,.75,1.303,-.13,.19,.074);
 box(a,black,.975,.94,.18,.12,.19,.46,.032);
 for(const z of [.045,.295]){cyl(a,metal,1.047,.94,z,.067,.024,'x');cyl(a,main,1.064,.94,z,.043,.02,'x')}
 const target=group(root,1.92,0,.14);shadow(target,0,0,1.4,1.1);
 cyl(target,white,0,.414,0,.328,.8,'',.27);for(const y of [.04,.72,.782,.845])cyl(target,white,0,y,0,y<.5?.28:.342,.037);
 cyl(target,metal,0,.864,0,.292,.01);cyl(target,black,0,.865,0,.26,.012);
 for(const radius of [.473,.57])ring(target,0xffad5a,0,.021,0,radius);
 const fan=group(a,.75,1.236,-.13);
 for(let j=0;j<26;j++){const t=(j/25-.5)*2.35;line(fan,accent,[[0,0,0],[2.8*Math.cos(t),-.83*Math.cos(t),2.8*Math.sin(t)]],.22)}
 for(let i=-12;i<7;i++)box(root,main,i*.33,.016,.1+.06*i*i,.16,.009,.035).rotation.y=-Math.atan(.36*i);
 const arr=[];for(let i=0;i<4600;i++){const f=i*2.399;const x=5*Math.sin(f),y=.15+1.95*((i*977%1583)/1583);arr.push(x,y,-2.4+Math.cos(x*2)*.1, -3.6,y,x)}
 cloud(root,arr,accent,.018,.68);
 update=t=>{fan.rotation.y=.19*Math.sin(t*4)}
}
function cloud(g,pos,c,size,o=1){const geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(pos,3));const p=new T.Points(geom,new T.PointsMaterial({color:c,size,transparent:true,opacity:o,depthWrite:false}));g.add(p);return p}
function piano(){
 aim=1.07;dist=4.96;az=.44;tilt=.39;
 const a=group(root);a.rotation.y=-.18;shadow(a,0,.1,7,3);
 box(a,black,0,.205,0,6,.36,1.98,.084);box(a,mid,0,.397,-.804,5.92,.32,.36,.04);
 for(let i=-10;i<=10;i++){
  const x=i*.275;box(a,i===0?main:white,x,.414,.1,.266,.197,1.5,.017);
  if(![2,6].includes((i+14)%7))box(a,black,x+.138,.565,-.183,.137,.17,.889,.016);
 }
 for(let i=0;i<6;i++)box(a,main,-2.65+i*.12,.564,-.755,.064,.012,.055);
 const hand=group(a,.06,0,-.10),wrist=[.12,1.73,-1.12];
 pipe(hand,white,[.08,2.18,-2.16],wrist,.31,.243);joint(hand,...wrist,.24,'x');
 box(hand,white,.1,1.47,-.61,1.06,.37,.93,.124).rotation.x=.37;
 box(hand,mid,.1,1.665,-.627,.76,.042,.54,.02).rotation.x=.37;
 for(let i=0;i<4;i++)box(hand,main,-.093+i*.127,1.699,-.63,.066,.014,.215).rotation.x=.37;
 for(let i=0;i<4;i++){
  const x=-.266+i*.257,y=[1.3,1.33,1.27,1.23][i],tip=[.674,.602,.688,.79][i],o=[.76,.81,.712,.574][i];
  const p=[[x,y,-.235],[x+.008,y-.059,o*.35],[x+.045,y-.34,o*.789],[x+.045,tip,o]];
  for(let k=0;k<3;k++){const u=V(...p[k]),v=V(...p[k+1]);joint(hand,...p[k],.093-k*.009,'x');pipe(hand,black,p[k],p[k+1],.067);
    pipe(hand,white,u.clone().lerp(v,.24).toArray(),u.clone().lerp(v,.86).toArray(),.101-.006*k,.091-.005*k)}
  sphere(hand,black,...p[3],.076,.091,.073)
 }
 pipe(hand,white,[-.35,1.392,-.73],[-.674,1.207,-.398],.138,.122);
 joint(hand,-.674,1.207,-.398,.136,'z');pipe(hand,white,[-.674,1.207,-.398],[-.76,.924,-.108],.124,.092);
 joint(hand,-.76,.924,-.108,.092,'x');pipe(hand,white,[-.76,.924,-.108],[-.64,.815,.128],.092,.075);sphere(hand,black,-.64,.815,.128,.076);
 const pulse=ring(a,accent,0,.529,.74,.23,.012,.85);
 update=t=>{pulse.scale.setScalar(.85+.32*Math.sin(t*3.2));pulse.material.opacity=.64+.32*Math.cos(t*3.2)}
}
function human(parent,x,ghost=false,kicking=false){
 const g=group(parent,x,0,0),p=ghost?glow(accent,.37):white;
 const jointAt=(v,r)=>{if(ghost)sphere(g,main,...v,r*.59);else joint(g,...v,r,'x')};
 const limb=(u,v,r)=>{
   if(ghost){pipe(g,p,u,v,.026);return}
   pipe(g,black,u,v,r*.6);const a=V(...u),b=V(...v);
   pipe(g,white,a.clone().lerp(b,.19).toArray(),a.clone().lerp(b,.835).toArray(),r,r*.74)
 };
 if(ghost){
   for(const v of [[0,2.14,0],[0,1.914,0],[0,1.48,0],[0,1.164,0]])jointAt(v,.104);
   pipe(g,p,[0,2.14,0],[0,1.164,0],.026);
   sphere(g,new T.MeshBasicMaterial({color:accent,wireframe:true,transparent:true,opacity:.21}),0,2.088,.02,.16,.191,.14);
 }else{
  box(g,mid,0,1.185,0,.446,.242,.324,.075);
  for(let i=0;i<3;i++)cyl(g,black,0,1.32+i*.071,0,.17,.065);
  box(g,white,0,1.671,0,.542,.396,.358,.118);
  box(g,black,0,1.684,.161,.34,.171,.097,.04);box(g,main,0,1.686,.215,.208,.03,.012);
  cyl(g,mid,0,1.901,0,.093,.17);
  box(g,white,0,2.119,.047,.335,.394,.337,.127);
  box(g,black,0,2.122,.157,.342,.23,.216,.089);
  box(g,main,0,2.154,.27,.18,.021,.012);
  cyl(g,black,0,2.11,.016,.091,.388,'x');cyl(g,main,0,2.11,.016,.058,.394,'x');
 }
 for(const s of [-1,1]){
   const hip=[.14*s,1.124,0],knee=s<0?[-.198,.646,.106]:kicking?[.201,.867,.402]:[.211,.805,.366],
    ankle=s<0?[-.229,.146,-.064]:kicking?[.24,.467,.713]:[.24,.39,.213];
   if(ghost)limb([0,1.164,0],hip);
   jointAt(hip,.103);limb(hip,knee,.14);jointAt(knee,.105);limb(knee,ankle,.111);jointAt(ankle,.077);
   if(ghost)limb(ankle,[ankle[0],ankle[1]-.07,ankle[2]+.197]);
   else{
     const foot=group(g,...ankle);foot.rotation.x=s>0&&kicking?.29:0;
     box(foot,black,0,-.095,.071,.194,.09,.36,.036);box(foot,white,0,-.054,.088,.182,.061,.289,.024)
   }
   const shoulder=[s*.34,1.743,0],elbow=[s*.546,1.508,s>0?-.235:.121],wr=[s*.718,s>0?1.26:1.667,s>0?-.145:.351];
   if(ghost)limb([0,1.828,0],shoulder);
   jointAt(shoulder,.121);limb(shoulder,elbow,.109);jointAt(elbow,.084);limb(elbow,wr,.094);jointAt(wr,.062);sphere(g,ghost?main:mid,wr[0]+s*.045,wr[1]-.037,wr[2]+.033,.068,.105,.067)
 }
 if(!ghost)shadow(g,-.084,.024,1.484,.989);
 return g
}
function soccer(){
 aim=1.07;dist=5.96;az=.83;tilt=.21;
 const g=human(root,-.382,false,true);g.rotation.y=-.165;
 const ball=group(root,-.08,.263,1.136);sphere(ball,white,0,0,0,.248);
 const verts=new T.IcosahedronGeometry(1,0).getAttribute('position'),seen=new Set();
 for(let i=0;i<verts.count;i++){
  const p=V(verts.getX(i),verts.getY(i),verts.getZ(i)),k=p.toArray().join();
  if(seen.has(k))continue;seen.add(k);
  const m=mesh(ball,new T.CircleGeometry(.092,5),black,...p.clone().multiplyScalar(.242));m.quaternion.setFromUnitVectors(V(0,0,1),p)
 }
 shadow(root,-.08,1.136,.82,.82);
 for(let i=-3;i<10;i++)box(root,main,.12,.018,i*.364,.025,.006,.188);
 ring(root,accent,-.615,.023,0,.322);ring(root,accent,-.08,.022,1.136,.412);
 ring(root,0xf4fff1,0,.023,0,2.87,.016,.53);
 box(root,glow(0xf4fff1,.44),0,.013,-.69,14,.012,.024);
 for(const x of [-1.37,1.37])box(root,metal,x,.84,-3.45,.064,1.68,.064);
 box(root,metal,0,1.68,-3.45,2.805,.064,.064);
 for(let i=0;i<=18;i++)line(root,accent,[[-1.37+i*.151,0,-3.48],[-1.37+i*.151,1.673,-3.48]],.24);
 for(let i=0;i<13;i++)line(root,accent,[[-1.37,i*.135,-3.48],[1.37,i*.135,-3.48]],.23)
}
function retarget(){
 aim=1.12;dist=5.76;az=.21;tilt=.194;
 human(root,-1.04,true);human(root,1.04);
 for(const x of [-1.04,1.04]){ring(root,accent,x,.01,0,.74);ring(root,accent,x,.01,0,.822,.004)}
 const marker=[];
 for(const [x,y,z] of [[0,2.14,0],[.14,1.124,0],[.211,.805,.366],[.34,1.743,0],[.24,.39,.213]]){
   line(root,accent,[[x-1.04,y,z],[x+1.04,y,z]],.24);marker.push(sphere(root,main,x,y,z,.022))
 }
 update=t=>marker.forEach((m,i)=>{m.position.x=2*((t*.34+i*.17)%1)-.96})
}
function pair(){
 aim=1.09;dist=6.32;az=.35;tilt=.29;
 shadow(root,0,0,5,2.54);box(root,black,0,.104,0,4.12,.191,1.94,.077);
 box(root,metal,0,.202,0,4.08,.052,1.92,.025);
 for(let i=-8;i<=8;i++)for(let k=-3;k<=3;k++)cyl(root,mid,i*.218,.23,k*.227,.014,.009);
 arm(root,-1.34,.239,0,1,1.035);arm(root,1.34,.239,0,-1,1.035);
 box(root,mid,0,.32,0,1.21,.17,.881,.056);box(root,white,0,.581,0,.95,.352,.638,.084);
 box(root,black,0,.775,0,.951,.075,.644,.034);box(root,main,0,.833,0,.924,.046,.62,.02);
 for(const s of [-1,1]){box(root,metal,s*.287,.916,0,.091,.195,.241,.029);shadow(root,s*1.34,0,1.25,1.34,.234)}
 const guide=ring(root,accent,0,.254,0,.782,.008,.97);
 update=t=>guide.scale.setScalar(.99+.025*Math.sin(t*3))
}
function research(){
 aim=1.46;dist=7.05;az=.284;tilt=.18;
 const g=group(root,0,1.43,0);g.rotation.z=.32;
 sphere(g,mid,0,0,0,.961);
 const meshGlobe=mesh(g,new T.IcosahedronGeometry(.992,4),new T.MeshBasicMaterial({color:accent,wireframe:true,opacity:.29,transparent:true}),0,0,0);
 const arr=[];
 for(let i=0;i<9200;i++){
  const y=i/4600-1,u=i*2.39996,r=Math.sqrt(1-y*y),x=r*Math.cos(u),z=r*Math.sin(u);
  const h=Math.cos(7*x)+Math.sin(8*y+2*z)+Math.sin(6*z-4*x);
  if(h<-.42)continue;arr.push(x*.998,y*.998,z*.998)
 }
 cloud(g,arr,0xd6fbff,.019,.96);
 const orb=[];
 for(let i=0;i<4;i++){
   const f=group(g);f.rotation.z=i*.56-.95;f.rotation.x=i*.38;const r=1.196+i*.188;
   ring(f,i===2?0xffbd78:accent,0,0,0,r,.006,.89);
   const orbiter=group(f);sphere(orbiter,i===2?glow(0xffbd78):main,r,0,0,.057);orb.push(orbiter)
 }
 shadow(root,0,0,4,2.2);
 update=t=>{meshGlobe.rotation.y=t*.12;orb.forEach((o,i)=>o.rotation.y=i*1.56+t*.32)}
}
function create(mode){
 const i=modes.indexOf(mode);accent=tones[i];main=glow(accent);
 root=group(scene);
 const bg=document.createElement('canvas');bg.width=1024;bg.height=768;
 const cx=bg.getContext('2d'),gr=cx.createRadialGradient(540,347,22,523,361,598),rgb=new T.Color(accent);
 gr.addColorStop(0,'#'+rgb.clone().multiplyScalar(.221).getHexString());gr.addColorStop(.6,'#'+rgb.clone().multiplyScalar(.028).getHexString());gr.addColorStop(1,'#050813');
 cx.fillStyle=gr;cx.fillRect(0,0,1024,768);
 const tex=new T.CanvasTexture(bg);tex.colorSpace=T.SRGBColorSpace;scene.background=tex;
 const base=gridPlane();base.material.opacity=.132;root.add(base);
 scene.fog=new T.FogExp2(0x0a1424,.052);
 const lamp=(c,w,x,y,z)=>{const l=new T.DirectionalLight(c,w);l.position.set(x,y,z);root.add(l)};
 root.add(new T.HemisphereLight(0xdcefff,0x17263e,1.27));lamp(0xfff4e5,2.15,4,6,3);
 lamp(accent,3.75,-2,4,-4);lamp(0xa6c5f8,1.63,-4,1,2);
 [tracked,piano,soccer,retarget,pair,research][i]();
 function gridPlane(){const h=new T.GridHelper(26,62,accent,accent);h.material.transparent=true;return h}
}
function render(t,turn=0,zoom=1){
 const w=canvas.clientWidth,h=canvas.clientHeight;
 if(w<1||h<1)return;
 if(width!==w||height!==h){
  width=w;height=h;gl.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));gl.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();
 }
 const a=az+turn,d=dist*Math.max(1,1.39/camera.aspect)*zoom;
 camera.position.set(Math.sin(a)*d*Math.cos(tilt),aim+d*Math.sin(tilt),Math.cos(a)*d*Math.cos(tilt));camera.lookAt(0,aim,0);update(t);gl.render(scene,camera)
}
const mode=canvas.dataset.subject||new URLSearchParams(location.search).get('mode');
if(!modes.includes(mode))return;
create(mode);render(0);canvas.classList.add('ready');
window.drawStage=render;
const turner=document.getElementById('rotate');if(!turner)return;
let swivel=0,active=false,visible=false,last=0,locator;
const ctrl=document.getElementById('spin');
let playing=!matchMedia('(prefers-reduced-motion: reduce)').matches;
function paint(now){
 if(!visible||document.hidden){active=false;return}
 if(playing&&now-last>1000/26){last=now;render(now/1000,swivel+Math.sin(now*.00043)*.136)}
 active=playing;if(active)requestAnimationFrame(paint)
}
function refresh(){render(performance.now()/1000,swivel);if(!active&&playing&&visible&&!document.hidden){active=true;requestAnimationFrame(paint)}}
function state(){ctrl.textContent=playing?'暂停演示':'播放演示';ctrl.setAttribute('aria-pressed',playing)}
function move(){playing=false;state();swivel=Number(turner.value)*pi/180;refresh()}
turner.oninput=move;ctrl.onclick=()=>{playing=!playing;state();refresh()};state();
canvas.onpointerdown=e=>{locator=[e.clientX,Number(turner.value)];canvas.setPointerCapture(e.pointerId)};
canvas.onpointermove=e=>{if(locator){turner.value=locator[1]+(e.clientX-locator[0])*.55;move()}};
canvas.onlostpointercapture=()=>{locator=null};
new IntersectionObserver(e=>{visible=e[0].isIntersecting;refresh()}).observe(canvas);
new ResizeObserver(refresh).observe(canvas);document.addEventListener('visibilitychange',refresh)
})();
