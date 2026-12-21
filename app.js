(()=>{
'use strict';
const site=document.getElementById('by'),$=q=>site.querySelector(q),all=q=>Array.from(site.querySelectorAll(q));
const main=$('main'),home=$('#home'),stage=$('.stage'),hero=$('.hero'),work=$('#work'),topbar=$('.top'),first=$('.l1'),second=$('.l2'),count=$('.count'),foot=$('.foot'),film=$('#film'),ctx=film.getContext('2d'),sheet=$('#assets'),cards=all('.card'),stop=$('#stop'),dialog=$('dialog'),motion=matchMedia('(prefers-reduced-motion: reduce)'),narrow=matchMedia('(max-width:680px) and (orientation:portrait)');
const marks={
H:[53,'M0 0H20V38H33V0H53V100H33V58H20V100H0Z'],
E:[44,'M0 0H44V19H20V39H41V57H20V81H44V100H0Z'],
Y:[55,'M0 0H21L28 33L35 0H55L38 60V100H17V60Z'],
I:[20,'M0 0H20V100H0Z'],
M:[68,'M0 0H26L34 51L42 0H68V100H50V44L41 100H27L18 44V100H0Z'],
',':[18,'M0 80H18V99L10 108H0L5 100H0Z'],
'’':[15,'M0 0H15V17L8 31H0L4 18H0Z'],
B:[53,'M0 0H31Q51 0 51 21V33Q51 45 42 48Q53 52 53 66V79Q53 100 32 100H0ZM20 17V40H25Q31 40 31 33V24Q31 17 25 17ZM20 57V83H26Q33 83 33 76V64Q33 57 26 57Z'],
A:[56,'M0 100L14 0H43L56 100H36L34 82H22L20 100ZM23.5 64H32.5L28 22Z'],
V:[56,'M0 0H21L28 73L35 0H56L42 100H14Z'],
S:[51,'M50 33H31V22Q31 16 25 16Q19 16 19 23V26C19 40 51 45 51 68V78Q51 101 25 101Q0 101 0 78V66H20V78Q20 85 26 85Q32 85 32 77V73C32 59 0 53 0 29V22Q0 -1 25 -1Q50 -1 50 22Z']
};
let delay=0;
function title(svg,str){
 let x=0;
 for(let ch of str){
 if(ch===' '){x+=9;continue}
 const [width,d]=marks[ch],p=document.createElementNS('http://www.w3.org/2000/svg','path');
 p.setAttribute('d',d);p.setAttribute('fill-rule','evenodd');p.style.setProperty('--d',delay++);
 const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('transform','translate('+x+' 0)');g.appendChild(p);svg.appendChild(g);
 x+=width+4;
 }
 svg.setAttribute('viewBox','0 0 '+(x-4)+' 100')
}
title($('.l1 svg'),'HEY, I’M');title($('.l2 svg'),'BHAVISHYA');

const projects=[
['HXTNco','Founder / Web developer','I built a streetwear store around the way people shop a drop. Shoppers can explore oversized tees, pick a size and keep a shared cart as they move between product pages. Razorpay handles checkout.','<a href="https://hxtn.shop" target="_blank" rel="noopener noreferrer">HXTN.shop</a> &nbsp; / &nbsp; @hxtnco'],
['The Oversize Hub','Founder / Full-stack developer','I designed the product listings, shopping cart and checkout for my clothing store. On the management side, I built tools to update products and keep track of stock.','Storefront &nbsp; / &nbsp; Inventory &nbsp; / &nbsp; Payments'],
['Jarvis','Personal project / Python','I built a desktop assistant that listens for “Jarvis”, accepts spoken commands in English and answers in Hindi. A small pop-up shows when it is listening. It can open apps and adjust system volume.','Python &nbsp; / &nbsp; Speech recognition']
];
const covers=[],textures=[];
function makeArt(id,alt=0){
 const can=document.createElement('canvas');can.width=924;can.height=700;
 const g=can.getContext('2d'),cream='#f2eee5',black='#151510',red='#d9130b',loaded=sheet.naturalWidth>0;
 function fill(col,x=0,y=0,w=924,h=700){g.fillStyle=col;g.fillRect(x,y,w,h)}
 function picture(i,x,y,w,h,zoom=1,dx=.5,dy=.5){
 if(!loaded){fill(['#555','#a20000','#a4baab','#262732'][i],x,y,w,h);return}
 const edge=sheet.naturalWidth/2-6,sw=Math.min(edge,edge*w/h)/zoom,sh=Math.min(edge,edge*h/w)/zoom;
 g.drawImage(sheet,(i%2)*sheet.naturalWidth/2+3+(edge-sw)*dx,Math.floor(i/2)*sheet.naturalHeight/2+3+(edge-sh)*dy,sw,sh,x,y,w,h)
 }
 function type(t,x,y,w,h,color,font='Arial',bold=900,italic=false){
 g.save();g.fillStyle=color;g.font=(italic?'italic ':'')+bold+' 120px '+font;let metric=g.measureText(t);
 g.translate(x,y);g.scale(w/metric.width,h/(metric.actualBoundingBoxAscent||88));g.fillText(t,0,0);g.restore()
 }
 function micro(t,x,y,color){g.font='bold 17px Arial';g.fillStyle=color;g.fillText(t,x,y)}
 fill(cream);
 if(alt===1){
  if(id===0){
   type('HXTN',16,302,882,271,black);picture(1,22,325,295,352);picture(1,328,325,575,352,1.55,.45,.43);type('®',785,440,88,90,cream)
  }else if(id===1){
   type('Oversize',15,196,884,160,black,'Georgia',400,true);picture(2,18,252,520,430);picture(2,550,252,353,430,1.8,.46,0);micro('COLLECTION',570,660,cream);
  }else{
   fill('#b6c7d7');picture(3,0,0,924,490,1.15,.5,.46);type('JARVIS',12,681,885,165,black)
  }
 }else if(alt===2){
  picture(id+1,0,0,924,700,1.2,.5,id===1?.1:.4);fill('#09090938');
  type(['STREET','VOLUME','VOICE'][id],22,657,868,208,cream);
  micro(['HXTNCO','THE OVERSIZE HUB','JARVIS'][id],32,45,cream)
 }else if(id===0){
  fill('#130c0c');picture(1,0,0,924,700,1,.5,.12);
  type('HXTN',16,679,822,222,cream,'Arial',900,true);
  type('®',834,511,61,57,cream);micro('HXTNCO®',26,39,cream);micro('STREETWEAR',780,39,cream)
 }else if(id===1){
  picture(2,0,0,500,700,1,.48,0);micro('THE OVERSIZE HUB',526,40,black);
  type('Over',512,290,387,119,black,'Georgia',400,true);
  type('size',533,410,335,111,black,'Georgia',400,true);
  type('HUB',532,533,364,108,black);
  fill(black,528,619,369,2);micro('ESSENTIALS',530,659,black);micro('2026',850,659,black)
 }else{
  fill('#111214');picture(3,0,0,924,700,1,.5,.45);
  type('JARVIS',24,661,716,149,cream);micro('DESKTOP ASSISTANT',30,46,cream);micro('EN / HI',830,46,cream);
  for(let i=0;i<21;i++){let h=12+Math.pow(Math.sin(i*.49),2)*58;fill('#6da0ff',768+i*6,617-h*.5,3,h)}
 }
 return can
}
function build(){
 textures.length=0;covers.length=0;
 for(let a=0;a<3;a++)for(let i=0;i<3;i++){
  let img=makeArt(i,a);textures.push(img);
  if(a===0){let c=cards[i].querySelector('canvas');c.width=924;c.height=700;c.getContext('2d').drawImage(img,0,0);covers.push(c)}
 }
 schedule()
}
let chosen=0;
function choose(i){chosen=(i+3)%3;cards.forEach((c,k)=>c.classList.toggle('selected',k===chosen));$('#next').textContent='Next project ('+(chosen+1)+'/3)'}
$('#next').onclick=()=>choose(chosen+1);
let startX=0,startY=0;
$('.gallery').addEventListener('touchstart',e=>{startX=e.touches[0].clientX;startY=e.touches[0].clientY},{passive:true});
$('.gallery').addEventListener('touchend',e=>{let dx=e.changedTouches[0].clientX-startX,dy=e.changedTouches[0].clientY-startY;if(narrow.matches&&Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))choose(chosen-Math.sign(dx))},{passive:true});
cards.forEach((c,i)=>c.onclick=()=>{
 const [name,role,copy,more]=projects[i];$('#projectTitle').textContent=name;$('#role').textContent=role;$('#copy').textContent=copy;$('#more').innerHTML=more;
 let cover=$('.cover');cover.width=924;cover.height=700;cover.getContext('2d').drawImage(covers[i],0,0);const data=[
 ['Shopping flow','I keep size and quantity in the cart when a shopper moves between tees, then pass the order to Razorpay for payment.','Store management','The admin tools bring stock, prices and discount codes together so a new drop can go live without rewriting the storefront.'],
 ['Product discovery','I organized the catalog around product photos, pricing and available sizes, with an itemized cart before checkout.','Order management','I connected the storefront to product and inventory tools so I can update a listing when a size sells out.'],
 ['Voice interaction','The wake word opens a small desktop window. Spoken English goes through speech recognition and the reply plays in Hindi.','Desktop actions','The assistant can open YouTube, launch desktop apps and control volume without leaving the current window.']
 ][i];
 $('#case').innerHTML='<p><b>'+data[0]+'</b>'+data[1]+'</p><p><b>'+data[2]+'</b>'+data[3]+'</p>';dialog.showModal();dialog.scrollTop=0
});
$('#close').onclick=()=>dialog.close();dialog.onclick=e=>{if(e.target===dialog&&e.clientX!==undefined){let b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()}};

// A helix in camera space. Each cover is sampled at multiple longitudes
// so the paper follows the curve and the near turn occludes the far turn.
const clamp=x=>Math.min(1,Math.max(0,x)),smooth=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
let W=0,H=0,range=0,dpr=1,raf=0,previous=0,progress=0,travel=null,paused=false;
function ribbon(p){
 ctx.clearRect(0,0,W,H);
 if(p<=0||p>=.94||!textures.length)return;
 const aspect=W/H,rad=W*(aspect<.85?.441:.408),depth=aspect<.85?.30:.405;
 const pitch=H*(aspect<.85?.078:.087),step=aspect<.85?.83:.59;
 const tileH=Math.min(H*.20,rad*step*.79),offset=H*(.50*(1-smooth(0,.30,p))-.49*smooth(.59,.965,p));
 const rise=H*.5+pitch*Math.PI+offset;
 const front=-1.23+17*p,tail=front-11.75;
 const strips=[],slices=aspect<1?18:16;
 function project(t){
  const cos=Math.cos(t),sin=Math.sin(t),scale=1/(1+depth*cos);
  return [W*.5+rad*sin*scale,H*.5+(rise-pitch*t-H*.5)*scale,tileH*scale,-cos]
 }
 for(let n=0;n*step<11.75;n++){
  let end=front-n*step,start=Math.max(tail,end-step*.965);
  if(end<-2.65||start>9.7)continue;
  const img=textures[(n*5+1)%textures.length],mid=(end+start)*.5;
  const backwards=Math.cos(mid)+depth<0;
  let a=project(start);
  for(let j=1;j<=slices;j++){
   let t=start+(end-start)*j/slices,b=project(t),x=b[0]-a[0],h=(a[2]+b[2])/2;
   if(Math.abs(x)>.025&&a[1]+h>0&&a[1]-h<H){
    strips.push({a,b,x,h,z:(a[3]+b[3])*.5,img,sx:backwards?slices-j:j-1})
   }
   a=b
  }
 }
 strips.sort((a,b)=>a.z-b.z);
 const alpha=smooth(0,.07,p)*(1-smooth(.80,.93,p));ctx.save();
 ctx.globalAlpha=alpha;
 for(const s of strips){
  let {a,b,x,h,z,img,sx}=s;
  const left=x<0?b:a,right=x<0?a:b,w=Math.abs(x),dy=right[1]-left[1];
  const sw=img.width/slices;
  ctx.setTransform(dpr,dpr*dy/w,0,dpr,dpr*left[0],dpr*(left[1]-h*.5));
  ctx.drawImage(img,sx*sw,0,sw,img.height,0,0,w+.72,h);
  ctx.fillStyle='rgba(22,8,5,'+(.035+.16*(1-z)*.5)+')';ctx.fillRect(0,0,w+.72,h)
 }
 ctx.restore()
}
function render(p){
 let reduced=motion.matches&&!travel?.play&&!paused,enter=smooth(.015,.38,p),leave=smooth(.25,.51,p),gallery=smooth(.785,.97,p);
 if(reduced){enter=0;leave=smooth(.26,.52,p);gallery=smooth(.43,.64,p)}
 const slide=enter*.56+leave*.47;
 first.style.transform='translate3d('+W*slide+'px,0,0)';
 second.style.transform='translate3d('+(-W*slide)+'px,0,0)';
 count.style.transform='translateX('+(-W*slide)+'px)';
 hero.style.opacity=1-leave;
 foot.style.opacity=1-smooth(.02,.225,p);
 hero.inert=p>.2;work.inert=gallery<.96;
 work.style.opacity=gallery;work.style.pointerEvents=gallery>.95?'auto':'none';
 work.style.transform='translateY('+(reduced?0:(1-gallery)*23)+'%)';
 cards.forEach((c,i)=>{
  let f=reduced?1:smooth(.76+i*.027,.956+i*.021,p);
  c.style.transform='perspective(1100px) translate3d(0,'+((1-f)*H*.18)+'px,0) rotateY('+((1-f)*(i-1)*34)+'deg) rotateX('+((1-f)*-24)+'deg)'
 });
 ribbon(reduced?0:p)
}
function cancelTravel(){travel=null;paused=false;stop.hidden=true;stop.textContent='Pause motion'}
function go(id,play=false){
 cancelTravel();toggleMenu(false);
 const end=id==='home'?0:id==='work'?range:$('#'+id).offsetTop;
 if(motion.matches&&!play){main.scrollTop=end;schedule();return}
 if(play){main.scrollTop=0;progress=0;choose(0);stop.hidden=false}
 const from=main.scrollTop;
 travel={from,end,play,start:performance.now(),duration:play?5100:Math.min(1650,480+Math.abs(end-from)/H*360)};
 schedule()
}
function schedule(){if(!raf)raf=requestAnimationFrame(tick)}

// Motion follows each section only while it is visible.
const portrait=$('.portrait .photo'),timeline=$('.history'),words=$('.bio'),callout=$('.reach h2'),progressLine=$('.progress');
const divide=(el,parts)=>{el.textContent='';parts.forEach((part,i)=>{const span=document.createElement('span');span.style.setProperty('--i',i);span.textContent=part;el.appendChild(span)})};
divide(words,words.textContent.match(/\S+\s*/g));
divide(callout,Array.from(callout.textContent));
const ticker=$('#ticker div'),duplicate=ticker.firstElementChild.cloneNode(true);
duplicate.setAttribute('aria-hidden','true');ticker.append(duplicate);
const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',second:'2-digit'});
function updateClock(){$('#india').textContent=clock.format(new Date())+' IST'}
updateClock();setInterval(updateClock,1000);
const reveal=new IntersectionObserver(list=>list.forEach(entry=>{
 if(entry.isIntersecting)entry.target.classList.add('seen');
 else if(entry.boundingClientRect.top>=main.getBoundingClientRect().bottom-24)entry.target.classList.remove('seen')
}),{root:main,rootMargin:'0px 0px -3% 0px'});
all('.rise,.reach h2').forEach(el=>reveal.observe(el));
const nav=all('#links a');
function scene(y){
 progressLine.style.transform='scaleX('+clamp(y/Math.max(1,main.scrollHeight-H))+')';
 const current=y>=$('#contact').offsetTop-H*.38?4:y>=$('#about').offsetTop-H*.32?3:y>=$('#services').offsetTop-H*.33?2:y>range*.53?1:0;
 nav.forEach((link,i)=>{if(i===current)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')});
 if(motion.matches)return;
 const r=timeline.getBoundingClientRect(),a=main.getBoundingClientRect();
 if(r.top<a.bottom+100&&r.bottom>a.top){
   let f=clamp((a.bottom-r.top-H*.08)/(H*.60));
   Array.from(words.children).forEach((s,i)=>s.style.opacity=.3+.7*clamp(f*(words.children.length+4)-i));
   portrait.style.transform='translateY('+((clamp((a.bottom-r.top)/(H+r.height))-.5)*10)+'%)'
 }
}
function tilt(el,target,x,y,amount){
 el.addEventListener('pointermove',e=>{
  if(motion.matches||e.pointerType==='touch')return;
  const rect=el.getBoundingClientRect();
  target.style.setProperty(x,((.5-(e.clientY-rect.top)/rect.height)*amount)+'deg');
  target.style.setProperty(y,(((e.clientX-rect.left)/rect.width-.5)*amount)+'deg')
 });
 el.addEventListener('pointerleave',()=>{target.style.removeProperty(x);target.style.removeProperty(y)})
}
tilt($('.hero'),$('h1'),'--pitch','--yaw',5);
cards.forEach(c=>tilt(c,c.querySelector('.poster'),'--rx','--ry',17));
const services=all('.service button'),wire=$('#sculpture'),pen=wire.getContext('2d');
let kind=0,spin=0,angle=0,active=false,loopId=0,dragX=null,stamp=0;
function showService(i){
 kind=i;angle+=.84;
 services.forEach((button,j)=>{button.setAttribute('aria-expanded',String(i===j));const part=button.closest('.service').querySelector('.fold');part.inert=i!==j;part.setAttribute('aria-hidden',String(i!==j))});
 if(motion.matches)paint()
}
services.forEach((b,i)=>b.onclick=()=>{if(b.getAttribute('aria-expanded')==='true'){b.setAttribute('aria-expanded','false');const part=b.closest('.service').querySelector('.fold');part.inert=true;part.setAttribute('aria-hidden','true')}else showService(i)});
function paint(){
 pen.clearRect(0,0,660,540);
 const sin=Math.sin,cos=Math.cos,T=Math.PI*2,yaw=spin+angle,pitch=-.35+.20*cos(spin*1.7);
 function point(x,y,z){
  let a=x*cos(yaw)-z*sin(yaw),b=z*cos(yaw)+x*sin(yaw),c=y*cos(pitch)-b*sin(pitch),d=y*sin(pitch)+b*cos(pitch),f=166/(1-d/6);
  return [330+a*f,270+c*f,d]
 }
 function line(points){
  let z=points.reduce((s,p)=>s+p[2],0)/points.length;
  pen.strokeStyle='rgba(223,18,10,'+(.51+.36*Math.max(-1,Math.min(z,1)))+')';pen.lineWidth=2.8+z*.6;pen.beginPath();
  points.forEach(([x,y],j)=>j?pen.lineTo(x,y):pen.moveTo(x,y));pen.stroke()
 }
 // Parametric torus, folded mesh and oscillating waveform.
 function model(u,v){
  if(kind===0){let r=.90+.39*cos(v);return point(r*cos(u),r*sin(u),.39*sin(v))}
  if(kind===1){const a=Math.cos(v)*.65,b=Math.sin(v)*.65,x=1.1*(u/Math.PI-1);return point(x,a*cos(1.6*x)-b*sin(1.6*x),a*sin(1.6*x)+b*cos(1.6*x))}
  let x=1.14*(u/Math.PI-1),r=.23+.69*Math.pow(sin(u*1.5+spin),2);return point(x,r*sin(v),r*cos(v))
 }
 for(let i=0;i<(kind?35:36);i++){
  let pts=[];for(let j=0;j<=42;j++)pts.push(model(T*i/(kind?34:36),T*j/42));line(pts)
 }
 for(let i=0;i<16;i++){
  let pts=[];for(let j=0;j<=64;j++)pts.push(model(T*j/64,T*i/16));line(pts)
 }
}
function loop(t){
 loopId=0;if(!active)return;
 if(t-stamp>30){if(!motion.matches&&dragX===null){spin+=Math.min(55,t-stamp)*.00049;angle*=.94}paint();stamp=t}
 if(!motion.matches)loopId=requestAnimationFrame(loop)
}
new IntersectionObserver(([e])=>{active=e.isIntersecting;if(active&&!loopId)loopId=requestAnimationFrame(loop)},{root:main}).observe(wire);
wire.onpointerdown=e=>{dragX=e.clientX;wire.setPointerCapture(e.pointerId)};
wire.onpointermove=e=>{if(dragX!==null){spin+=(e.clientX-dragX)*.015;dragX=e.clientX;paint()}};
wire.onpointercancel=wire.onlostpointercapture=wire.onpointerup=()=>{dragX=null};
motion.addEventListener?.('change',()=>{if(active&&!loopId)loopId=requestAnimationFrame(loop)});
showService(0);

function tick(now){
 raf=0;
 let elapsed=Math.min(70,now-previous||16);previous=now;
 if(travel){
  const {from,end,play,start,duration}=travel;
  const f=clamp((now-start)/duration);
  const k=play?(.58*f+.42*f*f*(3-2*f)):(f<.5?4*f*f*f:1-Math.pow(-2*f+2,3)/2);
  main.scrollTop=from+(end-from)*k;
  if(f>=1)cancelTravel()
 }
 const y=main.scrollTop,target=clamp(y/range),diff=target-progress;
 if(motion.matches||travel||Math.abs(diff)<.00045||y>range+H*.1)progress=target;
 else progress+=diff*(1-Math.exp(-elapsed/88));
 render(progress);
 scene(y);
 const headY=y+1;
 topbar.classList.toggle('ink',headY>=$('#services').offsetTop&&headY<$('#contact').offsetTop);
 if(travel||Math.abs(target-progress)>.00001)schedule()
}
function resize(){
 W=stage.clientWidth;H=stage.clientHeight;if(!W||!H)return;
 range=Math.max(1,home.offsetHeight-H);
 dpr=Math.min(window.devicePixelRatio||1,1.8,2500/W);
 film.width=Math.round(W*dpr);film.height=Math.round(H*dpr);
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.imageSmoothingEnabled=true;
 progress=clamp(main.scrollTop/range);schedule()
}
function toggleMenu(state){
 main.inert=state;
 topbar.classList.toggle('open',state);$('#menu').setAttribute('aria-expanded',String(state));$('#menu').textContent=state?'Close':'Menu'
}
$('#menu').onclick=()=>toggleMenu(!topbar.classList.contains('open'));
all('a[href^="#"]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();go(el.getAttribute('href').slice(1))}));
$('.play').onclick=$('#replay').onclick=()=>go('work',true);
stop.onclick=()=>{
 if(paused){
  travel={play:true,from:main.scrollTop,end:range,start:performance.now(),duration:Math.max(300,5100*(1-progress))};
  stop.textContent='Pause motion';paused=false
 }else{travel=null;paused=true;stop.textContent='Resume motion'}
 schedule()
};
main.addEventListener('scroll',schedule,{passive:true});
for(const event of ['wheel','touchstart','pointerdown'])main.addEventListener(event,e=>{if(e.target!==stop)cancelTravel()},{passive:true});
document.addEventListener('keydown',e=>{
 if(dialog.open)return;
 if(e.key==='Escape'){toggleMenu(false);cancelTravel();return}
 if(topbar.classList.contains('open'))return;
 if(['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' '].includes(e.key)){
  if(e.target.closest?.('input,textarea')||e.key===' '&&e.target.closest?.('button'))return;
  cancelTravel();
  e.preventDefault();
  main.scrollTop=e.key==='Home'?0:e.key==='End'?main.scrollHeight:main.scrollTop+(['PageUp','ArrowUp'].includes(e.key)?-1:1)*(e.key.startsWith('Arrow')?64:H*.86)
 }
});
window.addEventListener('resize',()=>{if(window.innerWidth>760)toggleMenu(false);resize()});
 main.addEventListener('click',()=>{if(topbar.classList.contains('open'))toggleMenu(false)});
if(typeof ResizeObserver!=='undefined')new ResizeObserver(resize).observe(stage);
motion.addEventListener?.('change',schedule);
resize();
if(sheet.complete)build();else{sheet.onload=build;sheet.onerror=build}
})();