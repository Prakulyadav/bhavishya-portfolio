(()=>{
const root=document.getElementById('by'),main=root.querySelector('main'),$$=s=>[...root.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion: reduce)'),clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));

const map=document.createElement('div');map.id='map';map.setAttribute('role','navigation');map.setAttribute('aria-label','House map');
const ids=['home','work','services','about','contact'];
map.innerHTML=ids.map(id=>`<button title="${id[0].toUpperCase()+id.slice(1)}" aria-label="Go to ${id}"></button>`).join('');
root.append(map);
const links=ids.map(id=>root.querySelector(`#links a[href="#${id}"]`));
[...map.children].forEach((b,i)=>b.onclick=()=>links[i].click());
const mark=()=>[...map.children].forEach((b,i)=>b.toggleAttribute('aria-current',links[i].hasAttribute('aria-current')));
new MutationObserver(mark).observe(root.querySelector('#links'),{subtree:true,attributes:true,attributeFilter:['aria-current']});mark();

const band=document.createElement('div');band.id='band';band.setAttribute('aria-hidden','true');
band.innerHTML='<div>'+'Websites ✳ Online stores ✳ '.repeat(3)+'</div><div>'+'Voice tools ✳ Ads ✳ '.repeat(4)+'</div>';
root.querySelector('#contact').before(band);

const panels=$$('#services,#about,#contact'),services=$$('.service'),history=root.querySelector('.history'),ticker=root.querySelector('#ticker');
let last=main.scrollTop,queued=false,rest;
function paint(){
 queued=false;
 if(still.matches)return;
 const view=main.getBoundingClientRect(),enter=(el,span)=>clamp((view.bottom-el.getBoundingClientRect().top)/(view.height*span));
 panels.forEach(el=>el.style.setProperty('--p',enter(el,.7)));
 services.forEach((el,i)=>{el.style.setProperty('--q',enter(el,.35));el.style.setProperty('--from',(i%2?-120:120)+'px')});
 const h=history.getBoundingClientRect();
 history.style.setProperty('--t',clamp((view.top+view.height*.75-h.top)/h.height));
 const shift=(view.bottom-band.getBoundingClientRect().top)*.5;
 band.children[0].style.translate=-shift+'px';band.children[1].style.translate=(shift-view.width*.8)+'px';
 ticker.style.setProperty('--v',clamp((main.scrollTop-last)*.06,-4,4)+'deg');last=main.scrollTop;
 clearTimeout(rest);rest=setTimeout(()=>ticker.style.setProperty('--v','0deg'),120)
}
const queue=()=>{if(!queued){queued=true;requestAnimationFrame(paint)}};
main.addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);paint();

if(!still.matches&&matchMedia('(hover:hover) and (pointer:fine)').matches){
 $$('.reach a').forEach(a=>{
  a.onpointermove=e=>{const r=a.getBoundingClientRect();a.style.translate=(e.clientX-r.left-r.width/2)*.12+'px '+(e.clientY-r.top-r.height/2)*.4+'px'};
  a.onpointerleave=()=>a.style.translate='none'
 })
}
})();
