import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
import {height,vents,cut} from './living'
export const schema='bool', local=true,bounds=340
export const surfaces={cliff:'cdn/texture-stone.png.pbr.json',ore:'cdn/texture-iron.png.pbr.json',sand:'cdn/texture-cracked-dry-clay.png.pbr.json',grass:'cdn/texture-grass.png.pbr.json'}
export const shader=material(surfaces,{},0,{recolor:['cliff','ore','sand','grass'],fragment:`let q=c.local;let d=length(q.xz);let w=color_l(c.thing);if(w>0. && (q.y< -103. && d<36. || q.y>98.)){s.emissive+=vec3f(.06,3.,.74)*(1.-smoothstep(0.,4.,abs(d-w*78.)));}if(q.y< -101.&&length(q)<110.){s.emissive+=vec3f(.01,2.,.26)*color_c(c.thing);}if(abs(q.z)>86.&&length(q)<110.1){s.color+=vec3f(.08,.41,.54)*pow(1.-abs(dot(normalize(camera.at-c.at),s.normal)),3.);}`})
export function mesh(m){build(m,g=>{
const {sin,cos,hypot:H,abs:A,PI}=Math,T=PI*2;let seed=3,r=()=> (seed=seed*16807%2147483647)/2147483647
function paint(col,tex=null,glow=0){g.surface(tex,tex==='sand'?5:3).color(col).roughness(tex==='ore'?.29:.84).metalness(tex==='ore'?.63:0).emissive(col,glow)}
let green='#087961',gold='#fff298',ice='#c2ddd4';function metal(){paint(green,'ore')}function rock(){paint(ice,'cliff')}
function pt(i,j){let a=T*i/260,b=PI*(j/130-.5),n=[sin(a)*cos(b),cos(a)*cos(b),sin(b)],h=height(n);return n.map(v=>v*h)}
let rows=Array.from({length:131},(_,j)=>Array.from({length:261},(_,i)=>pt(i,j)))
for(let j=0;j<130;j++)for(let i=0;i<260;i++){let [x,y,z]=rows[j][i],d=H(x,z);if(y<0&&d<60)paint(cut(x,z)<0?'#73432d':d>42?'#b56e3f':'#efbd7a','sand');else if(A(z)>86&&H(x,y,z)<110.1){paint('#078f9e');g.roughness(.14)}else if(y>0&&d<32)paint('#285955','cliff');else if(H(x,y,z)>118)paint('#587a61','cliff');else paint(A(z)>82?'#bedddd':A(z)<7?'#8cca49':'#298749','grass');g.quad(rows[j][i],rows[j][i+1],rows[j+1][i+1],rows[j+1][i])}
for(let i=0;i<1550;i++){let a=r()*T,b=Math.asin(r()*2-1),n=[sin(a)*cos(b),cos(a)*cos(b),sin(b)],h=height(n);if(A(n[2])>.76||n[1]>.95||n[1]<-.84||vents.some(v=>n.reduce((t,x,j)=>t+x*v[j],0)>.996))continue;let l=1+r()*4;g.save().translate(...n.map(v=>v*(h-.67))).rotate(Math.acos(n[1]),Math.atan2(n[0],n[2]),0);paint('#473729');g.cylinder([0,0,0],[0,l,0],.31,.16,5);paint(['#155843','#2ba75c','#1e784d','#619c42'][i%4]);g.sphere([0,l,0],[l*.71,l*.52,l*.68],6);if(i%5===0){paint('#50ffc1',null,.41);for(let k=-1;k<2;k++)g.cylinder([0,0,0],[k*.65,1+r(),.32],.19,0,5)}g.restore()}
for(let v of vents){let p=v.map(x=>x*height(v));paint('#79ffb2',null,2);g.torus(p,v,3,.19,24);for(let i=0;i<9;i++)g.cylinder(p.map(x=>x+r()*3-1.5),p.map((x,j)=>x+v[j]*(4+r()*10)),.12,.01,5)}
g.translate(0,112,0);function cyl(y,h,r,R=r){g.cylinder([0,y,0],[0,y+h,0],r,R,48)}function box(x,y,z,w,h,d){g.box([x-w,y-h,z-d],[x+w,y+h,z+d],.065)}
rock();cyl(-8,7.98,10,9);metal();cyl(0,3,6,5);cyl(3,1,7,5);cyl(4,6,3.7,2.65);cyl(9,2,3,4);g.sphere([0,14,0],[5,4.7,5],40);cyl(18,2,1.6,2.1);cyl(20,.6,2.8);g.cylinder([0,14,3],[0,14,6],2.95,2.36,40);for(let s of [-1,1])g.tube([[s*3,4,0],[s*6,7,0],[s*6,14,0],[s*4,14,0]],.24,10);paint('#abff41',null,1);g.torus([0,14,6],[0,0,1],2.18,.18,48);paint(gold,null,3);g.sphere([0,14,6],[2,2,.46],32)
for(let i=0;i<4;i++){g.rotate(0,T/4,0);metal();box(0,-.39,21,3,.39,13);for(let k=-1;k<=1;k+=2){rock();box(k*3,-.23,21,.31,.43,13);paint('#79ffc0',null,1);box(k*2.65,.01,21,.065,.02,13);for(let z=10;z<32;z+=4){metal();box(k*3,.48,z,.16,.5,.26)}g.tube([[k*3,.97,9],[k*3,.97,33]],.082,8)}for(let j=1;j<=5;j++){g.save().rotate(0,j*T/24,0);rock();box(0,-4,29,4,4,2);metal();box(0,-2,29,3.6,2.5,2.2);rock();g.tube([[0,-6,20],[0,1,27],[0,1,32]],[[ -1,-.55],[1,-.55],[1,.55],[-1,.55]],8);paint('#ffb545',null,2);box(0,-3,26.6,3,.26,.2);g.restore()}}
for(let j=0;j<4;j++){paint(j%2?gold:green,j%2?null:'ore',j%2?1:0);g.torus([0,-5.79+j*.21,0],[0,1,0],15+j*1.9,.26,64)}
for(let i=0;i<22;i++){let x=9+r()*5;paint(i%3?'#74cbda':'#d4ffff',null,.22);g.tube([[x,13,-39],[x,12,-34],[x,9,-32],[x,-1,-31],[x*.88,-4,-25]],.27,6)}
})}
