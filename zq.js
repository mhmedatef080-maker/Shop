/* الأصناف: كل صنف في سطر، سعر الشراء والكمية تتعدل مباشرة */
(function(){
const nn=s=>String(s==null?'':s).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[,٫]/g,'.').trim();
const nm=s=>String(s||'').replace(/[يى]/g,'ي').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').toLowerCase();
const on=()=>{try{return localStorage.zqm!=='0'}catch(e){return true}};
window.zqT=v=>{try{localStorage.zqm=v?'1':'0'}catch(e){}edit=null;render()};
window.zqF=()=>{
 const k=nm(document.getElementById('zqs').value).trim();
 document.querySelectorAll('.zqr').forEach(r=>{r.style.display=!k||nm(r.dataset.n).includes(k)?'':'none'});
};
window.zqS=()=>{
 let b=0,c=0,bad=0;
 document.querySelectorAll('.zqb').forEach(i=>{
  const x=S.items.find(z=>z.id==i.dataset.id);if(!x)return;
  const t=nn(i.value),v=t===''?0:+t;if(v===+i.dataset.o)return;
  if(isNaN(v)||v<0){bad++;i.style.borderColor='#c00';return}
  x.buy=v;S.q.push({k:'cost',v:{id:x.id,buy:v}});i.dataset.o=v;i.style.borderColor='';b++;
 });
 document.querySelectorAll('.zqq').forEach(i=>{
  const x=S.items.find(z=>z.id==i.dataset.id);if(!x)return;
  const t=nn(i.value),v=t===''?NaN:+t;if(v===+i.dataset.o)return;
  if(isNaN(v)){bad++;i.style.borderColor='#c00';return}
  const d=qr(v-(+x.qty||0));if(!d)return;
  x.qty=qr(+x.qty+d);S.q.push({k:'adj',id:x.id,d});i.dataset.o=v;i.style.borderColor='';c++;
 });
 if(b||c){sv();try{sync()}catch(e){}}
 document.getElementById('zqm').textContent=`اتحفظ: ${b} سعر شراء، ${c} كمية`+(bad?` · ${bad} رقم غلط`:'')+(b||c||bad?'':' (مفيش تغيير)');
};
function quick(){
 return `<div style="position:sticky;top:0;background:#fff;padding:6px 0;z-index:5"><input id="zqs" placeholder="ابحث باسم الصنف" oninput="zqF()"><div class="r"><button onclick="zqS()">حفظ التعديلات</button><button class="sec" onclick="zqT(0)">＋ صنف جديد / عرض عادي</button></div><div id="zqm" class="mu">${S.items.length} صنف</div></div><div class="r mu"><span style="flex:1">الصنف</span><span style="width:84px;text-align:center">شراء</span><span style="width:70px;text-align:center">الكمية</span></div>`+S.items.map(x=>`<div class="it zqr" data-n="${esc(x.name)}" style="gap:6px"><span style="flex:1;min-width:0">${esc(x.name)}<br><span class="mu">بيع ${m(x.retail)}${x.unit=='k'?' /كجم':''}</span></span><input class="zqb" data-id="${x.id}" data-o="${+x.buy||0}" type="text" inputmode="decimal" value="${+x.buy||''}" style="width:84px;flex:0 0 84px"><input class="zqq" data-id="${x.id}" data-o="${+x.qty||0}" type="text" inputmode="decimal" value="${+x.qty||0}" style="width:70px;flex:0 0 70px"></div>`).join('');
}
const U=vItems;
vItems=function(){
 if(!O())return U.apply(this,arguments);
 if(on()&&!edit)return quick();
 return '<div class="c"><button class="sec" onclick="zqT(1)">⚡ رجوع للقايمة السريعة</button></div>'+U.apply(this,arguments);
};
})();
