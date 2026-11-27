'use strict';
const menu=document.getElementById('menu'), nav=document.getElementById('nav');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
const filters=[...document.querySelectorAll('[data-filter]')];
filters.forEach(btn=>btn.addEventListener('click',()=>{filters.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));document.querySelectorAll('[data-category]').forEach(card=>{card.hidden=btn.dataset.filter!=='all'&&btn.dataset.filter!==card.dataset.category;});}));
let count=0;const profile=window.ASHRAF_PROFILE||{};
document.querySelectorAll('[data-contact]').forEach(a=>{const key=a.dataset.contact,value=String(profile[key]||'').trim();if(!value)return;if(key==='email'){if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))return;a.href='mailto:'+value;}else{try{const url=new URL(value);if(url.protocol!=='https:')return;a.href=url.href;a.target='_blank';a.rel='noopener noreferrer';}catch{return;}}a.hidden=false;count++;});
if(count)document.getElementById('contact-empty').hidden=true;
