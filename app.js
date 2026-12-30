const push=(event,extra)=>window.dataLayer.push({event,...extra});
document.addEventListener('click',e=>{const a=e.target.closest('[data-ev]');a&&push('contact_'+a.dataset.ev,{page:location.pathname});const d=document.querySelector('.menu');if(d.open&&(!d.contains(e.target)||e.target.closest('nav')))d.open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelector('.menu').open=false});
const f=document.getElementById('f');
f&&f.addEventListener('submit',e=>{e.preventDefault();const m=[...f.querySelectorAll('label')].map(l=>{const v=l.querySelector('input,select,textarea').value.trim();return v&&l.firstChild.textContent+': '+v}).filter(Boolean).join('\n');push('quote_form',{page:location.pathname});window.open('https://wa.me/'+f.dataset.wa+'?text='+encodeURIComponent(m),'_blank','noopener')});
const s=document.querySelector('.slides');
if(s){const it=[...s.children],nv=document.createElement('div');nv.className='dots';let i=0,tm;const go=n=>{it[i].classList.remove('on');bs[i].removeAttribute('aria-current');i=n%it.length;it[i].classList.add('on');bs[i].setAttribute('aria-current','true')};
const bs=it.map((_,k)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',s.dataset.n+' '+(k+1));b.onclick=()=>{clearInterval(tm);go(k)};nv.append(b);return b});s.append(nv);go(0);
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)tm=setInterval(()=>go(i+1),5000)}
// تمرير صور المشاريع: بالإصبع، بالأسهم، أو من الصور الصغيرة، ويتحرك لحاله لين يلمسه الزائر
document.querySelectorAll('.show').forEach(s=>{const tr=s.querySelector('.track'),it=[...tr.children],st=s.querySelector('.strip'),bs=[...st.children],n=s.querySelector('.cnt');let k=0,tm,off=0;
const go=i=>tr.scrollTo({left:it[(i+it.length)%it.length].offsetLeft,behavior:i<0||i>=it.length?'instant':'smooth'}),stop=()=>{off=1;clearInterval(tm)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;k=it.indexOf(e.target);n.textContent=k+1+' / '+it.length;bs.forEach((b,i)=>i===k?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));const b=bs[k];st.scrollTo({left:b.offsetLeft-(st.clientWidth-b.offsetWidth)/2,behavior:'smooth'})}),{root:tr,threshold:.6});it.forEach(x=>io.observe(x));
s.querySelector('.pv').onclick=()=>go(k-1);s.querySelector('.nx').onclick=()=>go(k+1);bs.forEach((b,i)=>b.onclick=()=>go(i));
['pointerdown','wheel','focusin'].forEach(e=>s.addEventListener(e,stop,{passive:true}));
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)new IntersectionObserver(e=>{clearInterval(tm);if(e[0].isIntersecting&&!off)tm=setInterval(()=>s.matches(':hover')||go(k+1),3800)},{threshold:.5}).observe(tr)});
// عرض ملء الشاشة
const lb=document.querySelector('.lb');
if(lb){const as=[...document.querySelectorAll('.pj a')],tr=lb.querySelector('.tr'),n=lb.querySelector('p');let k=0;
as.forEach((a,i)=>{const d=document.createElement('div'),m=new Image();m.alt=a.firstElementChild.alt;m.loading='lazy';m.src=a.href;d.append(m);tr.append(d);a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey)return;e.preventDefault();lb.showModal();go(i,'instant')})});
const go=(i,b)=>{k=(i+as.length)%as.length;tr.children[k].scrollIntoView({behavior:b||'smooth',inline:'center',block:'nearest'});n.textContent=k+1+' / '+as.length};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){k=[...tr.children].indexOf(e.target);n.textContent=k+1+' / '+as.length}}),{root:tr,threshold:.6});[...tr.children].forEach(d=>io.observe(d));
lb.querySelector('.x').onclick=()=>lb.close();lb.querySelector('.pv').onclick=()=>go(k-1);lb.querySelector('.nx').onclick=()=>go(k+1);
const rtl=document.dir==='rtl';lb.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();go(k+(rtl?1:-1))}if(e.key==='ArrowRight'){e.preventDefault();go(k+(rtl?-1:1))}});tr.addEventListener('click',e=>{if(e.target.tagName!=='IMG')lb.close()})}
