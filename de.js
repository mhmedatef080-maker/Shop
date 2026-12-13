/* حساب "موظف إدخال بيانات": أصناف + فواتير + إعداد مختصر فقط */
(function(){
const DE=()=>auth&&O()&&(/[إا]دخال بيانات/.test(localStorage.pn||'')||localStorage.lu==='salma');
const OK={sell:1,items:1,set:1};
const R0=render;
render=function(){
 if(DE()&&!OK[tab])tab='items';
 const r=R0.apply(this,arguments);
 if(DE())try{fx()}catch(e){}
 return r;
};
function fx(){
 const a=$('#a');if(!a)return;
 if(tab=='set'){
  const nv=a.querySelector('nav');
  a.innerHTML=`<h1>${esc(S.shop)} <small></small></h1><div class="c"><p class="mu">الدخول كـ: ${esc(localStorage.pn||'')}</p><p class="mu">في الانتظار: ${S.q.length}${S.bad?' · فشل: '+S.bad:''}</p><button onclick="sync()">مزامنة الآن</button><button class="sec" onclick="out()">تسجيل خروج</button></div>`+(nv?nv.outerHTML:'');
  hd();
 }
 a.querySelectorAll('nav button').forEach(b=>{
  const m=/go\('(\w+)'\)/.exec(b.getAttribute('onclick')||'');
  if(m&&!OK[m[1]])b.remove();
 });
}
const G0=go;
go=function(t){if(DE()&&!OK[t])t='items';return G0.call(this,t)};
if(typeof loadOrd=='function'){const L0=loadOrd;loadOrd=function(){if(DE())return;return L0.apply(this,arguments)}}
})();
