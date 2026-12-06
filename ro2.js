/* طلب ذكي (2/2): الشاشة والواتساب */
(function(){
const{R,ld,calc}=RO;
function draw(){
 const o=document.getElementById('roo');if(!o)return;
 const B=(a,v,f)=>a.map(n=>`<button class="${n==v?'':'sec'}" onclick="${f}(${n})">${n}</button>`).join('');
 let h=`<h2>طلب ذكي للموردين</h2><p class="mu">أيام البيع المحسوبة:</p><div class="r">${B([14,30,60],R.win,'roW')}</div><p class="mu">الطلب يكفي كام يوم:</p><div class="r">${B([7,14,30],R.cov,'roC')}</div>`;
 if(R.err)h+=`<p class="e">${esc(R.err)}</p>`;
 else if(!R.D||R.D.win!=R.win){h+='<p class="mu">جاري الحساب…</p>';if(!R.load)setTimeout(ld,0)}
 else{
  const G=calc();window.ROG=G;
  h+=G.map((g,i)=>{const ph=g.sid?((SUPL().find(s=>s.id==g.sid)||{}).phone||''):'';
   return `<div class="c" data-g="${i}"><b>${esc(g.nm)} (${g.L.length})</b>${g.L.map(r=>`<div class="it" style="gap:6px"><span style="flex:1;min-width:0">${esc(r.x.name)}<br><span class="mu">الموجود ${qr(r.x.qty)} · اتباع ${qr(r.s)} في ${R.win} يوم${r.o.length>1?'<br>أرخص: '+esc(r.o[0].n)+' '+m(r.o[0].c)+' · أغلى: '+esc(r.o[r.o.length-1].n)+' '+m(r.o[r.o.length-1].c):r.c?' · '+m(r.c):' · من غير سعر'}</span></span><input class="roq" data-id="${r.x.id}" value="${r.n}" inputmode="decimal" style="width:64px;flex:0 0 64px"></div>`).join('')}<div class="r"><button onclick="roCp(${i})">نسخ</button>${ph?`<button class="sec" onclick="roWa(${i})">واتساب</button>`:''}</div></div>`}).join('')||'<p class="mu">مفيش حاجة محتاجة طلب ✓</p>';
  h+='<p class="mu">الكميات تقدير من البيع، وعدّلها قبل الإرسال. الموسم بيغيّر الأرقام (شتا/صيف). لو مفيش فواتير شراء، المورد من الصنف نفسه.</p>';
 }
 o.innerHTML=h+'<button class="sec" onclick="document.getElementById(\'roo\').remove()">إغلاق</button>';
}
function txt(i){const g=ROG[i],box=document.querySelector('[data-g="'+i+'"]');
 return 'طلب بضاعة ('+g.nm+'):\n'+g.L.map(r=>{const v=+String(box.querySelector('[data-id="'+r.x.id+'"]').value).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));return v>0?r.x.name+' — '+qr(v)+ku(r.x):''}).filter(Boolean).join('\n')}
window.roW=v=>{R.win=v;draw()};window.roC=v=>{R.cov=v;draw()};
window.roCp=i=>navigator.clipboard.writeText(txt(i)).then(()=>alert('اتنسخت'),()=>alert('ما اتنسختش'));
window.roWa=i=>{const g=ROG[i],ph=(SUPL().find(s=>s.id==g.sid)||{}).phone;if(ph)window.open('https://wa.me/'+waN(ph)+'?text='+encodeURIComponent(txt(i)),'_blank')};
window.roShow=()=>{const o=document.createElement('div'),w=Math.min(innerWidth,screen.width);o.id='roo';o.style.cssText=`position:fixed;top:0;right:0;width:${w}px;height:100%;overflow:auto;overflow-x:hidden;background:#fff;z-index:99999;padding:12px;box-sizing:border-box;direction:rtl`;document.body.appendChild(o);R.D=null;draw()};
RO.draw=draw;
const U=vSet;
vSet=function(){return U()+(O()?'<div class="c"><b>طلب ذكي للموردين</b><p class="mu">أرخص مورد وكمية الطلب من سرعة البيع، ورسالة واتساب.</p><button onclick="roShow()">افتح</button></div>':'')};
})();
