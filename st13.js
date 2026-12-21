/* المتجر: صفحة المنتج */
(function(){
const B='https://gbdojrwoqimohxbymifw.supabase.co/storage/v1/object/public/img/';
const dc=x=>x.sale&&x.old>x.price?Math.round((1-x.price/x.old)*100):0;
const pr=x=>`<div class="rp"><b>${m(x.price)} ج</b>${dc(x)?` <s>${m(x.old)}</s>`:''}${x.unit=='k'?' / كيلو':''}</div>`;
window.pdx=()=>{const v=document.getElementById('pd2');if(v)v.remove()};
window.pdo=i=>{
 const x=items()[i];if(!x)return;
 const o=opts(x),ok=o.some(z=>z.ok);
 let v=document.getElementById('pd2');
 if(!v){v=document.createElement('div');v.id='pd2';v.className='ov';v.style.zIndex=7;document.body.appendChild(v)}
 v.innerHTML=`<button class="sec" style="width:auto;padding:8px 16px" onclick="pdx()">✕ رجوع</button><div class="ri" style="max-width:360px;margin:10px auto"><img src="${B}${x.id}.jpg" onerror="this.remove()"></div><h1 style="font-size:20px">${esc(x.name)}</h1><div style="text-align:center;font-size:20px">${pr(x)}</div>${x.bq?`<div style="color:#b91c1c;font-weight:700;text-align:center;margin:6px 0">🔥 ${x.bq} ${x.unit=='k'?'كجم':'قطع'} بـ ${m(x.bp)} ج</div>`:''}${ok?(o.length>1?`<select id="u${i}">${o.map((z,j)=>`<option value="${j}" ${z.ok?'':'disabled'}>${esc(z.name)} — ${m(z.price)} ج${z.ok?'':' (غير متاح)'}</option>`).join('')}</select>`:'')+`<button onclick="add(${i});pdx()">أضف للسلة +</button>`:'<p class="out" style="text-align:center">غير متاح حالياً</p>'}`;
};
})();
