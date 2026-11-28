/* كود المتجر: على الفاتورة وزرار عرضه للبياعين والمركزي */
(function(){
const R1=rcCanvas;
rcCanvas=function(r){
 const o=R1(r);
 if(PS.qr===0)return o;
 const Q=QRX.make(QRX.url());if(!Q)return o;
 const {x,W}=o,n=Q.length,k=Math.max(3,Math.floor(220/(n+8))),T=(n+8)*k,X=Math.floor((W-T)/2);let y=o.h;
 x.fillStyle='#000';x.font='bold 22px sans-serif';x.textAlign='center';x.direction='rtl';
 y+=26;x.fillText('اطلب من المتجر أونلاين',W/2,y);y+=6;
 x.fillStyle='#fff';x.fillRect(X,y,T,T);x.fillStyle='#000';
 Q.forEach((row,j)=>row.forEach((c,i)=>{if(c)x.fillRect(X+(i+4)*k,y+(j+4)*k,k,k)}));
 return{x,W,h:y+T+16};
};
window.qsShow=()=>{
 const u=QRX.url(),d=document.createElement('div');
 d.style.cssText='position:fixed;inset:0;background:#fff;z-index:99;overflow:auto;text-align:center;padding:16px';
 d.innerHTML=`<h2>${esc(S.shop)}</h2><p>صوّر الكود بكاميرا التلفون وادخل المتجر</p>${QRX.svg(u,Math.min(320,innerWidth-40))}<p style="direction:ltr;word-break:break-all;color:#555">${esc(u)}</p><button id="qsh" class="sec">مشاركة الرابط</button><button id="qsx">إغلاق</button>`;
 document.body.appendChild(d);
 $('#qsx').onclick=()=>d.remove();
 $('#qsh').onclick=()=>{if(navigator.share)navigator.share({title:S.shop,url:u}).catch(()=>{});else if(navigator.clipboard){navigator.clipboard.writeText(u);alert('اتنسخ الرابط')}};
};
const U0=vSet;
vSet=function(){return U0()+`<div class="c"><b>كود المتجر</b><label style="display:flex;gap:8px;align-items:center"><input type="checkbox" style="width:auto;margin:0" ${PS.qr===0?'':'checked'} onchange="PS.qr=this.checked?1:0;psv()"> يتطبع على الفاتورة</label><button class="sec" onclick="qsShow()">عرض كود المتجر</button></div>`};
const R0=render;
render=function(){
 R0();
 if(tab!='sell'||!auth||$('#qsb'))return;
 const a=$('#a'),b=document.createElement('button');
 b.id='qsb';b.className='sec';b.textContent='📲 عرض كود المتجر';b.onclick=qsShow;b.style.cssText='width:auto;padding:6px 12px;margin:4px 0';
 if(a)a.insertBefore(b,a.firstChild);
};
})();
