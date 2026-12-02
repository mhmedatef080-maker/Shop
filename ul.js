/* التقارير: تحميل كل الفواتير بلا حد (على دفعات) */
(function(){
PER.all='الكل';
async function pg(mk){
 let out=[];
 for(let o=0;o<400000;o+=1000){
  const r=await mk().range(o,o+999);
  if(r.error)return{error:r.error,data:null};
  const d=r.data||[];out=out.concat(d);
  if(d.length<1000)break;
 }
 return{data:out};
}
loadRep=async function(){
 R.loading=1;R.err='';render();
 const[a,b]=rng();
 const mk=()=>{let q=sb.from('p_invoices').select('no,uid,type,cust_name,total,lines,created_at').order('no',{ascending:false});
  if(a)q=q.gte('created_at',a.toISOString());if(b)q=q.lt('created_at',b.toISOString());return q};
 let r1,r2;
 try{[r1,r2]=await Promise.all([pg(mk),pg(()=>sb.from('p_cogs').select('uid,cogs,det').order('uid'))])}catch(e){r1={error:e}}
 R.loading=0;
 if(r1.error){R.rows=null;R.err=navigator.onLine?'تعذر تحميل التقرير':'محتاج نت للتقارير';render();return}
 R.rows=r1.data;R.cg={};(r2.data||[]).forEach(z=>R.cg[z.uid]=z);render();
};
const V0=vRep;
vRep=function(){return V0().replace('بيعرض آخر 1000 فاتورة في الفترة.','بيعرض كل فواتير الفترة.')};
})();
