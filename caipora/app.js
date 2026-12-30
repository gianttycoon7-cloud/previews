(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const C=Object.fromEntries(CAT.map(p=>[p.id,p])),gbp=n=>'£'+(n%1?n.toFixed(2):n),pp=u=>window.__pic?__pic(u):u,sm=u=>pp(u.replace('.webp','-s.webp')),FREE=200;
const X='<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';
let mem=[];const get=()=>{try{return JSON.parse(localStorage.getItem('caipora-bag')||'[]')}catch(e){try{return parent.__bag||mem}catch(x){return mem}}},set=b=>{mem=b;try{localStorage.setItem('caipora-bag',JSON.stringify(b))}catch(e){try{parent.__bag=b}catch(x){}}paint()};
let last=null;
const close=()=>{$$('.drawer.open').forEach(d=>{d.classList.remove('open');d.inert=true;d.setAttribute('aria-hidden','true')});document.body.classList.remove('lock');last&&last.focus&&last.focus();last=null};
const open=id=>{const l=last||document.activeElement;$$('.drawer.open').forEach(d=>{d.classList.remove('open');d.inert=true});const d=$('#'+id);d.inert=false;d.setAttribute('aria-hidden','false');d.classList.add('open');document.body.classList.add('lock');last=l;const f=$('input',d)||$('button',d);setTimeout(()=>f&&f.focus({preventScroll:true}),60)};
let tt;const toast=m=>{const t=$('.toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),3200)};
const add=(id,vi,s,q=1,quiet)=>{const b=get(),k=[id,vi,s].join('|'),e=b.find(x=>x.k===k);e?e.q+=q:b.push({k,id,vi,s,q});set(b);if(!quiet)open('bag')};
const rows=b=>b.map(x=>{const p=C[x.id],v=p.v[x.vi];return `<li><a href="product-${p.id}.html"><img src="${sm(v.i[0])}" alt="" width="90" height="112"></a><div><a href="product-${p.id}.html"><b>${p.t}</b></a><span>${v.n}, ${x.s}</span><div class="qt"><button type="button" data-q="-1" data-k="${x.k}" aria-label="One less">−</button><i>${x.q}</i><button type="button" data-q="1" data-k="${x.k}" aria-label="One more">+</button></div></div><div class="r"><b>${gbp(p.p*x.q)}</b><button type="button" class="rm" data-rm="${x.k}">Remove</button></div></li>`}).join('');
const paint=()=>{const b=get().filter(x=>C[x.id]),n=b.reduce((a,x)=>a+x.q,0),t=b.reduce((a,x)=>a+x.q*C[x.id].p,0),left=FREE-t;
 $$('.cnt').forEach(c=>{c.textContent=n;c.hidden=!n});
 const bar=`<div class="fs"><p>${left>0?`<b>${gbp(+left.toFixed(2))}</b> away from free delivery`:'<b>Your delivery is free</b>'}</p><i style="--w:${Math.min(1,t/FREE)}"></i></div>`;
 const sug=CAT.filter(p=>!p.so&&!b.some(x=>x.id===p.id)&&p.p<=46&&p.v[0].s.length===1).slice(0,2);
 const sum=`<div class="sum"><p><span>Subtotal</span><b>${gbp(+t.toFixed(2))}</b></p><p><span>UK delivery</span><b>${left>0?'£3.50':'Free'}</b></p><button type="button" class="btn buy big" data-co>Check out</button>`;
 const empty=`<div class="emp"><p>Nothing in here yet.</p><a class="btn dark" href="shop.html">Shop everything</a></div>`;
 const sg=`<div class="sg2"><h3>Easy to add</h3>${sug.map(p=>`<div><img src="${sm(p.v[0].i[0])}" alt="" width="64" height="80"><span>${p.t}<b>${gbp(p.p)}</b></span><button type="button" class="btn line" data-qa="${p.id}">Add</button></div>`).join('')}</div>`;
 const bb=$('.bag-body');if(bb)bb.innerHTML=n?`${bar}<ul class="bl">${rows(b)}</ul>${sg}${sum}<a class="btn line" href="bag.html">View full bag</a></div>`:empty;
 const bf=$('.bag-full');if(bf)bf.innerHTML=n?`<div>${bar}<ul class="bl">${rows(b)}</ul></div><div>${sum}</div>${sg}</div>`:empty;};
// product state
const pd=$('.pd');let st=pd&&{p:C[pd.dataset.pid],vi:0,s:null,side:0};
const sizes=(p,vi,cur)=>p.v[vi].s.map(s=>{const off=s[0]==='-',n=off?s.slice(1):s;return `<button type="button" class="sz${off?' off':''}${n===cur?' on':''}" data-s="${n}"${off?' data-off':''} ${off?`aria-label="${n}, sold out, tell me when it is back"`:''}>${n}</button>`}).join('');
const one=v=>v.s.length===1&&v.s[0][0]!=='-'?v.s[0]:null;
const gal=()=>{const v=st.p.v[st.vi],im=[...v.i];if(st.side&&im.length>1)im.unshift(...im.splice(1,1));$('.gal-m').innerHTML=im.map((u,n)=>`<button type="button" class="gi" data-z="${pp(u)}"><img src="${pp(u)}" alt="${st.p.t}, view ${n+1}" width="1100" height="1375"></button>`).join('');$('.gal-m').scrollTo({left:0});$('.gal-d').innerHTML=im.map((_,n)=>`<i class="${n?'':'on'}"></i>`).join('')};
const draw=()=>{const v=st.p.v[st.vi];$('.szs').innerHTML=sizes(st.p,st.vi,st.s);$('[data-sn]').textContent=st.s||(st.p.so?'sold out':'choose one');$('[data-cn]').textContent=v.n+(v.f?', turns to '+v.f.toLowerCase():'');$$('.sw').forEach((b,i)=>b.classList.toggle('on',i===st.vi));$('[data-sv]').textContent=gbp(st.p.p)+', '+v.n+(st.s?', '+st.s:'');$('.stk img').src=sm(v.i[0])};
const buy=()=>{if(st.p.so)return toast('We would email you as soon as it is back.');if(!st.s){$('.szs').classList.remove('nudge');void $('.szs').offsetWidth;$('.szs').classList.add('nudge');$('.szs').scrollIntoView({block:'center',behavior:'smooth'});return toast('Choose a size first.')}add(st.p.id,st.vi,st.s)};
const bund=()=>{const c=$$('[data-bid]:checked'),t=c.reduce((a,x)=>a+ +x.dataset.bp,0);if(!$('[data-bt]'))return;$('[data-bt]').textContent=gbp(+t.toFixed(2));$('[data-bs]').textContent=t>=FREE?'Free UK delivery included':'';$('[data-bundle]').textContent=c.length>1?`Add ${c.length} pieces to bag`:'Add to bag';$('[data-bundle]').disabled=!c.length};
if(st){st.s=one(st.p.v[0]);draw();bund();
 $('.gal-m').addEventListener('scroll',e=>{const g=e.currentTarget,n=Math.round(g.scrollLeft/g.clientWidth);$$('.gal-d i').forEach((d,i)=>d.classList.toggle('on',i===n))},{passive:true});
 new IntersectionObserver(([e])=>$('.stk').classList.toggle('on',!e.isIntersecting&&e.boundingClientRect.top<0)).observe($('.buy-r'));}
// quick add
const quick=(id,vi=0)=>{const p=C[id];if(p.so)return toast('We would email you as soon as it is back.');const s=one(p.v[vi]);if(p.v.length===1&&s)return add(id,0,s);
 $('.q-body').innerHTML=`<div class="qb" data-id="${id}" data-vi="${vi}"><img src="${pp(p.v[vi].i[0])}" alt="" width="400" height="500"><h3>${p.t}</h3><p>${p.d}, ${gbp(p.p)}</p><div class="sws">${p.v.length>1?p.v.map((v,i)=>`<button type="button" class="sw${i===vi?' on':''}" data-qv="${i}" aria-label="${v.n}"><img src="${sm(v.i[0])}" alt="" width="560" height="700"></button>`).join(''):''}</div><p class="ql">${p.v[vi].n}. Choose a size to add it.</p><div class="szs">${sizes(p,vi)}</div><a class="btn line" href="product-${id}.html">See full details</a></div>`;if(!$('#quick').classList.contains('open'))open('quick')};
// filters
const F={ty:'',c:'',d:''};const grid=$('[data-grid]');const cards=grid?$$('.card',grid):[];const orig=[...cards];
const filter=()=>{let n=0;cards.forEach(c=>{const ok=(!F.ty||c.dataset.ty===F.ty)&&(!F.d||c.dataset.d===F.d)&&(!F.c||c.dataset.c.split(' ').includes(F.c));c.hidden=!ok;n+=ok;if(ok&&F.c){const p=C[c.dataset.id],i=p.v.findIndex(v=>v.g===F.c);const d=$$('.dot',c)[i];d&&dot(d)}});const any=F.ty||F.c||F.d;$('[data-n]').textContent=n;$('.none').hidden=!!n;$$('.clr').forEach(b=>b.hidden=!any);const ed=$('.ed',grid);if(ed)ed.hidden=!!any;
 $$('.chip').forEach(b=>{const on=b.dataset.v===F.ty;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});$$('.cdots .dot').forEach(b=>{const on=b.dataset.v===F.c;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});const s=$('select[data-f]');if(s)s.value=F.d};
const dot=d=>{const c=d.closest('.card');$$('.dot',c).forEach(x=>x.classList.toggle('on',x===d));$('img.a',c).src=d.dataset.a;$('img.b',c).src=d.dataset.b};
const sl=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-');
const hash=()=>{if(!grid)return;const h=(window.__hash||location.hash||'').replace('#','');if(!h)return;if(h.startsWith('colour-'))F.c=h.slice(7);else{const b=$$('.chip').find(x=>sl(x.dataset.v)===h);if(b){F.ty=b.dataset.v;F.c=''}}filter()};
addEventListener('hashchange',hash);hash();
if(pd){const m=/^#?v(\d)$/.exec(window.__hash||location.hash||'');setTimeout(()=>m&&$$('.pd .sw')[+m[1]]?.click())}
// map + designers + finder
const pickM=i=>$$('.map [data-m]').forEach(e=>e.classList.toggle('on',e.dataset.m===String(i)));
$$('.des-l a').forEach(a=>['mouseenter','focus'].forEach(ev=>a.addEventListener(ev,()=>{$$('.des-l a').forEach(x=>x.classList.toggle('on',x===a));$$('.des-p img').forEach((m,i)=>m.classList.toggle('on',i==a.dataset.di))})));
$$('[data-hl]').forEach(e=>['mouseenter','focus','click'].forEach(ev=>e.addEventListener(ev,()=>$$('[data-hl]').forEach(x=>x.classList.toggle('on',x.dataset.hl===e.dataset.hl)))));
document.addEventListener('click',e=>{const t=s=>e.target.closest(s);let b;
 if(b=t('[data-open]'))return open(b.dataset.open);
 if(t('[data-close]'))return close();
 if(b=t('.card .dot'))return dot(b);
 if(b=t('[data-quick]')){const c=b.closest('.card'),i=c?Math.max(0,$$('.dot',c).findIndex(x=>x.classList.contains('on'))):0;last=b;return quick(b.dataset.quick,i)}
 if(b=t('[data-qv]')){const q=b.closest('.qb');return quick(q.dataset.id,+b.dataset.qv)}
 if(b=t('.sz')){if(b.hasAttribute('data-off'))return toast('Sold out for now. We would email you when '+b.dataset.s+' is back.');const q=b.closest('.qb');if(q)return add(q.dataset.id,+q.dataset.vi,b.dataset.s);st.s=b.dataset.s;return draw()}
 if(b=t('.pd .sw')){st.vi=+b.dataset.vi;st.side=0;const a=st.p.v[st.vi].s;if(!a.includes(st.s))st.s=one(st.p.v[st.vi]);gal();return draw()}
 if(b=t('[data-pflip]')){st.side^=1;gal();const g=$('.gi');g.classList.add('turn');$('span',b).textContent=st.side?'Back to the first side':'See the other side';return}
 if(b=t('.gi')){const z=document.createElement('div');z.className='zoom';z.innerHTML=`<button class="ib" type="button" aria-label="Close photo">${X}</button><img src="${b.dataset.z}" alt="">`;z.onclick=()=>z.remove();document.body.append(z);$('button',z).focus();return}
 if(t('[data-add]')||t('[data-add2]'))return buy();
 if(b=t('[data-bundle]')){let miss=0;$$('[data-bid]:checked').forEach(x=>{const p=C[x.dataset.bid],me=p.id===st.p.id,vi=me?st.vi:0,avail=p.v[vi].s.filter(s=>s[0]!=='-'),s=me&&st.s||(avail.includes(st.s)?st.s:one(p.v[vi])||(avail.includes('M')?'M':avail[0]));if(!me&&avail.length>1||me&&!st.s)miss=1;add(p.id,vi,s,1,true)});open('bag');if(miss)toast('Check the sizes in your bag before you pay.');return}
 if(b=t('[data-look]')){b.dataset.look.split(',').forEach(x=>{const[i,v,s]=x.split(':');add(i,+v,s,1,true)});return open('bag')}
 if(b=t('[data-qa]')){const p=C[b.dataset.qa];return add(p.id,0,one(p.v[0]),1,true)}
 if(b=t('[data-q]')){const g=get(),x=g.find(y=>y.k===b.dataset.k);x.q+=+b.dataset.q;return set(g.filter(y=>y.q>0))}
 if(b=t('[data-rm]'))return set(get().filter(y=>y.k!==b.dataset.rm));
 if(t('[data-co]'))return toast('Checkout opens here on the live Shopify store.');
 if(b=t('.chip')){F.ty=b.dataset.v;return filter()}
 if(b=t('.cdots .dot')){F.c=F.c===b.dataset.v?'':b.dataset.v;return filter()}
 if(t('[data-clear]')){F.ty=F.c=F.d='';return filter()}
 if(b=t('.map .pl')||t('.pin')){pickM(b.dataset.m);return}
 if(b=t('[data-flip]')){const f=$('.flip'),s=f.dataset.side==='a'?'b':'a';f.dataset.side=s;$('span',b).textContent=s==='a'?'Turn it inside out':'Turn it back to lilac';return}
 if(b=t('[data-u]')){const s=b.closest('.st');$$('[data-u]',s).forEach(x=>x.classList.toggle('on',x===b));$$('td[data-cm]',s).forEach(c=>c.textContent=c.dataset[b.dataset.u]);return}
});
document.addEventListener('change',e=>{const t=e.target;if(t.matches('select[data-f]')){F.d=t.value;filter()}if(t.matches('[data-sort]')){const v=t.value,l=v?[...cards].sort((a,b)=>(v==='lo'?1:-1)*(a.dataset.p-b.dataset.p)):orig,ed=$('.ed',grid);l.forEach(c=>grid.append(c));if(ed)grid.insertBefore(ed,$$('.card',grid)[6]||null)}if(t.matches('[data-bid]'))bund()});
if(grid&&$('.ed',grid)&&cards[6])grid.insertBefore($('.ed',grid),cards[6]);
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target;if(f.matches('.fin')){const k=SIZE[f.dataset.k],v=['b','w','h'].map(n=>parseFloat(f[n].value)),o=$('.fin-r',f);const has=v.filter(x=>x>0);if(!has.length){o.textContent='Add at least one measurement.';return}
  if(v.some(x=>x&&(x<50||x>150))){o.textContent='Check your numbers. They should be in cm.';return}
  let m=0,over=false;v.forEach((x,j)=>{if(!x)return;let i=k.findIndex(r=>x<=r[j+2][1]);if(i<0){i=k.length-1;over=true}m=Math.max(m,i)});
  $$('tr[data-s]').forEach(r=>r.classList.remove('hit'));if(over){o.innerHTML='Your measurements are above this chart. Write to us and we will suggest a piece.';return}
  const s=k[m][0];$$('tr[data-s="'+s+'"]',f.closest('.size-g')).forEach(r=>r.classList.add('hit'));o.innerHTML=`Your size is <b>${s}</b>, UK ${k[m][1]}.`;
  if(st){if(st.p.v[st.vi].s.includes(s)){st.s=s;draw();o.innerHTML+=' We have picked it for you.'}else o.innerHTML+=' It is not in stock in this colour.'}return}
 if(f.dataset.demo){toast(f.dataset.demo);f.reset()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const z=$('.zoom');z?z.remove():close()}
 if(e.key==='Tab'){const d=$('.drawer.open');if(!d)return;const f=$$('a[href],button,input,select,summary',d).filter(x=>x.offsetParent);if(!f.length)return;if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===f.at(-1)){e.preventDefault();f[0].focus()}}});
const q=$('#q'),find=()=>{const v=q.value.trim().toLowerCase(),w=v.split(/\s+/);const vm=p=>{let b=[0,0];p.v.forEach((x,i)=>{const h=(x.n+' '+x.g).toLowerCase(),n=w.filter(k=>k.length>2&&h.includes(k)).length;if(v&&n>b[1])b=[i,n]});return b};const r=(v?CAT.filter(p=>{const h=(p.t+' '+p.d+' '+p.ty+' '+p.cat+' '+p.v.map(x=>x.n+' '+x.g+' '+(x.f||'')).join(' ')).toLowerCase();return w.every(x=>h.includes(x))}).map(p=>[p,vm(p)]).sort((a,b)=>b[1][1]-a[1][1]).map(a=>a[0]):['ines-bikini','artisanal-crochet-duster','bag-mulan','one-shoulder-swimsuit','kayapo-canvas-print'].map(i=>C[i])).slice(0,5);
 $('.sr-r').innerHTML=`<p>${v?(r.length?'Best matches':'No match. Try a colour, a designer or a type.'):'Start here'}</p><div>${r.map(p=>`<a href="product-${p.id}.html${vm(p)[0]?'#v'+vm(p)[0]:''}"><img src="${sm(p.v[vm(p)[0]].i[0])}" alt="" width="560" height="700"><b>${p.t}</b><span>${gbp(p.p)}</span></a>`).join('')}</div>`};
q.addEventListener('input',find);find();paint();
})();
