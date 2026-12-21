(()=>{
const root=document.getElementById('by'),main=root.querySelector('main'),dialog=root.querySelector('dialog'),$$=s=>[...root.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const add=(parent,tag,props)=>parent.appendChild(Object.assign(document.createElement(tag),props));

const spots=[root.querySelector('.stage'),root.querySelector('#contact')].map(el=>add(el,'div',{className:'spot'}));
$$('#services h2,#about h2,#how h2,#ai h2').forEach(h=>{
 h.setAttribute('aria-label',h.textContent);
 let n=0;h.innerHTML=h.textContent.split(' ').map(w=>'<span style="display:inline-block;white-space:nowrap">'+[...w].map(c=>`<span class="ch" aria-hidden="true" style="--n:${n++}">${c}</span>`).join('')+'</span>').join(' ');
 new IntersectionObserver(([e])=>h.classList.toggle('go',e.isIntersecting)).observe(h)
});

$$('#links a').forEach(a=>{
 const text=a.textContent;a.setAttribute('aria-label',text);let t;
 a.addEventListener('pointerenter',()=>{if(still)return;let n=0;clearInterval(t);t=setInterval(()=>{
  a.textContent=[...text].map((c,i)=>i<n?c:'ABEKNRSXZ'[Math.random()*9|0]).join('');
  if((n+=.5)>text.length){clearInterval(t);a.textContent=text}},30)})
});

const up=add(root,'button',{id:'up',className:'off',textContent:'↑',ariaLabel:'Back to top'});
up.onclick=()=>root.querySelector('#links a[href="#home"]').click();
main.addEventListener('scroll',()=>{up.classList.toggle('off',main.scrollTop<innerHeight);up.style.setProperty('--s',main.scrollTop/(main.scrollHeight-main.clientHeight)*100+'%')},{passive:true});

$$('.reach a').forEach(a=>a.addEventListener('click',()=>{
 const mail=a.href.startsWith('mailto');
 navigator.clipboard?.writeText(a.textContent.trim()).then(()=>{const t=add(root,'div',{className:'toast',role:'status',textContent:mail?'Email copied':'Number copied'});setTimeout(()=>t.remove(),2200)}).catch(()=>{})
}));

if(fine&&!still){
 $$('.call,.play,#replay,#next,.brand,#nextRoom,#up').forEach(el=>{
  el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.translate=(e.clientX-r.left-r.width/2)*.2+'px '+(e.clientY-r.top-r.height/2)*.35+'px'});
  el.addEventListener('pointerleave',()=>el.style.translate='')
 });
 const portrait=root.querySelector('.portrait'),cover=root.querySelector('.cover');
 root.addEventListener('pointermove',e=>{
  spots.forEach(s=>{const r=s.getBoundingClientRect();s.style.setProperty('--mx',e.clientX-r.left+'px');s.style.setProperty('--my',e.clientY-r.top+'px')});
  const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
  portrait.style.rotate=`${-y} ${x} 0 ${Math.hypot(x,y)*16}deg`;
  if(dialog.open)cover.style.translate=x*-18+'px '+y*-18+'px'
 })
}

const canvas=add(root,'canvas',{id:'fxc'}),g=canvas.getContext('2d');
const size=()=>{canvas.width=innerWidth;canvas.height=innerHeight};size();addEventListener('resize',size);
const cur=add(root,'div',{id:'cursor',innerHTML:'<svg class="arrow" viewBox="0 0 30 30"><path d="M1 1L25 11L14 14L10 26Z"/></svg><svg class="key" viewBox="0 0 30 30"><path fill-rule="evenodd" d="M9 4a8 8 0 1 0 6 13h3v4h4v-4h3v4h4v-9H15A8 8 0 0 0 9 4zm-2 6a2 2 0 1 1 0 4a2 2 0 0 1 0-4z"/></svg><span></span>'});
const tag=cur.querySelector('span');
let x=-99,y=-99,px=-99,py=-99,lean=0,trail=[],bits=[];
const dust=still?[]:Array.from({length:36},()=>({x:Math.random(),y:Math.random(),r:.6+Math.random()*1.8,v:.0002+Math.random()*.0006}));
addEventListener('pointermove',e=>{
 if(!fine||e.pointerType==='touch')return;
 x=e.clientX;y=e.clientY;
 if(!document.documentElement.classList.contains('cur')){px=x;py=y;document.documentElement.classList.add('cur')}
 const t=e.target,door=!!t.closest('.card,#nextRoom');
 cur.classList.toggle('door',door);cur.classList.toggle('link',!door&&!!t.closest('a,button'));
 tag.textContent=door?'Open':t.closest('#sculpture')?'Drag':t.closest('.gate')?'Skip':''
},{passive:true});
document.documentElement.addEventListener('pointerleave',()=>document.documentElement.classList.remove('cur'));
addEventListener('pointerdown',e=>{
 cur.classList.add('down');if(still)return;
 for(let i=0;i<10;i++){const a=i*.628;bits.push({x:e.clientX,y:e.clientY,dx:Math.cos(a)*3,dy:Math.sin(a)*3,life:1})}
},true);
addEventListener('pointerup',()=>cur.classList.remove('down'),true);
new MutationObserver(()=>(dialog.open?dialog:root).append(canvas,cur)).observe(dialog,{attributeFilter:['open']});

(function frame(now){
 const old=px;px+=(x-px)*(still?1:.6);py+=(y-py)*(still?1:.6);
 lean+=((still?0:Math.max(-22,Math.min(22,(px-old)*.9)))-lean)*.15;
 cur.style.translate=px+'px '+py+'px';cur.firstElementChild.style.rotate=lean+'deg';
 g.clearRect(0,0,canvas.width,canvas.height);
 g.fillStyle='#ffe29a88';
 dust.forEach(d=>{d.y=(d.y-d.v+1)%1;g.beginPath();g.arc((d.x+Math.sin(now/2500+d.r*9)*.01)*canvas.width,d.y*canvas.height,d.r,0,7);g.fill()});
 if(fine&&!still&&x>0)trail.push({x:px,y:py,t:now});
 trail=trail.filter(p=>now-p.t<180);g.lineCap='round';
 for(let i=1;i<trail.length;i++){const k=i/trail.length;g.strokeStyle=`rgba(255,210,110,${k*.55})`;g.lineWidth=k*4;g.beginPath();g.moveTo(trail[i-1].x,trail[i-1].y);g.lineTo(trail[i].x,trail[i].y);g.stroke()}
 bits=bits.filter(b=>(b.life-=.035)>0);g.fillStyle='#ffd978';
 bits.forEach(b=>{b.x+=b.dx;b.y+=b.dy;g.fillRect(b.x,b.y,b.life*5,b.life*5)});
 requestAnimationFrame(frame)
})(0);
})();
