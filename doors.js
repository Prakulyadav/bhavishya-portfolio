(()=>{
const root=document.getElementById('by'),dialog=root.querySelector('dialog'),close=root.querySelector('#close');
const cards=[...root.querySelectorAll('.card')],rooms=['#3d0c0a','#143427','#101a3b'];
const still=matchMedia('(prefers-reduced-motion: reduce)'),wait=ms=>new Promise(r=>setTimeout(r,still.matches?0:ms));
const doors='<div class="shutter a"></div><div class="shutter b"></div>';
let current=0,busy=false;

const open=cards.map(c=>c.onclick);
function show(i){
 current=i;dialog.style.setProperty('--room',rooms[i]);
 dialog.classList.remove('enter');open[i]();void dialog.offsetWidth;dialog.classList.add('enter');dialog.scrollTop=0
}
cards.forEach((card,i)=>{
 const poster=card.querySelector('.poster'),art=poster.querySelector('canvas'),leaf=document.createElement('span');
 leaf.className='leaf';poster.append(leaf);leaf.append(art);
 card.onclick=async()=>{
  if(busy)return;
  if(still.matches)return show(i);
  busy=true;
  await window.grandDoor(poster,art,rooms[i],card.querySelector('b').textContent,()=>show(i));busy=false
 }
});

dialog.insertAdjacentHTML('beforeend',doors);
const next=document.createElement('button');next.id='nextRoom';next.textContent='Open the next door';
dialog.querySelector('.details').append(next);
async function through(then){
 if(busy)return;busy=true;
 dialog.classList.add('shut');await wait(470);then();await wait(80);dialog.classList.remove('shut');busy=false
}
next.onclick=()=>through(()=>show((current+1)%cards.length));
close.textContent='Leave room';
const leave=()=>through(()=>{dialog.close();dialog.classList.remove('shut')});
close.onclick=leave;
dialog.addEventListener('cancel',e=>{e.preventDefault();leave()});

})();
