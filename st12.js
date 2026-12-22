/* المتجر: صفحات منفصلة + شريط سفلي + الأكثر مبيعاً أولاً */
(function(){
const B='https://gbdojrwoqimohxbymifw.supabase.co/storage/v1/object/public/img/';
let pg=localStorage.pgx||'home',BX=null,fb=0;
const P=[['home','🏠','الرئيسية'],['best','⭐','الأكثر مبيعاً'],['off','🔥','العروض'],['me','👤','حسابي']];
if(!P.some(z=>z[0]==pg))pg='home';
const dc=x=>x.sale&&x.old>x.price?Math.round((1-x.price/x.old)*100):0;
const pr=x=>`<div class="rp"><b>${m(x.price)} ج</b>${dc(x)?` <s>${m(x.old)}</s>`:''}${x.unit=='k'?' / كيلو':''}</div>`;
const prc=x=>x.bq?`<div class="rp" style="color:#b91c1c"><b>🔥 ${x.bq} ${x.unit=='k'?'كجم':'قطع'} بـ ${m(x.bp)} ج</b></div>`:pr(x);
function card(x){
 const i=items().indexOf(x),o=opts(x),ok=o.some(z=>z.ok);
 return `<div class="rc" onclick="pdo(${i})"><div class="ri"><img loading="lazy" src="${B}${x.id}.jpg" onerror="this.remove()">${dc(x)?`<span class="rb">-${dc(x)}%</span>`:''}${ok&&o.length==1?`<button class="ra" onclick="event.stopPropagation();${x.bq?'addOffer':'add'}(${i})">+</button>`:''}</div><div class="rn">${esc(x.name)}</div>${ok?prc(x):'<div class="out">غير متاح</div>'}</div>`;
}
const grid=L=>'<div class="gr">'+L.map(card).join('')+'</div>';
const hd=t=>`<h2 style="font-size:18px;margin:10px 2px 0">${t}</h2>`;
const row=(t,L,j)=>`<div class="rw"><div class="rh"><b>${t}</b><a href="#" onclick="cat=CT[${j}];render();return false">عرض الكل ›</a></div><div class="rs">${L.map(card).join('')}</div></div>`;
function srt(a){const M={};(BX||[]).forEach((id,j)=>M[id]=j);const r=x=>x.id in M?M[x.id]:1e5;return a.map((x,k)=>[x,k]).sort((p,q)=>r(p[0])-r(q[0])||p[1]-q[1]).map(z=>z[0])}
function nav(){
 let n=document.getElementById('nv');
 if(!n){n=document.createElement('div');n.id='nv';n.className='nv';document.body.appendChild(n)}
 n.innerHTML=P.map(p=>`<a href="#" class="${pg==p[0]?'on':''}" onclick="goPg('${p[0]}');return false"><b>${p[1]}</b>${p[2]}</a>`).join('');
}
window.goPg=x=>{pg=x;try{localStorage.pgx=x}catch(e){}cat='';q='';if(window.meReset)meReset();render();scrollTo(0,0)};
const l0=list;
list=function(){
 l0();
 const l=document.getElementById('l');if(!l)return;
 const t=q.trim().toLowerCase(),it=items(),cb=l.querySelector('.cbx');
 let h='';
 if(pg=='me')h=window.meHtml?meHtml():'';
 else if(t||cat){const L=srt(it.filter(x=>(!cat||(x.cat||'أخرى')==cat)&&(!t||(x.name||'').toLowerCase().includes(t))));h=L.length?grid(L):'<p class="mu" style="text-align:center">مفيش أصناف</p>'}
 else if(pg=='best'){const M=new Set(BX||[]),L=srt(it.filter(x=>M.has(x.id)&&x.ok));h=hd('⭐ الأكثر مبيعاً')+(L.length?grid(L):'<p class="mu" style="text-align:center">'+(BX?'لسه مفيش أصناف':'جاري التحميل…')+'</p>')}
 else if(pg=='off'){const L=it.filter(x=>x.offer);h=hd('🔥 العروض')+(L.length?grid(L):'<p class="mu" style="text-align:center">مفيش عروض دلوقتي</p>')}
 else CT.forEach((c,j)=>{const L=srt(it.filter(x=>(x.cat||'أخرى')==c));if(L.length)h+=row(esc(c),L,j)});
 l.innerHTML=h||'<p class="mu" style="text-align:center">مفيش أصناف</p>';
 if(cb&&pg=='off'&&!t&&!cat)l.prepend(cb);
};
const r0=render;
render=function(){
 r0();
 const a=document.getElementById('a'),ch=a.querySelector('.ch'),ip=a.querySelector('input');
 if(ch&&pg!='home')ch.style.display='none';
 if(ip&&pg=='me')ip.style.display='none';
 nav();
 if(!fb){fb=1;sb.rpc('p_best').then(r=>{BX=r&&Array.isArray(r.data)?r.data:[];list()},()=>{BX=[];list()})}
};
})();
