/* المتجر: صفحة حسابي (بياناتي + طلباتي + متابعة الطلب + رقم المحل) */
(function(){
let MO=null,ld=0;
const LB={new:'استلمنا طلبك',conf:'تم تأكيد طلبك',ship:'خرج للتوصيل',done:'تم التسليم',cancel:'الطلب اتلغى'},ST=['new','conf','ship','done'];
const ls=()=>{try{return JSON.parse(localStorage.getItem('my_orders')||'[]')}catch(e){return[]}};
const phn=()=>(PF&&PF.p)||localStorage.cph||'';
function oc(r){
 const i=ST.indexOf(r.st),can=r.st=='cancel';
 return '<div class="p"><div class="pr"><b>طلب #'+r.no+'</b><span class="mu">'+new Date(r.at).toLocaleDateString('ar-EG')+'</span></div><div class="mu">'+esc((r.items||[]).slice(0,3).join('، '))+((r.items||[]).length>3?' …':'')+'</div><div style="font-weight:700;color:'+(can?'#b91c1c':'#0f766e')+';font-size:17px">'+(LB[r.st]||r.st)+'</div>'+(can?'':'<div style="display:flex;gap:4px">'+ST.map((s,j)=>'<div style="flex:1;height:6px;border-radius:3px;background:'+(j<=i?'#0f766e':'#e3e6ea')+'"></div>').join('')+'</div>')+'<div class="pr"><span class="mu">الإجمالي</span><b>'+m(r.total)+' ج</b></div><div class="mu">'+(r.pay_st=='paid'?'مدفوع ✓':(r.pay=='cod'?'الدفع عند الاستلام':'في انتظار تأكيد التحويل'))+'</div></div>';
}
window.meReset=()=>{MO=null;ld=0};
window.meLoad=async()=>{
 ld=1;const ph=phn(),M={};
 try{
  const R=await Promise.all(ls().map(x=>sb.rpc('p_track',{p_no:x.no,p_phone:x.p}).then(r=>r&&r.data?[r.data]:[],()=>[])).concat(ph?[sb.rpc('p_my_orders',{p_phone:ph}).then(r=>r&&r.data?r.data:[],()=>[])]:[]));
  R.forEach(g=>g.forEach(r=>{M[r.no]=r}));
 }catch(e){}
 MO=Object.values(M).sort((x,y)=>y.no-x.no);list();
};
window.meHtml=function(){
 if(MO===null){if(!ld)meLoad();return '<p class="mu" style="text-align:center">جاري التحميل…</p>'}
 const c=D.cfg,wa=String(c.wa||'').replace(/\D/g,''),ph=phn(),ad=localStorage.ca||'';
 const cur=MO.filter(r=>r.st!='done'&&r.st!='cancel'),old=MO.filter(r=>r.st=='done'||r.st=='cancel');
 return '<h2 style="font-size:18px;margin:10px 2px 0">👤 حسابي</h2><div class="p"><b>'+esc(PF?PF.n:'زائر')+'</b><div class="mu">📱 '+esc(ph||'لسه ما سجلتش رقمك')+'</div>'+(ad?'<div class="mu">📍 '+esc(ad)+'</div>':'')+'<button class="sec" onclick="gate()">✏️ تعديل بياناتي</button></div>'+
 '<div class="p"><b>🏪 '+esc(c.name||'المحل')+'</b>'+(wa?'<div class="mu" style="direction:ltr;text-align:right">'+esc(normPh(wa))+'</div><button onclick="location.href=\'tel:+'+wa+'\'">📞 اتصل بالمحل</button><button class="sec" onclick="location.href=\'https://wa.me/'+wa+'\'">💬 واتساب</button>':'<div class="mu">رقم المحل غير متاح</div>')+'</div>'+
 '<h2 style="font-size:18px;margin:14px 2px 0">📦 طلبك الحالي</h2>'+(cur.map(oc).join('')||'<p class="mu" style="text-align:center">مفيش طلب جاري</p>')+
 '<h2 style="font-size:18px;margin:14px 2px 0">🧾 طلباتي السابقة</h2>'+(old.map(oc).join('')||'<p class="mu" style="text-align:center">مفيش طلبات سابقة</p>')+
 '<button class="sec" onclick="meReset();list()">🔄 تحديث</button>';
};
})();
