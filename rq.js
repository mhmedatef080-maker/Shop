/* تلوين الكميات 2 أو أكتر + شاشة مراجعة قبل التأكيد */
(function(){
const hi=x=>!x.k&&+x.q>=2;
let GO=0;
document.addEventListener('click',e=>{
 const b=e.target.closest&&e.target.closest('button[onclick="done()"]');
 if(!b||GO||tab!='sell'||!cart.length)return;
 e.preventDefault();e.stopPropagation();rqO();
},true);
function paint(){
 if(tab!='sell')return;
 cart.forEach((x,i)=>{
  if(!hi(x))return;
  const b=document.querySelector(`#a .del[onclick="cart.splice(${i},1);render()"]`),r=b&&b.closest('.it');
  if(r){r.style.background='#fee2e2';r.style.borderRight='4px solid #dc2626';r.style.borderRadius='8px'}
 });
}
function fix(){
 if(tab!='sell'||!cart.length)return;
 const a=$('#a'),c=a&&[...a.querySelectorAll('button')].find(b=>!b.id&&/^\s*تأكيد/.test(b.textContent));
 if(!c)return;
 let at=$('#hpb')||c;
 if(!$('#hpb')&&window.hpPut){const b=document.createElement('button');b.id='hpb';b.className='sec';b.textContent='⏸ علّق الفاتورة';b.setAttribute('onclick','hpPut()');at.after(b);at=b}
 if(ty=='sell'&&!$('#pqb')&&window.pqS&&!(window.PQC&&PQC())){const n=document.createElement('button');n.id='pqb';n.className='sec';n.textContent='إرسال للمركزي';n.onclick=pqS;at.after(n)}
}
window.rqFix=fix;
const R0=render;
render=function(){const r=R0.apply(this,arguments);try{paint();fix()}catch(e){}return r};
window.rqO=()=>{
 if(!cart.length)return;
 const d=document.createElement('div');
 const W=Math.min(innerWidth,(window.visualViewport||{}).width||innerWidth,screen.width||9999);
 d.style.cssText='position:fixed;top:0;bottom:0;right:0;width:'+W+'px;max-width:100vw;background:#fff;z-index:99;overflow-x:hidden;overflow-y:auto;padding:12px';
 const n=cart.filter(hi).length;
 d.innerHTML=`<h2>راجع الفاتورة</h2>${n?`<p class="e">فيه ${n} صنف كميته 2 أو أكتر، اتأكد منها</p>`:''}<div class="c">${cart.map(x=>`<div class="it" style="${hi(x)?'background:#fee2e2;border-radius:8px':''}"><span>${esc(x.n)}<br><span class="mu">${m(x.p)} ج${x.k?' / كجم':''}</span></span><b>× ${x.q}</b></div>`).join('')}<div class="tot">${m(cart.reduce((s,x)=>s+x.q*x.p,0))} ج</div></div><div class="r"><button id="rqy">تأكيد</button><button id="rqn" class="sec">رجوع</button></div>`;
 document.body.appendChild(d);
 d.querySelector('#rqn').onclick=()=>d.remove();
 d.querySelector('#rqy').onclick=()=>{d.remove();GO=1;try{done()}finally{GO=0}};
};
})();
