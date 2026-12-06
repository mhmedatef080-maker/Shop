/* أصناف سعر شرائها أعلى من أو قريب من البيع (غالبًا غلط في الأسعار) */
(function(){
function rows(){
 return S.items.filter(x=>+x.qty>0&&+x.buy>0&&+x.retail>0&&+x.buy>=+x.retail*0.95)
  .map(x=>({x,l:x.qty*(x.buy-x.retail)})).sort((a,b)=>b.l-a.l);
}
window.znShow=()=>{
 const R=rows(),T=R.reduce((s,r)=>s+r.l,0),o=document.createElement('div'),w=Math.min(innerWidth,screen.width);
 o.style.cssText=`position:fixed;top:0;right:0;width:${w}px;height:100%;overflow:auto;overflow-x:hidden;background:#fff;z-index:99999;padding:12px;box-sizing:border-box;direction:rtl`;
 o.innerHTML=`<h2>أسعار شراء أعلى من البيع</h2><p class="mu">أصناف ليها رصيد وسعر شرائها بيساوي أو بيعدّي سعر البيع (أو قريب منه). غالبًا غلط في السعر أو في الوحدة (كرتونة/دستة بدل القطعة، أو كيلو بدل جرام).</p><div class="it"><span>عدد الأصناف</span><b>${R.length}</b></div><div class="it"><span>الفرق الكلي (شراء − بيع)</span><b>${m(T)} ج</b></div>${R.map(r=>`<div class="it" onclick="zcE('${r.x.id}');this.closest('div[style*=fixed]')&&this.closest('div[style*=fixed]').remove()"><span>${esc(r.x.name)}<br><span class="mu">شراء ${m(r.x.buy)} · بيع ${m(r.x.retail)}${r.x.unit=='k'?' /كجم':''} · كمية ${m(r.x.qty)}</span></span><span class="${r.l>0?'e':'mu'}">${m(r.l)} ج</span></div>`).join('')||'<p class="mu">مفيش ✓</p>'}<button class="sec" onclick="this.parentNode.remove()">إغلاق</button>`;
 document.body.appendChild(o);
};
const U=vSet;
vSet=function(){return U()+(O()?'<div class="c"><b>أسعار شراء أعلى من البيع</b><p class="mu">بتطلّع الأصناف اللي سعر شرائها غلط غالبًا، وهي سبب الربح السالب في رصيد المخزن.</p><button onclick="znShow()">اعرض</button></div>':'')};
})();
