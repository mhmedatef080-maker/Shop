/* دور كاشير مركزي مربوط بالحساب */
(function(){
let CL=null,LD=0;
async function chk(){
 if(!auth||!navigator.onLine)return;
 try{
  const r=await sb.rpc('p_is_cashier'),on=r&&!r.error&&r.data===true&&role!='o';
  if(r&&!r.error){const was=localStorage.cn=='1';localStorage.cn=on?'1':'';if(was!=on)render()}
 }catch(e){}
}
window.csChk=chk;
const L0=login;
login=async function(){await L0();if(auth)await chk()};
const X0=out;
out=function(){X0();if(!auth)localStorage.cn=''};
async function lst(){
 if(LD||!O()||!navigator.onLine)return;LD=1;
 try{const r=await sb.rpc('p_cashier_list');if(r&&!r.error&&Array.isArray(r.data)){CL=r.data;render()}}catch(e){}
 LD=0;
}
window.csT=async u=>{
 const on=!(CL||[]).includes(u),r=await sb.rpc('p_cashier_set',{p_u:u,p_on:on});
 if(r.error){alert('ما اتحفظش: '+r.error.message);return}
 CL=on?(CL||[]).concat(u):(CL||[]).filter(x=>x!=u);render();
};
const U0=vUsers;
vUsers=function(){
 let h=U0();if(CL===null)lst();
 (UL||[]).forEach(u=>{
  if(u.role=='owner')return;
  const k=(CL||[]).includes(String(u.username).toLowerCase());
  h=h.replace(`<button class="del" onclick="uPass('${u.id}')">`,`<button class="${k?'':'sec'}" style="width:auto;margin:0 0 0 4px;padding:6px 10px" onclick="csT('${String(u.username).toLowerCase()}')">${k?'مركزي ✓':'مركزي؟'}</button><button class="del" onclick="uPass('${u.id}')">`);
 });
 return h;
};
const V0=vSet;
vSet=function(){
 const h=V0(),a=h.indexOf('<div class="c"><b>تلفون المركزي</b>');
 if(a<0)return h;
 const b=h.indexOf('</label></div>',a);
 return b<0?h:h.slice(0,a)+h.slice(b+14);
};
const R0=render;
render=function(){
 if(PQC()&&auth&&tab!='sell'&&tab!='set')tab='sell';
 R0();
 if(!PQC()||!auth)return;
 document.querySelectorAll('nav button').forEach(b=>{const o=b.getAttribute('onclick')||'';if(o!="go('sell')"&&o!="go('set')")b.remove()});
};
setTimeout(chk,1500);
})();
