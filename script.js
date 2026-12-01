document.documentElement.classList.add('js');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const sections = document.querySelectorAll('.reveal');
if('IntersectionObserver' in window && !reduced){
  const reveal = new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{if(isIntersecting){target.classList.add('shown');reveal.unobserve(target);}}),{threshold:.08});
  sections.forEach(section=>reveal.observe(section));
}else sections.forEach(section=>section.classList.add('shown'));
const menuButton=document.querySelector('.menu-toggle'), nav=document.querySelector('#navigation');
function closeMenu(){nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.querySelector('.sr-only').textContent='Open navigation';}
menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.querySelector('.sr-only').textContent=open?'Close navigation':'Open navigation';});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menuButton.focus();}});
const filters=document.querySelectorAll('.filter'),cards=document.querySelectorAll('.skill-card');
filters.forEach(button=>button.addEventListener('click',()=>{
  const filter=button.dataset.filter;
  filters.forEach(item=>{const active=item===button;item.classList.toggle('active',active);item.setAttribute('aria-pressed',String(active));});
  cards.forEach(card=>{card.hidden=filter!=='all'&&card.dataset.category!==filter;if(!card.hidden&&!reduced&&card.animate)card.animate([{opacity:.45,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:230,easing:'ease-out'});});
  const visible=[...cards].filter(card=>!card.hidden).length; document.querySelector('#skillCount').textContent=visible+' '+(visible===1?'area':'areas'); document.querySelector('#skillGrid').dataset.visible=String(visible);
}));
const navLinks=[...nav.querySelectorAll('a')];const targets=navLinks.map(a=>document.querySelector(a.getAttribute('href')));
function updateNav(){let current=-1;const cutoff=innerHeight*.4;targets.forEach((target,i)=>{if(target.getBoundingClientRect().top<=cutoff)current=i;});navLinks.forEach((link,i)=>{link.classList.toggle('current',i===current);if(i===current)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});}
let ticking=false;addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(()=>{updateNav();ticking=false;});ticking=true;}},{passive:true});updateNav();
document.querySelector('#year').textContent=new Date().getFullYear();
