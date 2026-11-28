/* فحص شامل للمتجر والكاشير (قراءة فقط) */
(function(){
const TB=['p_items','p_costs','p_units','p_customers','p_invoices','p_cogs','p_expenses','p_settings','p_pending','p_sup_tx','p_audit','p_purchases','p_orders','p_shifts','p_suppliers','p_combos','p_cust_tx'];
const ST=['p_catalog','p_img_list','p_sales','p_combos_list','p_disc','p_best'];
const PR=['p_best_pos','p_cust_cnt','p_is_cashier','p_cashier_list'];
const PV=['p_invoices','p_customers','p_costs','p_pending','p_settings','p_orders','p_audit'];
let out=[];
const em=e=>String((e&&e.message)||e||'').slice(0,90);
async function fx(u){try{const r=await fetch(u,{cache:'no-store'});return r.ok}catch(e){return false}}
async function run(add){
 const an=supabase.createClient(U,K,{auth:{persistSession:false,autoRefreshToken:false,storageKey:'fh'}});
 const L=(l,t,m)=>add(l,t,m);
 let src=[...document.scripts].map(s=>s.src).filter(s=>s.startsWith(location.origin));
 try{const h=await (await fetch('store.html',{cache:'no-store'})).text();h.replace(/src="([^"]+\.js)"/g,(a,b)=>{src.push(new URL(b,location.href).href)})}catch(e){L('bad','store.html مش بيتحمل')}
 const miss=[];for(const s of [...new Set(src)])if(!await fx(s))miss.push(s.split('/').pop().split('?')[0]);
 L(miss.length?'bad':'ok','ملفات الكاشير والمتجر',miss.length?'ناقصة على GitHub: '+miss.join(' '):src.length+' ملف موجود');
 let cat=null;
 for(const f of ST){const r=await an.rpc(f);if(r.error)L('bad','المتجر (زبون) '+f,em(r.error));else{if(f=='p_catalog')cat=r.data;L('ok','المتجر (زبون) '+f,Array.isArray(r.data)?r.data.length+' عنصر':'شغال')}}
 for(const t of TB){const r=await sb.from(t).select('*',{count:'exact',head:true});L(r.error?'bad':'ok','جدول '+t,r.error?em(r.error):r.count+' صف')}
 for(const f of PR){const r=await sb.rpc(f);L(r.error?'bad':'ok','دالة '+f,r.error?em(r.error):'شغالة')}
 const c=await sb.from('p_customers').select('trusted').limit(1);L(c.error?'bad':'ok','عمود موثوق',c.error?em(c.error):'موجود');
 for(const t of PV){const r=await an.from(t).select('*').limit(1);L(!r.error&&r.data&&r.data.length?'bad':'ok','أمان '+t+' للزبون',!r.error&&r.data&&r.data.length?'الزبون يقدر يقرا بيانات!':'مقفول')}
 for(const f of (window.FHX||[]))try{await f(L,cat)}catch(e){L('bad','فحص إضافي',em(e))}
 L(QRX.make(QRX.url())?'ok':'bad','كود QR','بيتولد');
}
window.fhShow=()=>{
 out=[];const d=document.createElement('div');
 d.style.cssText='position:fixed;inset:0;background:#fff;z-index:99;overflow:auto;padding:12px';
 d.innerHTML='<h2>فحص شامل</h2><div id="fhl"></div><p id="fhs" class="mu">شغال…</p><button id="fhc" class="sec">نسخ التقرير</button><button id="fhx">إغلاق</button>';
 document.body.appendChild(d);
 $('#fhx').onclick=()=>d.remove();
 $('#fhc').onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(out.join('\n'));alert('اتنسخ')};
 const add=(t,l,m)=>{out.push((t=='ok'?'✓ ':t=='warn'?'⚠ ':'✗ ')+l+' - '+(m||''));$('#fhl').insertAdjacentHTML('beforeend',`<div class="it"><span>${t=='ok'?'✓':t=='warn'?'⚠️':'✗'} ${esc(l)}<br><span class="${t=='ok'?'mu':'e'}">${esc(m||'')}</span></span></div>`)};
 run(add).then(()=>{const b=out.filter(x=>x[0]=='✗').length,w=out.filter(x=>x[0]=='⚠').length;$('#fhs').textContent='خلص: '+b+' مشكلة، '+w+' تنبيه'}).catch(e=>{$('#fhs').textContent='وقف: '+em(e)});
};
const U0=vSet;
vSet=function(){return U0()+(O()?'<div class="c"><b>فحص شامل</b><p class="mu">بيفحص المتجر والكاشير والقاعدة، قراءة بس.</p><button onclick="fhShow()">شغّل الفحص</button></div>':'')};
})();
