/* حفظ الحالة: ترجع لنفس المكان بعد القفل */
(function(){
const K='ps2',AGE=7*864e5,IGN=/^(pw|lu|nu|nn|np)$/;
const me=()=>localStorage.lu||localStorage.pn||'';
let ready=0,tm=0;
function snap(){
 const f={};
 document.querySelectorAll('#a input[id],#a select[id],#a textarea[id]').forEach(e=>{
  if(IGN.test(e.id)||e.type=='password'||e.type=='file')return;
  f[e.id]=e.type=='checkbox'?e.checked:e.value});
 const p=window.PB||{lines:[]};
 return{u:me(),t:Date.now(),tab,ty,mode,cust,cart,edit,y:scrollY,f,
  PB:{sup:p.sup,cost:p.cost,lines:p.lines,note:p.note},
  R:{sub:R.sub,per:R.per,day:R.day,f:R.f,t:R.t}};
}
function save(){if(!auth||!ready)return;try{localStorage[K]=JSON.stringify(snap())}catch(e){}}
const later=()=>{clearTimeout(tm);tm=setTimeout(save,400)};
const has=id=>!S.items.length||S.items.some(x=>x.id==id);
function apply(s){
 tab=s.tab||tab;ty=s.ty||ty;mode=s.mode||mode;cust=s.cust||'';
 cart=(s.cart||[]).filter(c=>has(c.id));
 if(s.edit&&has(s.edit))edit=s.edit;
 if(window.PB&&s.PB){PB.sup=s.PB.sup||'';PB.cost=s.PB.cost||'last';PB.note=s.PB.note||'';PB.lines=(s.PB.lines||[]).filter(l=>has(l.id))}
 ['sub','per','day','f','t'].forEach(k=>{if(s.R&&s.R[k])R[k]=s.R[k]});
}
function back(s){
 Object.keys(s.f||{}).forEach(id=>{
  const e=document.getElementById(id);if(!e||IGN.test(id))return;
  if(e.type=='checkbox')e.checked=!!s.f[id];else e.value=s.f[id];
  if(e.value&&(e.tagName=='INPUT'))try{e.dispatchEvent(new Event('input'))}catch(x){}});
 setTimeout(()=>scrollTo(0,s.y||0),100);
}
const R0=render;
render=function(){const r=R0.apply(this,arguments);later();return r};
const O0=out;
out=function(){try{localStorage.removeItem(K)}catch(e){}return O0.apply(this,arguments)};
['input','change','click'].forEach(n=>document.addEventListener(n,later,true));
addEventListener('pagehide',save);
document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});
let s=null;try{s=JSON.parse(localStorage[K]||'null')}catch(e){}
if(s&&auth&&s.u===me()&&Date.now()-s.t<AGE){
 try{apply(s);render();if(tab=='rep'&&O()&&typeof loadRep=='function')loadRep();back(s)}catch(e){}
}
ready=1;
})();
