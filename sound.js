(()=>{
const root=document.getElementById('by'),main=root.querySelector('main'),dialog=root.querySelector('dialog');
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,$$=s=>[...root.querySelectorAll(s)];
const store=(s,k,v)=>{try{return v===undefined?s.getItem(k):s.setItem(k,v)}catch{return null}};
let ac,out,on=store(localStorage,'by-sound')!=='off',music=false,beat;
function ready(){
 if(!on&&!music)return false;
 if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();const c=ac.createDynamicsCompressor();out=ac.createGain();out.gain.value=.6;out.connect(c);c.connect(ac.destination)}
 if(ac.state==='suspended')ac.resume();
 return true
}
function env(node,t,dur,vol,attack=.008){
 const g=ac.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+attack);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
 node.connect(g);g.connect(out)
}
function tone(f,dur,vol,delay=0,type='sine',to=f,attack){
 if(!ready())return;const t=ac.currentTime+delay,o=ac.createOscillator();o.type=type;
 o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(to,t+dur);env(o,t,dur,vol,attack);o.start(t);o.stop(t+dur)
}
function noise(f,to,dur,vol,delay=0,q=1,attack){
 if(!ready())return;const t=ac.currentTime+delay,b=ac.createBuffer(1,ac.sampleRate*dur,ac.sampleRate),d=b.getChannelData(0);
 for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const s=ac.createBufferSource(),fl=ac.createBiquadFilter();s.buffer=b;fl.type='bandpass';fl.Q.value=q;
 fl.frequency.setValueAtTime(f,t);fl.frequency.exponentialRampToValueAtTime(to,t+dur);s.connect(fl);env(fl,t,dur,vol,attack);s.start(t)
}
const fx={
 tick:()=>on&&tone(1900,.04,.05),
 pop:()=>on&&tone(420,.09,.18,0,'triangle',900),
 latch:(d=0)=>{if(!on)return;noise(3200,2400,.05,.5,d,6);noise(1800,1500,.07,.4,d+.09,8);tone(1250,.12,.05,d+.09,'square')},
 creak:(d=0)=>{if(!on)return;for(let i=0;i<26;i++)noise(700+i*22+Math.random()*200,900+i*20,.05,.32,d+Math.pow(i/26,.8)*.95,14)},
 whoosh:(d=0)=>on&&noise(180,3200,.6,.45,d,1.2,.3),
 thud:(d=0)=>{if(!on)return;tone(130,.35,.6,d,'sine',38);noise(300,90,.2,.5,d,.8)},
 chime:(d=0,base=523)=>on&&[1,1.25,1.5].forEach((m,i)=>tone(base*m,.7,.09,d+i*.08))
};
const shake=d=>!still&&setTimeout(()=>main.animate({translate:['0 0','0 7px','0 -5px','0 2px','0 0']},{duration:300}),d);

const bar=document.createElement('div');bar.className='sbar';
bar.innerHTML=['Sound','Music'].map(n=>`<button aria-pressed="false"><b><i></i><i></i><i></i></b>${n}</button>`).join('');
root.append(bar);
const [sBtn,mBtn]=bar.children,paint=()=>{sBtn.setAttribute('aria-pressed',on);mBtn.setAttribute('aria-pressed',music)};
const setSound=v=>{on=v;store(localStorage,'by-sound',v?'on':'off');paint()};
sBtn.onclick=()=>{setSound(!on);fx.chime()};
const chords=[[220,277,330],[196,247,294],[175,220,262],[196,247,330]];let step=0;
const pad=()=>{if(!document.hidden&&ready())chords[step++%4].forEach(f=>{tone(f,4.6,.035,0,'sine',f,1.6);tone(f*2.003,4.6,.01,0,'triangle',f*2,2)})};
mBtn.onclick=()=>{music=!music;paint();clearInterval(beat);if(music){pad();beat=setInterval(pad,4000)}};
paint();
new MutationObserver(()=>(dialog.open?dialog:root).append(bar)).observe(dialog,{attributeFilter:['open']});

let hovered;
root.addEventListener('pointerover',e=>{const el=e.target.closest('a,button,summary,#how li');if(el&&el!==hovered)fx.tick();hovered=el});
root.addEventListener('click',e=>{
 const el=e.target.closest('a,button,summary');if(!el||el===sBtn||el.closest('.enter-gate'))return;
 if(el.matches('.card')){if(still)return fx.chime();fx.latch(.56);fx.creak(.72);fx.whoosh(1.7);fx.thud(2.35);fx.chime(2.45);shake(2400)}
 else if(el.id==='improve')[0,1,2,3,4].forEach(i=>on&&tone(440*Math.pow(1.122,i*2),.25,.12,i*.14,'triangle'));
 else fx.pop()
},true);
new MutationObserver(()=>{if(dialog.classList.contains('shut')){fx.whoosh();fx.thud(.45)}}).observe(dialog,{attributeFilter:['class']});
new MutationObserver(m=>m.forEach(r=>r.addedNodes.forEach(n=>n.className==='toast'&&fx.chime(0,880)))).observe(root,{childList:true});
const notes={services:392,about:440,ai:587,how:494,contact:659};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){fx.whoosh();fx.chime(.15,notes[e.target.id])}}),{root:main,rootMargin:'-45% 0px -45% 0px'});
$$('#services,#about,#ai,#how,#contact').forEach(s=>io.observe(s));
const first=root.querySelector('#how li');
if(first)new MutationObserver((_,o)=>{if(first.classList.contains('seen')){[0,1,2,3].forEach(i=>fx.latch(.25+i*.12));o.disconnect()}}).observe(first,{attributeFilter:['class']});

const say=document.createElement('button');say.id='say';say.textContent='Hear a sample greeting';say.hidden=true;
dialog.querySelector('.details').append(say);
const title=dialog.querySelector('#projectTitle');
new MutationObserver(()=>{say.hidden=title.textContent!=='Jarvis'||!window.speechSynthesis;window.speechSynthesis?.cancel()}).observe(title,{childList:true});
say.onclick=()=>{const u=new SpeechSynthesisUtterance('नमस्ते, मैं जार्विस हूँ। बताइए, क्या करना है?');u.lang='hi-IN';speechSynthesis.cancel();speechSynthesis.speak(u)};
dialog.addEventListener('close',()=>window.speechSynthesis?.cancel());

addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.key.toLowerCase()==='m')sBtn.click();
 if(e.key==='ArrowRight'&&dialog.open)root.querySelector('#nextRoom').click()
});

if(!store(sessionStorage,'by-entered')){
 const gate=document.createElement('div');gate.className='enter-gate';
 gate.innerHTML='<div class="shutter a"></div><div class="shutter b"></div><div class="hello"><h2>Bhavishya Yadav</h2><button>Enter with sound</button><button>Enter quietly</button></div>';
 const behind=$$(':scope>header,:scope>main');behind.forEach(el=>el.inert=true);root.append(gate);
 gate.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
  setSound(i===0);store(sessionStorage,'by-entered','1');behind.forEach(el=>el.inert=false);
  fx.latch();fx.creak(.1);fx.whoosh(.3);fx.thud(1);gate.classList.add('open');setTimeout(()=>gate.remove(),1100)
 });
 gate.querySelector('button').focus()
}
})();
