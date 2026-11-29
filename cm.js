/* بحث في العملاء + حركات العميل (فواتير ودفعات) */
(function(){
let Q='';
const kn={pay:'دفعة',adj:'رصيد/تسوية',sale:'أجل فاتورة'};
const dt=s=>{try{return new Date(s).toLocaleString('ar-EG',{dateStyle:'short',timeStyle:'short'})}catch(e){return ''}};
const V0=vCust;
vCust=function(){
 let h=V0();
 if(typeof SUPT!='undefined'&&SUPT=='sup')return h;
 S.custs.forEach(c=>{
  const a=`<div class="it"><span>${esc(c.name)} `,b=`<div class="it"><span>${esc(c.name)}</span>`;
  const t=`<div class="it" style="cursor:pointer" onclick="cmO(event,'${c.id}')">`;
  if(h.includes(a))h=h.replace(a,t+`<span>${esc(c.name)} `);else if(h.includes(b))h=h.replace(b,t+`<span>${esc(c.name)}</span>`);
 });
 return `<div class="c"><input id="cmq" type="search" placeholder="🔍 بحث بالاسم أو التليفون" value="${esc(Q)}" oninput="cmF(this.value)"><p class="mu">دوس على اسم العميل تشوف حركاته</p></div>`+h;
};
window.cmF=v=>{Q=v;ap()};
function ap(){
 const q=Q.trim().toLowerCase();
 document.querySelectorAll('#a .c .it').forEach(r=>{if(r.closest('.c').querySelector('#cmq'))return;r.style.display=(!q||r.textContent.toLowerCase().includes(q))?'':'none'});
}
const R0=render;
render=function(){const r=R0.apply(this,arguments);if(tab=='cust'&&Q)setTimeout(ap,0);return r};
window.cmO=async(e,id)=>{
 if(e&&e.target.closest('button,input,select'))return;
 const c=S.custs.find(x=>x.id==id);if(!c)return;
 const d=document.createElement('div');
 d.style.cssText='position:fixed;inset:0;background:#fff;z-index:99;overflow:auto;padding:12px';
 d.innerHTML=`<h2>${esc(c.name)}</h2><p class="mu">${esc(c.phone||'')}</p><div id="cml"><p class="mu">بحمّل…</p></div><button id="cmx">إغلاق</button>`;
 document.body.appendChild(d);d.querySelector('#cmx').onclick=()=>d.remove();
 const L=d.querySelector('#cml');
 if(!navigator.onLine){L.innerHTML='<p class="e">محتاج إنترنت</p>';return}
 try{
  const nm=c.name.replace(/[%_,]/g,' ');
  const [t,v]=await Promise.all([sb.from('p_cust_tx').select('*').eq('cust',id).order('created_at',{ascending:false}).limit(1000),sb.from('p_invoices').select('no,uid,type,total,created_at').ilike('cust_name',nm+'%').order('no',{ascending:false}).limit(500)]);
  if(t.error)throw t.error;if(v.error)throw v.error;
  const pe=(S.cx||[]).filter(z=>z.v.cust==id).map(z=>Object.assign({created_at:new Date().toISOString()},z.v));
  const tx=t.data.concat(pe),sale={};
  tx.forEach(z=>{if(z.kind=='sale'&&z.inv)sale[z.inv]=(sale[z.inv]||0)+(+z.amount)});
  const rows=[];
  v.data.forEach(r=>{if(!TY[r.type])return;const s=sale[r.uid]||0;rows.push({d:r.created_at,a:(r.type=='sell'?'فاتورة بيع':'مرتجع')+' #'+r.no,v:TY[r.type]*(+r.total),n:s?'أجل منها '+m(s)+' ج':''})});
  tx.forEach(z=>{if(z.kind!='sale')rows.push({d:z.created_at,a:kn[z.kind]||z.kind,v:+z.amount,n:z.note||'',dbt:1})});
  rows.sort((a,b)=>new Date(b.d)-new Date(a.d));
  const bal=Math.round(tx.reduce((s,z)=>s+(+z.amount),0)*100)/100;
  L.innerHTML=`<div class="c"><b class="${bal>0?'e':''}">${bal>0?'عليه':'له'} ${m(Math.abs(bal))} ج</b></div><div class="c">${rows.map(r=>`<div class="it"><span>${esc(r.a)}<br><span class="mu">${dt(r.d)}${r.n?' · '+esc(r.n):''}</span></span><b class="${r.dbt&&r.v>0?'e':''}">${r.dbt?(r.v>0?'+':'−'):''}${m(Math.abs(r.v))} ج</b></div>`).join('')||'<p class="mu">مفيش حركات</p>'}</div>`;
 }catch(x){L.innerHTML='<p class="e">'+esc(String((x&&x.message)||x).slice(0,100))+'</p>'}
};
})();
