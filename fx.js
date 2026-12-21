(()=>{
const root=document.getElementById('by'),dialog=root.querySelector('dialog');
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const make=(c,html='')=>{const e=document.createElement('div');e.className=c;e.innerHTML=html;return e};

window.grandDoor=async(poster,art,color,name,show)=>{
 const half='<div class="half"><canvas></canvas><b class="knob"></b></div>';
 const gate=make('gate',`<div class="stage3d"><div class="frame"><div class="light"></div>${half+half}</div><div class="spill"></div><p></p></div>`);
 const q=s=>gate.querySelector(s),frame=q('.frame');q('p').textContent=name;
 gate.querySelectorAll('canvas').forEach((c,i)=>{c.width=art.width/2;c.height=art.height;c.getContext('2d').drawImage(art,-i*c.width,0)});
 const from=poster.getBoundingClientRect();root.append(gate);const to=frame.getBoundingClientRect();
 const run=(el,frames,duration,delay=0,easing='cubic-bezier(.65,0,.25,1)')=>el.animate(frames,{duration,delay,easing,fill:'both'});
 run(gate,{opacity:[0,1]},300);
 frame.style.transformOrigin='0 0';
 run(frame,{transform:[`translate(${from.left-to.left}px,${from.top-to.top}px) scale(${from.width/to.width})`,'none']},600);
 gate.querySelectorAll('.knob').forEach((k,i)=>run(k,{rotate:['0deg',i?'-90deg':'90deg']},260,560));
 gate.querySelectorAll('.half').forEach((h,i)=>{const s=i?-1:1;run(h,[{transform:'rotateY(0deg)'},{transform:`rotateY(${s*13}deg)`,offset:.25},{transform:`rotateY(${s*15}deg)`,offset:.38},{transform:`rotateY(${s*108}deg)`}],1150,720)});
 run(q('.spill'),{transform:['scaleY(0)','scaleY(1)'],opacity:[0,1]},900,850);
 run(q('.stage3d'),{transform:['scale(1)','scale(5)']},750,1650,'cubic-bezier(.7,0,.9,.6)');
 run(q('.stage3d'),{filter:['brightness(1)','brightness(2.6)']},350,2050);
 await new Promise(done=>{const t=setTimeout(done,2400);gate.onclick=()=>{clearTimeout(t);done()}});
 show();gate.remove();
 dialog.animate({filter:['brightness(3)','brightness(1)']},{duration:600,easing:'ease-out'})
};

root.querySelectorAll('.card').forEach(c=>c.addEventListener('pointermove',e=>{
 const p=c.querySelector('.poster'),r=p.getBoundingClientRect();
 p.style.setProperty('--gx',(e.clientX-r.left)/r.width*100+'%');p.style.setProperty('--gy',(e.clientY-r.top)/r.height*100+'%')
}));

const how=document.createElement('section');how.id='how';
how.innerHTML='<h2>How I work</h2><ol>'+[['Listen','We talk about what you sell, who it is for and what is not working yet.'],['Design','I sketch the pages and agree the look with you before building.'],['Build','I write the site, connect payments and share progress as I go.'],['Launch','We test on real phones, go live and fix what comes up.']].map(([a,b],i)=>`<li style="transition-delay:${i*90}ms"><b>${a}</b><span>${b}</span></li>`).join('')+'</ol>';
(root.querySelector('#band')||root.querySelector('#contact')).before(how);
const seen=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;seen.disconnect();how.querySelectorAll('li').forEach(li=>{li.classList.add('seen');setTimeout(()=>li.style.transitionDelay='0s',1400)})},{rootMargin:'0px 0px -15% 0px'});
seen.observe(how.querySelector('ol'));

})();
