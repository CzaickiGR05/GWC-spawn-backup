import {garden} from './silverGrove'
import {watchtower} from './watchtower'
import {platform} from './circuit'
import {ground,mat,zone,path,rand,sites,sin,cos,floor,hypot,max,abs} from './overworld'
export const colors='73ad42 815531 bc9056 838384 326128 c59e63 eed894 c55932 f6fbff 32211e 15303a 87312d f65414 271935 babcb6 39e4ec e02c28 68bce2 ece6ab feabd8 8e42e8 ffd435 4aa894 27232b 57bd35 9caba1 482c19 382819 e4ce91 858382 828379 af671f 815531 000000 584e4c a2a89f 7b8379 94a18d'.split(' ')
export function structures(B,lighting=false){let x,z,y,b=(a,h,c,w,H,d,k)=>B(x+a,y+h,z+c,w,H,d,k),site=i=>{[,x,z]=sites[i];y=ground(x,z)},post=(a,c,h,k)=>b(a,0,c,1,h,1,k)
for(let [u,v] of [[42,62],[0,67]]){B(u,7,v,9,.3,17,2);for(let i of [-1,1]){B(u+i*4,8,v,.35,.4,17,1);for(let j=-8;j<=8;j+=4)B(u+i*4,4,v+j,.5,4,.5,1)}}
for(let j=0;j<12;j++){B(-95+j*1.4,4,19,1,1,1,10);B(-95+j*1.4,5,19,.35,.7,.35,15)}
site(0);b(0,.02,0,92,.12,72,5)
for(let s of [-1,1]){
b(s*27,0,36,38,3,1,7);b(s*27,3,36,38,1,1,17);b(s*46,0,0,1,4,72,7)
let a=s*7;b(a,0,36,4,10,4,24);b(a,10,36,6,6,6,24);for(let i of [-1,1]){b(a+i,0,36,2,2,6,4);b(a+i*1.5,13,39,1.4,1.4,.2,23);b(a+i,11,39,1,1.5,.2,23)}b(a,11.8,39,2,1,.2,23)
for(let i=0;i<16;i++){let u=s*34;b(u, i*.96,3.59,.94,1,.71,9);for(let side of [-1,1])b(u+side*(15-i)*.38,i*.96,3.52,1,1,.69,17)}
for(let i of [-1,1]){b(s*34+i*3.65,0,8,.53,.59,.53,9);b(s*34+i*3.65,.59,8,.77,.77,.77,21)}
for(let i=-3;i<=3;i++){b(s*34+i*.51,.16,8+abs(i)*.36,.51,.08,.53,21);b(s*34+i,.14,7.94,1,.019,1.39,i%2?16:8)}
for(let i=0;i<4;i++){let u=s*(13+i%2*16),v=15+floor(i/2)*12;for(let l of [-4,4])post(u+l,v,5,2);for(let j=0;j<6;j++)for(let k=-5+j;k<=5-j;k++)b(u+k,5+j,v,1,1,11-j*2,(k+j)%2?16:8);post(u,v,13,2);b(u+1,12,v,2,1,1,16)}
}platform(B)
b(0,0,-4,7,39,7,7);for(let i=0;i<6;i++)b(0,39+i,-4,13+(i%5?0:3),1,13+(i%5?0:3),i%5?15:8);post(0,-4,50,9)
let glyph={S:'111100111001111',T:'111010010010010',E:'111100110100111',V:'101101101101010',W:'101101111111101',O:'111101101101111',R:'110101110101101',L:'100100100100111',D:'110101101101110',"'":'010010000000000'};Array.from("STEVE'S WORLD").forEach((c,i)=>{let g=glyph[c];if(g)for(let j=0;j<15;j++)if(g[j]==='1')b(j%3*.62-.62,38-i*2.84-floor(j/3)*.48,-.4,.62,.48,.25,21)})
b(-22,0,0,5,11,4,22);b(-22,11,0,6,6,5,22);b(-22,12,3,1,2,2,22);for(let s of [-1,1])b(-22+s*1.5,14,2.5,1,1,.3,23);b(-26,8,0,2,10,2,22);b(-26,18,0,3,4,3,12)
site(2);watchtower(b)
for(let i of [1,5,6,3]){site(i);let w=i===3?27:i===2?6:4,d=i===3?16:w,H=i===3?21:i===2?23:5,K=i===1?2:9;for(let n=0;n<(i===3||i===2?1:8);n++){let a=n?Math.round(19*sin(n*.785)):0,c=n?Math.round(19*cos(n*.785)):19;if(w>=6)a=c=0
b(a,0,c,2*w,H,2*d,i===6?25:K);for(let s of [-1,1]){b(a+s*w,0,c,1,H,2*d,1);for(let l=0;l<H;l+=6){b(a,l,c,2*w+1,1,2*d+1,3);for(let u=2;u<w;u+=4)b(a+s*u,l+2,c+d,2,2,.25,17)} }
b(a,0,c+d,2,3,.3,1);for(let l=0;l<Math.min(6,d);l++)if(i!==6||l%2===0)b(a,H+l,c,w*2+3-l,1,2*d+3-2*l,i===5?8:1)
if(i===6)for(let j=0;j<6;j++){b(a+2,2+j*.33,c+d,2,.07,1,8);b(a+1+j*.33,2,c+d,.06,2,1,8)}}
if(i===1||i===5||i===6){for(let s of [-1,1])post(s*2,0,4,1);b(0,4,0,5,1,1,2);b(0,2,0,1.5,2,1.5,21);b(7,0,4,4,2,4,3);b(7,2,4,2,1,2,12);for(let j=0;j<8;j++)b(-10+j*.8,0,4,.7,.65,8,j%3?24:i===5?16:17)}}
site(7);for(let i=0;i<14;i++){b(0,10+i,-6,34-i,1,24-i,10);for(let s of [-1,1]){b(s*13,0,-4,5,13,22,23);b(s*(6+i%6),0,i-7,1,.35,3,15);post(s*6,i-8,i%4?1:6,i%4?10:3)}}
site(8);for(let s of [-1,1]){b(s*5,0,0,2,17,2,13);b(0,s>0?16:0,0,11,2,2,13);for(let i=0;i<9;i++)post(s*(9+i*2),-9,5+floor(rand(i,s)*16),10)}b(0,1,0,8,15,.6,20);b(-14,9,-7,26,2,5,11);for(let i=-24;i<0;i+=7)b(i,0,-7,3,10,4,11);for(let i=0;i<35;i++)b(i-18,.1,12+3*sin(i*.3),1,.17,4,12)
site(9);for(let i=0;i<10;i++){let u=25*cos(i*.628),v=25*sin(i*.628),h=18+i%4*5;b(u,0,v,4,h,4,13);b(u,h+1,v,2,2,2,20)}
for(let [u,v,h] of [[210,167,24],[137,104,ground(137,104)]]){B(u,h,v,7,.6,7,13);B(u,h+.6,v,5,.1,5,20);B(u,h,v,1,4,1,23)}
for(let [u,v,k] of [[-112,185,6],[-173,107,25],[0,-251,22]]){let h=ground(u,v);for(let l=0;l<10;l++)B(u,h+l,v,26-l*2,1,26-l*2,k);for(let s of [-1,1]){B(u+s*9,h,v+9,6,13,6,k);B(u+s*9,h+5,v+12,4,2,1,k===6?7:15);B(u+s*9,h+3,v+12,2,6,1,k===6?7:15)}}
if(lighting)return
let grove=garden();for(let row of grove.timber)B(...row);for(let row of grove.leaves)B(...row)
for(let i=0;i<3300;i++){let u=floor(rand(i,32)*460)-230,v=floor(rand(i,8)*450)-225,h=ground(u,v),k=zone(u,v);if(k===4||abs(u-42)<20&&v>45&&v<84||h<1||hypot(u-137,v-104)<12||path(u,v)||k===9||k===8||k===11||k===7||abs(u-42)<54&&abs(v)<52||sites.some(([,a,c])=>hypot(u-a,v-c)<(a===121?38:26)))continue
let H=k===12?16:k===10?3:5+i%5,K=k===4?14:k===13?19:k===3&&i%8===0?16:k===5?4:4;B(u,h,v,1,H,1,k===10?4:k===4?25:1);if(k===10)continue;for(let j=0;j<3;j++){let w=k===5?5-j*2:7-j*2;B(u,h+H-3+j*2,v,w,2,w,K,true);if(k===5)B(u,h+H-1+j*2,v,w,.25,w,8,true)}if(k===4||k===12)for(let j=-2;j<=2;j+=2)B(u+j,h+H-7,v+3,1,5,.4,k===4?25:4,true)}
}
