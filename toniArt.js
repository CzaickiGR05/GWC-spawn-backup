import {printSurface,fitPrint} from './printBudget'
// The painted lightboxes, rough common brick, leaded glass and the whitewashed boot.
const sheet=printSurface(2048,2048),p=sheet.getContext('2d');fitPrint(p)
export const toniPrint={source:sheet},rects=[]
let seed=1956;const r=()=>((seed=seed*16807%2147483647)/2147483647)
function start(x,y,w,h,c){p.restore();p.save();p.translate(x,y);p.beginPath();p.rect(0,0,w,h);p.clip();rects.push([x,y,w,h]);p.fillStyle=c;p.fillRect(0,0,w,h)}
function noise(w,h,n){for(let i=0;i<n;i++){p.fillStyle=r()>.45?'#fae3cf22':'#20121536';p.fillRect(w*r(),h*r(),1+3*r(),1+2*r())}}
p.save();start(0,0,1024,1024,'#b49b80');for(let i=0;i<24;i++)for(let j=-1;j<9;j++){
let x=128*j+(i%2)*64,y=i*1024/24;p.fillStyle='#553b31';p.fillRect(x+2,y+1,125,40);p.fillStyle=['#98563b','#864b34','#a66446','#854832','#ac7051','#854e3e','#9e6548','#925742'][Math.floor(r()*8)];p.fillRect(x+2,y+3,124,38);p.fillStyle='#ffdaad66';p.fillRect(x+4,y+3,120,2);for(let a=0;a<60;a++){p.fillStyle=r()<.45?'#ffc79416':'#4b190e1b';p.fillRect(x+6+r()*93,y+5+r()*28,r()*29,r()*7)}}noise(1024,1024,124000)
for(let [j,l] of ['ITALIAN RESTAURANT','Cocktail Bar','PIZZA  PASTA  STEAKS','Mangia Italiano','EST. 1956','EXIT'].entries()){
 let c=j%2?'#bc0a24':j===4?'#242432':'#fff1dc';start(1024,j*180,1024,180,c);p.textAlign='center';p.textBaseline='middle';p.fillStyle=j%2||j===4?'#fff8d9':'#201d24';p.font=j%2&&j!==5?'italic bold 144px Georgia, serif':'900 150px Arial, sans-serif';p.fillText(l,512,96,916);p.strokeStyle=j%2?'#ffcc9099':'#3c251fa6';p.lineWidth=5;p.strokeRect(10,10,1004,160);noise(1024,180,3200)
}
for(let j=0;j<2;j++){
start(j*512,1024,512,608,'#713d28');let fill=p.createRadialGradient(189,312,8,243,309,347);fill.addColorStop(0,j?'#d6d3ab':'#ffc773');fill.addColorStop(.62,j?'#97aa9b':'#d9933c');fill.addColorStop(1,j?'#515b61':'#655330');p.fillStyle=fill;p.fillRect(0,0,512,608)
for(let i=0;i<55;i++){p.fillStyle=['#19492627','#fffda516','#a93c2c24','#ffdda71b'][i%4];p.beginPath();p.ellipse(512*r(),608*r(),20+r()*133,20+r()*202,2*r(),0,6.29);p.fill()}
if(j)for(let x of [139,365]){for(let i=0;i<4;i++){p.fillStyle='#556343';p.beginPath();p.ellipse(x+40*Math.sin(1.6*i),215+44*Math.cos(1.6*i),27,52,-i*1.6,0,6.29);p.fill()}for(let k=0;k<5;k++)for(let i=0;i<5-k;i++){p.fillStyle=['#61232d','#6c4045','#3c242d'][i%3];p.beginPath();p.arc(x+(i-2+.5*k)*25,253+k*24,14,0,6.29);p.fill()}}
noise(512,608,68000);p.strokeStyle='#241d15';p.lineWidth=j?3:8;for(let s of [-1,1])for(let i=-4;i<7;i++){p.beginPath();p.moveTo(i*256,0);p.lineTo(i*256+512*s,608);p.stroke()}
p.strokeStyle='#513328';p.lineWidth=20;p.strokeRect(2,2,508,604)}
start(1024,1080,512,706,'#ffffff00');p.fillStyle='#eddbb8';p.fill(new Path2D('M44 141 L21 98 45 94 43 70 103 66 138 32 162 48 206 14 269 42 254 76 213 101 198 151 240 189 275 246 315 284 353 288 341 307 446 366 477 413 441 399 396 375 361 403 364 439 399 467 368 491 339 538 303 550 324 479 291 416 268 403 246 364 222 369 182 309 143 276 127 192 85 152 65 172Z M142 538 L299 514 263 593 265 626 207 602 120 553 Z M82 353 L114 323 128 410 85 437Z'));p.globalCompositeOperation='destination-out';noise(512,706,37000)
start(1536,1080,512,706,'#e9c892');for(let i=0;i<6;i++){let y=283+i*32;p.fillStyle=['#df915f','#713a39','#d4a561','#98472f'][i%4];for(let j=0;j<9;j++)p.fillRect(j*63-20,y-68*r(),61,211)}p.fillStyle='#44536a';p.fillRect(0,541,512,170);p.fillStyle='#773e30';p.fillRect(280,74,67,311);p.beginPath();p.moveTo(268,74);p.lineTo(311,0);p.lineTo(356,74);p.fill();for(let i=0;i<32;i++){p.fillStyle='#c5bab18c';p.fillRect(500*r(),557+r()*140,80,3)}noise(512,706,29000)
start(0,1632,1024,416,'#302b2a');for(let i=0;i<16;i++)for(let j=0;j<7;j++){p.fillStyle=['#241e1b','#221e20','#252120','#2a2421'][Math.floor(4*r())];p.fillRect(i*64+1,j*59.42+1,62,57.4)}noise(1024,416,23000)
start(1024,1786,1024,262,'#211d1b');for(let i=0;i<8;i++)for(let j=0;j<2;j++){p.fillStyle='#f7efe1';p.beginPath();for(let k=0;k<6;k++){let a=k*1.0472;p.lineTo(i*128+64+48*Math.cos(a),j*131+65+49*Math.sin(a))}p.fill()}
