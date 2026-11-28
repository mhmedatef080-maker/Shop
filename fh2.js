/* فحص شامل: بيانات الأصناف والفواتير المنتظرة */
(window.FHX=window.FHX||[]).push(async function(L,cat){
 try{
  const A=await fetchAll('p_items'),v=A.filter(x=>x.pub!==false&&+x.retail>0&&!x.stop),f=(t,a,w)=>L(a.length?w||'warn':'ok',t,a.length?a.length+': '+a.slice(0,6).map(x=>x.name).join('، '):'مفيش');
  L('ok','أصناف',A.length+' صنف، ظاهر في المتجر '+v.length);
  if(Array.isArray(cat)&&cat.length!=v.length)L('warn','المتجر مقابل الأصناف','المتجر بيعرض '+cat.length+' والمتوقع '+v.length);
  f('منشور بس من غير سعر',A.filter(x=>x.pub!==false&&!(+x.retail>0)));
  f('موقوف بيع',A.filter(x=>x.stop),'ok');
  f('من غير قسم',A.filter(x=>!x.cat));
  f('رصيد سالب',A.filter(x=>+x.qty<0));
  const bc={};A.forEach(x=>{if(x.barcode)(bc[x.barcode]=bc[x.barcode]||[]).push(x)});
  f('باركود مكرر',Object.values(bc).filter(a=>a.length>1).map(a=>a[0]));
 }catch(e){L('bad','فحص الأصناف',String(e&&e.message||e).slice(0,90))}
 try{
  const p=await sb.from('p_pending').select('created_at').eq('status','wait'),o=(p.data||[]).filter(x=>Date.now()-new Date(x.created_at)>864e5).length;
  L(o?'warn':'ok','فواتير منتظرة للمركزي',(p.data||[]).length+' (قديمة: '+o+')');
 }catch(e){}
});
