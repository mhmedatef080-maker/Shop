/* أصناف تكلفتها صفر + أصناف مكررة (قراءة بس) */
(function(){
const nk=s=>String(s||'').replace(/[يىاأإآهة\s]/g,'');
function data(){
 const I=S.items,z=I.filter(x=>!(+x.buy>0)),g={};
 I.forEach(x=>{const k=nk(x.name);if(k)(g[k]=g[k]||[]).push(x)});
 return{z,d:Object.values(g).filter(a=>a.length>1)};
}
const row=x=>`<div class="it" onclick="zcE('${x.id}')"><span>${esc(x.name)}<br><span class="mu">بيع ${m(x.retail)} · شراء ${m(x.buy||0)} · كمية ${m(x.qty)}</span></span><span class="mu">تعديل ›</span></div>`;
window.zcE=id=>{const o=document.getElementById('zco');if(o)o.remove();tab='items';edit=id;msg='';render();scrollTo(0,0)};
window.zcShow=()=>{
 const{z,d}=data(),o=document.createElement('div'),w=Math.min(innerWidth,screen.width);
 o.id='zco';o.style.cssText=`position:fixed;top:0;right:0;width:${w}px;height:100%;overflow:auto;overflow-x:hidden;background:#fff;z-index:99999;padding:12px;box-sizing:border-box;direction:rtl`;
 o.innerHTML=`<h2>فحص الأصناف</h2><div class="c"><b>تكلفتها صفر (${z.length})</b><p class="mu">أي بيع منها بيطلع ربحه = سعر البيع كله. اضغط على الصنف واكتب سعر الشراء.</p>${z.map(row).join('')||'<p class="mu">مفيش ✓</p>'}</div><div class="c"><b>أسماء شبه بعض (${d.length})</b><p class="mu">غالبًا نفس الصنف مكرر، لمّه في واحد.</p>${d.map(a=>`<div style="border-bottom:1px solid #ddd;padding:4px 0">${a.map(row).join('')}</div>`).join('')||'<p class="mu">مفيش ✓</p>'}</div><button onclick="document.getElementById('zco').remove()">إغلاق</button>`;
 document.body.appendChild(o);
};
const U=vSet;
vSet=function(){return U()+(O()?'<div class="c"><b>فحص الأصناف</b><p class="mu">أصناف تكلفتها صفر وأصناف مكررة، قراءة بس.</p><button onclick="zcShow()">اعرض</button></div>':'')};
})();
