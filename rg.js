/* التقارير: من تاريخ إلى تاريخ */
(function(){
const td=()=>{const t=new Date();return t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0')};
PER.rg='من تاريخ إلى تاريخ';R.f=R.f||td();R.t=R.t||td();
const g0=rng;
rng=function(){
 if(R.per!='rg')return g0();
 let f=R.f||td(),t=R.t||td();if(f>t){const z=f;f=t;t=z}
 const a=new Date(f+'T00:00:00'),b=new Date(t+'T00:00:00');b.setDate(b.getDate()+1);return[a,b];
};
window.rgS=(k,v)=>{
 R[k]=v||td();
 if(window.PRX)PRX.key='';if(window.OSX)OSX.key='';
 loadRep();
};
const V0=vRep;
vRep=function(){
 const h=V0();
 if(R.per!='rg'||h.includes('class="rg"')||!h.includes('</select>'))return h;
 const i=(k,l)=>`<span class="mu">${l}</span> <input type="date" value="${R[k]}" max="${td()}" onchange="rgS('${k}',this.value)">`;
 return h.replace('</select>','</select><div class="rg r" style="margin-top:6px;gap:6px;align-items:center">'+i('f','من')+i('t','إلى')+'</div>');
};
})();
