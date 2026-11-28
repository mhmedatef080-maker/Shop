/* مولّد QR (بايت، تصحيح M، نسخ 1-6) بدون مكتبات */
(function(){
const E=[],L=[];let v=1;for(let i=0;i<255;i++){E[i]=v;L[v]=i;v<<=1;if(v&256)v^=285}
const ml=(a,b)=>a&&b?E[(L[a]+L[b])%255]:0;
const TB=[0,[26,10,1,16],[44,16,1,28],[70,26,1,44],[100,18,2,32],[134,24,2,43],[172,16,4,27]];
function ec(d,n){
 let g=[1];for(let i=0;i<n;i++){const h=[];for(let j=0;j<=g.length;j++)h[j]=(g[j]||0)^ml(g[j-1]||0,E[i]);g=h}
 const r=new Array(n).fill(0);
 d.forEach(b=>{const f=b^r[0];r.shift();r.push(0);for(let j=0;j<n;j++)r[j]^=ml(g[j+1],f)});
 return r;
}
function make(txt){
 const b=Array.from(new TextEncoder().encode(txt));let ver=0;
 for(let k=1;k<=6;k++)if(b.length<=TB[k][2]*TB[k][3]-2){ver=k;break}
 if(!ver)return null;
 const [tot,en,nb,dp]=TB[ver],cap=nb*dp,bits=[],P=(x,n)=>{for(let i=n-1;i>=0;i--)bits.push((x>>i)&1)};
 P(4,4);P(b.length,8);b.forEach(x=>P(x,8));
 for(let i=0;i<4&&bits.length<cap*8;i++)bits.push(0);
 while(bits.length%8)bits.push(0);
 const d=[];for(let i=0;i<bits.length;i+=8)d.push(parseInt(bits.slice(i,i+8).join(''),2));
 for(let p=0;d.length<cap;p++)d.push(p%2?17:236);
 const bl=[],ecs=[];
 for(let i=0;i<nb;i++){const x=d.slice(i*dp,(i+1)*dp);bl.push(x);ecs.push(ec(x,en))}
 const all=[];
 for(let i=0;i<dp;i++)bl.forEach(x=>all.push(x[i]));
 for(let i=0;i<en;i++)ecs.forEach(x=>all.push(x[i]));
 const n=17+4*ver,M=[],F=[];
 for(let i=0;i<n;i++){M.push(new Array(n).fill(0));F.push(new Array(n).fill(0))}
 const st=(x,y,v)=>{if(x>=0&&y>=0&&x<n&&y<n){M[y][x]=v?1:0;F[y][x]=1}};
  for(let i=0;i<n;i++){st(6,i,i%2==0);st(i,6,i%2==0)}
 [[3,3],[n-4,3],[3,n-4]].forEach(([cx,cy])=>{for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const s=Math.max(Math.abs(dx),Math.abs(dy));st(cx+dx,cy+dy,s!=2&&s!=4)}});
 if(ver>1){const c=n-7;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)st(c+dx,c+dy,Math.max(Math.abs(dx),Math.abs(dy))!=1)}
 for(let i=0;i<15;i++){st(8,i<6?i:i<8?i+1:n-15+i,0);st(i<8?n-1-i:i<9?7:14-i,8,0)}
 st(8,n-8,1);
 let k=0;
 for(let r=n-1;r>=1;r-=2){if(r==6)r=5;
  for(let t=0;t<n;t++)for(let j=0;j<2;j++){const x=r-j,y=((r+1)&2)==0?n-1-t:t;
   if(!F[y][x]&&k<all.length*8){M[y][x]=(all[k>>3]>>(7-(k&7)))&1;k++}}}
 const mk=[(x,y)=>(x+y)%2==0,(x,y)=>y%2==0,(x,y)=>x%3==0,(x,y)=>(x+y)%3==0,(x,y)=>(Math.floor(x/3)+Math.floor(y/2))%2==0,(x,y)=>(x*y)%2+(x*y)%3==0,(x,y)=>((x*y)%2+(x*y)%3)%2==0,(x,y)=>((x+y)%2+(x*y)%3)%2==0];
 function app(m){
  const Q=M.map(r=>r.slice());
  for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(!F[y][x]&&mk[m](x,y))Q[y][x]^=1;
  const fd=m,fm=(()=>{let r=fd;for(let i=0;i<10;i++)r=(r<<1)^((r>>>9)*0x537);return((fd<<10)|r)^0x5412})(),g=i=>(fm>>i)&1;
  for(let i=0;i<15;i++){Q[i<6?i:i<8?i+1:n-15+i][8]=g(i);Q[8][i<8?n-1-i:i<9?7:14-i]=g(i)}
  Q[n-8][8]=1;
  return Q;
 }
 function pen(Q){
  let p=0,dk=0;
  for(let a=0;a<n;a++)for(const h of[1,0]){let run=1;for(let i=1;i<n;i++){const c=h?Q[a][i]:Q[i][a],q=h?Q[a][i-1]:Q[i-1][a];if(c==q){run++;if(run==5)p+=3;else if(run>5)p++}else run=1}}
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){dk+=Q[y][x];if(x&&y&&Q[y][x]==Q[y][x-1]&&Q[y][x]==Q[y-1][x]&&Q[y][x]==Q[y-1][x-1])p+=3}
  return p+10*Math.floor(Math.abs(dk*100/(n*n)-50)/5);
 }
 let best=null,bp=1e9;
 for(let m=0;m<8;m++){const Q=app(m),p=pen(Q);if(p<bp){bp=p;best=Q}}
 return best;
}
window.QRX={
 make,
 svg(t,px){const Q=make(t);if(!Q)return'';const n=Q.length,s=px/(n+8);let d='';
  Q.forEach((r,y)=>r.forEach((c,x)=>{if(c)d+=`M${x+4} ${y+4}h1v1h-1z`}));
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 ${n+8} ${n+8}"><rect width="${n+8}" height="${n+8}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`},
 url(){return localStorage.su||'https://mhmedatef080-maker.github.io/Shop/store.html'}
};
})();
