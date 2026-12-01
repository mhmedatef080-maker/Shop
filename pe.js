/* تقرير الربح: مبيعات من غير تكلفة + ربح تقديري (منفصل عن المؤكد) */
(function(){
const P0=rProfit;
rProfit=function(){
 let h=P0();
 const a=agg(),pf=a.ks-a.cogs,mg=a.ks>0?pf/a.ks:0,nk=a.sales-a.ks;
 if(!a.unk)return h;
 const old=`<p class="mu">${a.unk} فاتورة من غير تكلفة اتخطت من الحساب.</p>`;
 const ok=nk>0&&a.ks>0&&mg>0,est=ok?nk*mg:0;
 const blk=`<div class="it"><span>مبيعات من غير تكلفة (${a.unk} فاتورة)</span><span>${m(nk)} ج</span></div><p class="mu">ربحها مجهول لحد ما تتسجل تكلفة أصنافها.</p>`+(ok?`<div class="it"><b>ربح تقديري إجمالي</b><b>≈ ${m(pf+est)} ج</b></div><p class="mu">تقدير: الربح المؤكد + مبيعات من غير تكلفة × نفس الهامش (${m(mg*100)}٪). مش رقم مؤكد.</p>`:'');
 if(h.includes(old))h=h.replace(old,blk);else h+=`<div class="c">${blk}</div>`;
 if(ok){
  const [x,y]=rng(),ex=(S.exp||[]).filter(e=>{const t=new Date(e.created_at);return(!x||t>=x)&&(!y||t<y)}).reduce((s,e)=>s+(+e.amount),0);
  h+=`<p class="mu">بالتقدير: صافي الربح بعد المصروفات ≈ ${m(pf+est-ex)} ج</p>`;
 }
 return h;
};
})();
