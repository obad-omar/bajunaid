const push=(event,extra)=>window.dataLayer.push({event,...extra});
document.addEventListener('click',e=>{const a=e.target.closest('[data-ev]');a&&push('contact_'+a.dataset.ev,{page:location.pathname});const d=document.querySelector('.menu');if(d.open&&(!d.contains(e.target)||e.target.closest('nav')))d.open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelector('.menu').open=false});
const f=document.getElementById('f');
f&&f.addEventListener('submit',e=>{e.preventDefault();const m=[...f.querySelectorAll('label')].map(l=>{const v=l.querySelector('input,select,textarea').value.trim();return v&&l.firstChild.textContent+': '+v}).filter(Boolean).join('\n');push('quote_form',{page:location.pathname});window.open('https://wa.me/'+f.dataset.wa+'?text='+encodeURIComponent(m),'_blank','noopener')});
const s=document.querySelector('.slides');
if(s){const it=[...s.children],nv=document.createElement('div');nv.className='dots';let i=0,tm;const go=n=>{it[i].classList.remove('on');bs[i].removeAttribute('aria-current');i=n%it.length;it[i].classList.add('on');bs[i].setAttribute('aria-current','true')};
const bs=it.map((_,k)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',s.dataset.n+' '+(k+1));b.onclick=()=>{clearInterval(tm);go(k)};nv.append(b);return b});s.append(nv);go(0);
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)tm=setInterval(()=>go(i+1),5000)}
