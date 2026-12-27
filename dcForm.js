import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
import {sites} from './dcAtlas'
export const schema='u16',local=true,surfaces={ironDC:'cdn/texture-iron.png.pbr.json',brickDC:'cdn/texture-brick.png.pbr.json',rockDC:'cdn/texture-stone.png.pbr.json',oakDC:'cdn/texture-oak.png.pbr.json'},shader=material(surfaces,{},0,{recolor:Object.keys(surfaces)})
export function mesh(m,l,t){build(m,g=>{
let i=t.dcForm,o=sites[i],k=o?.k,A='#dfac50',B='#182536',W='#ebe3cc',G='#64ecff',D='#344552',M='ironDC',S='rockDC',F=i>99||l>3,dark=o?.z>200&&o.x>1450&&o.x<3000,wall=dark?'#52434a':W,glass=dark?'#223147':'#276187',C=(c,s=null,e=0)=>{g.surface(s,4).color(c).metalness(s===M?.66:.1).roughness(s?.57:.22).emissive(c,e)},box=(x,y,z,w,h,d,b=0)=>g.box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2],b),p=(x,y,z,r,h,b=r,n=12)=>g.cylinder([x,y,z],[x,y+h,z],r,b,n),ring=(x,y,z,r,b)=>g.torus([x,y,z],[0,1,0],r,b,32),rad=(n,f)=>{for(let j=0;j<n;j++){g.save();g.rotate(0,j*6.283185/n,0);f(j);g.restore()}}
if(i===100){C(A,M,.34);g.sphere([0,0,0],13,32);C('#ffd576',null,.6);rad(8,()=>g.torus([0,0,0],[1,0,0],13.2,.17,36));g.rotate(0,0,.29);ring(0,0,0,16,1);return}
if(i===101){C(B,M);box(0,0,0,3,1,1,.12);C(G,null,2);box(0,1,0,2.7,.12,.8);box(0,1,-.45,2.7,.8,.11);return}
if(i===102){C(G,null,2);g.sphere([0,0,0],2,16);rad(5,()=>g.torus([0,0,0],[1,.6,0],3,.055,28));return}
if(i===103){C(B,M);p(0,0,0,.13,7);box(0,7,.9,.26,.21,2);C('#ffe1a0',null,3);box(0,6.9,1.5,.35,.15,1);return}
if(i===104){C('#952822',M);box(0,.3,0,2,1,4,.17);C(B);box(0,1,0,1.8,.76,2.5,.23);for(let a of [-1,1])for(let b of [-1,1])g.cylinder([a*.87,.41,b*1.3],[a*1.08,.41,b*1.3],.39,.39,10);return}
if(i===105){C('#234562');box(0,0,0,.47,1.44,.31,.1);C('#bd896a');g.sphere([0,1.61,0],.18,8);return}
if(i===106){C('#333c48');box(0,-.24,0,24,.26,120);for(let a of [-1,1]){C(W);box(a*10,.02,0,.16,.02,120);C(A);box(a*.2,.02,0,.14,.02,120);for(let j=-5;j<=5;j++)box(a*5,.02,j*10,.12,.025,4)}return}
if(i===107){C('#633622','oakDC');p(0,0,0,.5,8,.3,7);for(let j=0;j<4;j++){C(['#295343','#406532','#578643','#75a049'][j]);p(0,4+j*2,0,4-j*.67,6,0,8)}return}
if(i===108){C(A,M);for(let j=0;j<8;j++){p(j*.3-1,1,0,.12,1+j%3*.5);p(j*.3-1,2+j%3*.5,0,.13,.55,0)}C(B,M);p(0,0,0,1.6,1);return}
if(i===109){C('#ffc848',null,3);rad(6,()=>g.tube([[0,0,0],[.7,1,2],[.1,.8,1],[1.3,2,3]],.05,5));return}
if(i===110){C('#ffedab',null,2);p(0,0,0,1,320,10);return}
if(i===111){C(G,null,2);ring(0,0,0,63,1);return}
if(i===112){C(A,M);box(0,0,0,3,.28,6);C(B);for(let j=-9;j<10;j++)box(0,.28,j*.3,2.7,.08,.26);return}
if(k==='park'){C("#a89b89",S);box(0,0,0,12,.07,96);for(let a of [-1,1])for(let j of [-36,-20,20,36]){C(B,M);box(a*7,0,j,1,.45,4,.1);C(A,M);box(a*7.5,.45,j,.1,.65,4);C("#346b35");box(a*10,0,j,3,1.2,13,.28)}for(let a of [-1,1])for(let j=-3;j<=3;j++){C('#613622','oakDC');p(a*32,0,j*12,.5,7);C('#518744');g.sphere([a*32,8,j*12],[5,6,5],10)}C(W,S);p(0,0,0,11,.7);C(G);p(0,.7,0,10,.12);C(A,M);p(0,.8,0,2,8,.4);return}
if(['fort','dog','crystal'].includes(k)){let r=k==='dog'?4:32;rad(28,j=>{if(j<2||j>26)return;g.translate(0,0,r-j%4);g.rotate(.05+(j%5)*.095,0,0);C(j%2?G:'#c1edff',null,.26);p(0,-2,0,r*.147,r*(.85+j%7*.29),r*.127,5);p(0,r*(.85+j%7*.29)-2,0,r*.127,r*.37,0,5)});C(G,null,.7);for(let j=1;j<=3;j++)ring(0,.07,0,r*j*.27,.09);return}
if(['bat','ice','doom','flash','sea','titans','dome','bat2'].includes(k)){C(k==='sea'?G:k==='flash'?'#ad1927':D,M);rad(32,j=>{if(j>1&&j<31)box(0,0,28,5.7,16,1);C(A,M);p(2.7,0,27,.4,17);C(k==='sea'?G:k==='flash'?'#ad1927':D,M)});p(0,16,0,30,2);if(k==='titans'){box(0,18,0,34,118,34);box(0,136,0,94,35,34);C(G);for(let j=0;j<36;j++)box(0,19+j*4,0,j<30?34.4:94.4,.7,34.4)}else{g.sphere([0,18,0],[30,15,30],28);C(k==='doom'?A:G,null,1);ring(0,16,0,30,.55)}if(k==='bat'){C('#867466','brickDC');box(0,29,0,48,16,28);for(let a of [-1,1]){p(23*a,18,0,8,33);C(B);p(23*a,51,0,9,19,0)}}if(k==='sea')rad(12,()=>{C(G,null,.6);p(0,0,67,6,38,2);p(0,38,67,2,8,0)});return}
if(k==='barn'||k==='hangar'||k==='villa'){C(k==='barn'?'#a92b23':wall,'oakDC');box(0,0,0,32,11,22);C(B);for(let a of [-1,1]){g.save();g.translate(0,14,a*6);g.rotate(a*.48,0,0);box(0,0,0,35,.7,14);g.restore()}C(W);box(0,0,11,10,8,.4);if(k==='barn'){p(24,0,0,3,22);p(24,22,0,4,3,0);C(A);for(let j=0;j<80;j++)box(0,0,-15-j*.49,95,1,.25)}return}
if(k==='wheel'){C('#cf263c');g.torus([0,32,0],[0,0,1],29,.8,40);for(let j=0;j<20;j++){g.rotate(0,0,0);let x=29*Math.sin(j*.314),y=32+29*Math.cos(j*.314);g.cylinder([0,32,0],[x,y,0],.18,.18,5);box(x,y,0,4,3,3)}return}
if(k==='dock'){C('#744b31','oakDC');box(0,-1,0,26,1,95);return}
let h=k==='lex'?253:k==='planet'?108:k==='spire'?144:k==='gold'?120:k==='office'?68:i>=120?20+i%7*9:20
if(i>=120){dark=i>=127;wall=dark?'#574855':'#ccbb99';glass=dark?'#213046':'#316483'}
C(wall,dark?'brickDC':S);box(0,0,0,45,10,41,.4);C(glass,M);box(0,10,0,41,h-10,37,.4);C(dark?'#93745c':W,M);for(let j=11;j<h;j+=4)box(0,j,0,41.5,.6,37.5);for(let a of [-1,1])for(let j=-4;j<=4;j++){C(j%2?wall:A,M);box(j*5,0,a*19,1,h+2,1);box(a*21,0,j*4.5,1,h+2,1)}C(B);box(0,0,20.6,12,7,.4);C(A,M);box(0,7,22,17,1,6);box(0,h,0,44,2,40);if(k==='planet'||k==='lex'||k==='gold'){for(let j=0;j<4;j++){C(glass,M);box(0,h+2+j*6,0,35-j*6,6,34-j*6);C(A,M);box(0,h+7+j*6,0,36-j*6,1,35-j*6)}if(k!=='planet')p(0,h+26,0,6,48,0)}if(k==='castle'||k==='jail'||dark)for(let a of [-1,1])for(let b of [-1,1]){C(wall,S);p(a*20,0,b*18,6,h+8);C(B,M);p(a*20,h+8,b*18,7,k==='jail'?2:18,0)}if(k==='plant'){C('#953521','brickDC');for(let a of [-1,1])p(a*12,20,0,4,56,2)}if(k==='fair'){g.sphere([0,38,0],17);p(28,0,0,4,75,0)}if(k==='clock'){p(0,20,0,12,65,10,4);g.sphere([0,72,9],[7,7,1])}
})}
