/* زرار شارك المتجر + كود QR للزبون */
(function(){
const u=location.origin+location.pathname;
const b=document.createElement('button');
b.textContent='📲 شارك المتجر';b.className='sec';
b.style.cssText='position:fixed;top:8px;left:8px;width:auto;padding:6px 12px;margin:0;z-index:4;font-size:13px';
document.body.appendChild(b);
b.onclick=()=>{
 const d=document.createElement('div');
 d.className='ov';d.style.cssText+=';text-align:center;z-index:99;background:#fff';
 d.innerHTML=`<h2>شارك المتجر مع صحابك</h2><p>صوّر الكود بكاميرا التلفون وادخل المتجر</p>${QRX.svg(u,Math.min(320,innerWidth-40))}<p style="direction:ltr;word-break:break-all;color:#555">${u}</p><button id="sh1">مشاركة الرابط</button><button id="sh2" class="sec">إغلاق</button>`;
 document.body.appendChild(d);
 document.getElementById('sh2').onclick=()=>d.remove();
 document.getElementById('sh1').onclick=()=>{
  if(navigator.share)navigator.share({title:document.title,url:u}).catch(()=>{});
  else if(navigator.clipboard){navigator.clipboard.writeText(u);alert('اتنسخ الرابط')}
 };
};
})();
