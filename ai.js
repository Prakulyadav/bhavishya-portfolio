(()=>{
const sec=document.getElementById('ai'),rough=sec.querySelector('.rough'),list=sec.querySelector('dl'),go=sec.querySelector('#improve'),tabs=[...sec.querySelectorAll('.tabs button')];
const keys=['Role','Context','Task','Rules','Check'];
const set=[
['“Make me a website.”','A web designer for small stores.','A streetwear brand selling oversized tees to young shoppers.','Plan a home page that leads to choosing a size.','Mobile first. One main button. No filler text.','List anything you had to assume.'],
['“Write an ad.”','A search ads copywriter.','A local service that wants phone enquiries.','Write 5 headlines and 2 descriptions.','Headlines under 30 characters. No unproven claims.','Match each line to the landing page.'],
['“Make a voice assistant.”','A Python developer.','A desktop helper that hears English and replies in Hindi.','Design the flow from wake word to action.','Ask before risky actions. Handle misheard words.','Give a test phrase for every command.']];
let n=0;
function show(i){n=i;rough.textContent=set[i][0];list.innerHTML='';go.textContent='Rewrite the prompt';tabs.forEach((t,k)=>t.setAttribute('aria-pressed',k===i))}
tabs.forEach((t,i)=>t.onclick=()=>show(i));
go.onclick=()=>{list.innerHTML=keys.map((k,i)=>`<div style="--n:${i}"><dt class="s">${k}</dt><dd>${set[n][i+1]}</dd></div>`).join('');go.textContent='Show it again'};
show(0)
})();
