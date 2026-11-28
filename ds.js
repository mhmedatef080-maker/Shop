/* حفظ الفاتورة الجارية تلقائي وترجع بعد الخروج */
(function(){
const K='dr',me=()=>localStorage.pn||'';
function put(){
 try{
  if(!cart.length){localStorage.removeItem(K);return}
  localStorage.setItem(K,JSON.stringify({cart,cust,ty,mode,crp:window.CRP||'',by:me(),t:Date.now()}));
 }catch(e){}
}
const R0=render;
render=function(){R0();put()};
try{
 const d=JSON.parse(localStorage.getItem(K)||'null');
 if(d&&auth&&!cart.length&&d.by===me()&&Date.now()-d.t<432e5&&Array.isArray(d.cart)){
  const c=d.cart.filter(x=>S.items.some(i=>i.id==x.id));
  if(c.length){cart=c;cust=d.cust||'';ty=d.ty||'sell';mode=d.mode||'r';window.CRP=d.crp||'';tab='sell';msg='رجّعت الفاتورة اللي كنت شغال عليها';render()}
 }
}catch(e){}
})();
