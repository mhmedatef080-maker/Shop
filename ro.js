/* طلب ذكي (1/2): الحساب */
(function(){
const R={win:30,cov:14,D:null,load:0,err:''};
async function pg(tb,cols,from){let o=0,out=[];for(;;){const r=await sb.from(tb).select(cols).gte('created_at',from).order('created_at').range(o,o+999);if(r.error)throw r.error;out=out.concat(r.data||[]);if((r.data||[]).length<1000||o>20000)break;o+=1000}return out}
async function ld(){
 if(R.load)return;R.load=1;R.err='';
 try{const d=n=>new Date(Date.now()-n*864e5).toISOString();
  const[iv,pu]=await Promise.all([pg('p_invoices','type,lines',d(R.win)),pg('p_purchases','sup,sup_name,lines,created_at',d(365))]);
  R.D={iv,pu,win:R.win}}catch(e){R.err=e.message||'خطأ'}
 R.load=0;RO.draw()
}
function calc(){
 const sold={},pr={};
 R.D.iv.forEach(i=>(i.lines||[]).forEach(l=>{const q=+l.q||0;sold[l.id]=(sold[l.id]||0)+(i.type=='sell'?q:i.type=='rsell'?-q:0)}));
 R.D.pu.forEach(p=>{const k=p.sup||p.sup_name||'';if(!k)return;(p.lines||[]).forEach(l=>{if(!(+l.p>0))return;const c=l.p/(+l.f||1),a=pr[l.id]=pr[l.id]||{},o=a[k];if(!o||p.created_at>o.d)a[k]={c,d:p.created_at,n:p.sup_name||supName(p.sup)||k,s:p.sup||null}})});
 const G={};
 S.items.forEach(x=>{
  const s=sold[x.id]||0,rate=s/R.D.win,q=Math.max(+x.qty||0,0);
  let n=rate*R.cov-q;if(+x.minq>0&&q<=+x.minq)n=Math.max(n,x.minq*2-q);
  if(n<=0)return;n=x.unit=='k'?Math.ceil(n*2)/2:Math.ceil(n);
  const o=Object.values(pr[x.id]||{}).sort((a,b)=>a.c-b.c);
  let k='',nm='مورد غير محدد',sid=null,c=+x.buy||0;
  if(o.length){k=o[0].s||o[0].n;nm=o[0].n;sid=o[0].s;c=o[0].c}
  else{const m1=msIds(x).filter(i=>supName(i))[0];if(m1){k=m1;nm=supName(m1);sid=m1}}
  (G[k]=G[k]||{k,nm,sid,L:[]}).L.push({x,n,s,c,o});
 });
 return Object.values(G).sort((a,b)=>(a.k===''?1:0)-(b.k===''?1:0)||a.nm.localeCompare(b.nm));
}
window.RO={R,ld,calc};
})();
