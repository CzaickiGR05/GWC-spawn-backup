import {printSurface,fitPrint} from './printBudget'
function lettershop(){
// Hand-set window glass, leaf shadows and the painted tree behind the reading table.
const canvas=printSurface(2048,2048),p=canvas.getContext('2d');fitPrint(p)
const signs=[]
let seed=4827;const rnd=()=>((seed=16807*seed%2147483647)/2147483647)
function tile(x,y,w,h){p.restore();p.save();p.translate(x,y);p.beginPath();p.rect(0,0,w,h);p.clip();signs.push([x,y,w,h])}
p.save();for(let [j,label] of ['Events','Classes','Rituals','Supplies','Services','Magical Apothecary','824','OPEN'].entries()){
 let w=j===5?1024:512,h=160;tile(j===5?0:(j%2)*512,(j===5?3:Math.floor(j/2)+(j>5?1:0))*160,w,h)
 p.font=(j===6?'bold 130px Arial':'italic 126px Georgia,serif');p.textAlign='center';p.textBaseline='middle';p.fillStyle=j===6?'#fff5dc':'#d4ed88';p.shadowColor='#192f19';p.shadowBlur=5;p.shadowOffsetY=4;p.fillText(label,w/2,83,w-46)
}
tile(0,832,1024,320);let wash=p.createRadialGradient(512,142,78,512,142,544);wash.addColorStop(0,'#ffebd9');wash.addColorStop(.69,'#f6d8c6');wash.addColorStop(1,'#c79067');p.fillStyle=wash;p.fillRect(0,0,1024,320);for(let i=0;i<18000;i++){p.fillStyle=rnd()>.6?'#74291009':'#fff4dd0f';p.fillRect(rnd()*1024,rnd()*320,3,3)}
tile(0,1152,1024,896);let sky=p.createLinearGradient(0,0,0,896);sky.addColorStop(0,'#132535');sky.addColorStop(.66,'#627880');sky.addColorStop(1,'#273a41');p.fillStyle=sky;p.fillRect(0,0,1024,896)
function dot(x,y,w,h,c,a=0){p.fillStyle=c;p.beginPath();p.ellipse(x,y,w,h,a,0,6.29);p.fill()}
dot(704,246,115,115,'#fbe6b5');for(let i=0;i<490;i++)dot(rnd()*1024,rnd()*661,rnd()*1.7,rnd()*1.8,'#fcd29690')
function branch(x,y,r,len,a,n){let u=x+Math.sin(a)*len,v=y-Math.cos(a)*len;p.lineCap='round';p.lineWidth=r;p.strokeStyle=n>1?'#22242a':'#1e2d2b';p.beginPath();p.moveTo(x,y);p.quadraticCurveTo(x+Math.sin(a-.24)*len*.62,y-Math.cos(a-.24)*len*.62,u,v);p.stroke();if(n>0){for(let s of [-1,1])branch(u,v,r*.67,len*(.58+.24*rnd()),a+s*(rnd()*.66+.34),n-1)}else for(let k=0;k<14;k++)dot(u+(rnd()-.5)*99,v+(rnd()-.5)*54,4+rnd()*11,2+rnd()*6,['#24423a','#152e2c','#384c3b','#486045','#203d36'][k%5],rnd()*2)}
for(let i=0;i<220;i++)dot(rnd()*1024,748+rnd()*155,40,111,'#24363885',rnd());branch(488,934,109,345,.031,7);branch(495,713,54,235,-.9,6);branch(490,650,62,226,1.01,6);for(let j=0;j<120;j++)dot(rnd()*1024,rnd()*690,2,2,'#e8d389a0')
// A staggered flagstone floor with moss-green painted mortar and chipped rims.
tile(1024,0,1024,2048);p.fillStyle='#78824d';p.fillRect(0,0,1024,2048);let cells=[];for(let i=0;i<96;i++)cells.push([((i%8+.2+.6*rnd())*128),((Math.floor(i/8)+.16+.68*rnd())*2048/12)])
for(let [x,y] of cells){let poly=[[0,0],[1024,0],[1024,2048],[0,2048]]
 for(let [u,v] of cells){if(x===u&&y===v)continue;if(Math.abs(x-u)>440||Math.abs(y-v)>480)continue
 const dst=([a,b])=>(a-(x+u)/2)*(u-x)+(b-(y+v)/2)*(v-y);let next=[];for(let i=0;i<poly.length;i++){let a=poly[i],b=poly[(i+1)%poly.length],l=dst(a),r=dst(b);if(l<=0)next.push(a);if((l>0)!==(r>0))next.push([a[0]+(b[0]-a[0])*l/(l-r),a[1]+(b[1]-a[1])*l/(l-r)])}poly=next}
 let c=()=>{p.beginPath();for(let i=0;i<poly.length;i++){let a=poly[i],b=poly[(i+1)%poly.length],r=poly[(i+poly.length-1)%poly.length];p.lineTo(a[0]*.76+r[0]*.24,a[1]*.76+r[1]*.24);p.quadraticCurveTo(a[0],a[1],a[0]*.76+b[0]*.24,a[1]*.76+b[1]*.24)}p.closePath()}
 c();p.fillStyle=['#767777','#8e8982','#797d78','#737678','#93938c'][Math.floor(rnd()*5)];p.fill();for(let [w,f] of [[23,'#adb29565'],[15,'#333931b5'],[10,'#747f4c'],[6,'#9ba058']]){p.lineWidth=w;p.strokeStyle=f;p.stroke()}}
p.restore()
return {handbill:{source:canvas},signs}
}
export const {handbill,signs}=lettershop()
