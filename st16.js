/* المتجر: بانر أعلى الصفحة الرئيسية */
(function(){
const r0=render;
render=function(){
 r0();
 const a=document.getElementById('a'),ip=a&&a.querySelector('input');
 if(!ip||a.querySelector('#bn'))return;
 const d=document.createElement('div');d.id='bn';
 d.style.cssText='margin:8px 0;border-radius:14px;overflow:hidden;background:#f3ead2';
 d.innerHTML='<img src="store-banner2.jpg" alt="دار هدهد" style="width:100%;height:auto;display:block" onerror="this.parentNode.remove()">';
 const ch=a.querySelector('.ch');
 if(ch&&ch.style.display=='none')d.style.display='none';
 ip.before(d);
};
})();
