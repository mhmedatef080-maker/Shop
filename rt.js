/* ربحية الأصناف: كل الأصناف من الأعلى للأقل (داخل تقرير الأرباح) */
(function(){
const T=window.RT={s:'p'};
window.rtS=v=>{T.s=v;render()};
function calc(){
 const it={};let nu=0;
 (R.rows||[]).filter(r=>TY[r.type]).forEach(r=>{
  const sg=TY[r.type],g=R.cg[r.uid];
  (r.lines||[]).forEach((l,i)=>{
   const uq=l.uq!=null?+l.uq:+l.q,rev=sg*uq*(+l.p),c=g&&g.det&&g.det[i]!=null?+g.det[i]:null;
   const o=it[l.id]||(it[l.id]={n:String(l.n||'').split(' - ')[0],q:0,rev:0,kr:0,p:0});
   o.q+=sg*uq;o.rev+=rev;
   if(c!=null&&c>0){o.kr+=rev;o.p+=rev-sg*(+l.q)*c}else nu++;
  });
 });
 return{L:Object.values(it).filter(o=>o.kr>0),nu};
}
const P0=rProfit;
rProfit=function(){
 let h=P0();
 try{
  const{L,nu}=calc(),k={p:o=>o.p,q:o=>o.q,m:o=>o.p/o.kr},f=k[T.s];
  const A=L.filter(o=>T.s!='m'||o.kr>=100).sort((a,b)=>f(b)-f(a));
  const B=(a,v,fn)=>a.map(x=>`<button class="${x[0]==v?'':'sec'}" onclick="${fn}('${x[0]}')">${x[1]}</button>`).join('');
  h+=`<div class="c"><b>ربحية الأصناف (${A.length})</b><div class="r">${B([['p','الربح'],['q','الكمية'],['m','النسبة %']],T.s,'rtS')}</div>${A.map((o,i)=>`<div class="it"><span>${i+1}. ${esc(o.n)}<br><span class="mu">اتباع ${qr(o.q)} · مبيعات ${m(o.rev)} ج</span></span><span style="text-align:left"><b>${m(o.p)} ج</b><br><span class="mu">${Math.round(o.p/o.kr*100)}%</span></span></div>`).join('')||'<p class="mu">مفيش بيانات تكلفة في الفترة دي</p>'}<p class="mu">الربح للأصناف اللي ليها تكلفة مسجلة بس${nu?` (${nu} سطر بيع من غير تكلفة اتخطى)`:''}. ترتيب النسبة بيستبعد الأصناف اللي مبيعاتها أقل من 100 ج.</p></div>`;
 }catch(e){}
 return h;
};
})();
