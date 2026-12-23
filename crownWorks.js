import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const local=true,schema='bool'
export const shader=material({}, {},0,{fragment:`s.color*=.75+.37*grained(c.at.xz*5.+c.at.y).x;if(s.emissive.r>2.){s.emissive*=.12+smoothstep(.5,.88,sin(camera.time*3.));}`})
const limits=[[0,-44.36,62,.28,1],[30.86,-20,.28,49,1],[6,4.36,50,.28,1],[-18.86,1,.28,7,1],[-25,-1.64,12,.28,1],[-30.86,-23,.28,43,1]]
const units=[-18,-11,12,19],core=[0,-25,12,10,5.6]
export function roof(add,X,Z){add(X,216,Z,{crownWorks:true});for(let [x,z,w,d,h] of [...limits,core,...units.map(x=>[x,-18,4.6,10,2.6]),[-2,-35,2,2,1]])add(X+x,216+h/2,Z+z,{tinsel:24,passable:false,size:[w,h,d]});for(let x of units)for(let z of [-16,-20])add(X+x,218.62,Z+z,{airRotor:true});for(let x of [-3,3])add(X+x,218.9,Z-19.4,{color:[.92,.1,79],'light/lamp':{range:7,intensity:13,castShadow:false}})}
export function mesh(m){build(m,g=>{
const dark=[.3,.018,237],tin=[.65,.023,241],cap=[.82,.017,245],gold=[.79,.154,79],cold=[.44,.05,214]
function b(c,x,y,z,w,h,d,r=0){g.color(...c);g.box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2],r)}function rod(c,a,e,r,t=r){g.color(...c);g.cylinder(a,e,r,t,12)}
function red(x,y,z){rod(dark,[x,y,z],[x,y+.4,z],.094);g.emissive(.79,.24,26,6);rod([.76,.23,28],[x,y+.4,z],[x,y+.67,z],.112);g.emissive(0,0,0,0)}
g.metalness(.43);g.roughness(.48)
for(let [x,z,w,d] of limits){b(dark,x,-.19,z,w,1.19,d);b(tin,x,.94,z,w+.12,.09,d+.12)}for(let [x,z] of [[-30.8,-44],[30.8,-44],[30.8,4],[-18.8,4],[-30.8,-1.7]])red(x,1,z)
for(let x of units){b(dark,x,0,-18,4.7,.32,10.2);b(tin,x,.3,-18,4.6,2.3,10,.07);b(cap,x,2.56,-18,4.72,.1,10.1);for(let s of [-1,1]){b(dark,x+s*2.31,.54,-18,.06,1.8,9.72);for(let j=0;j<13;j++)b(cold,x+s*2.36,.59+j*.13,-18,.08,.048,9.68)}for(let j=-2;j<=2;j++){b(cap,x+j*.84,.41,-12.98,.81,1.96,.06);b(dark,x+j*.84+.29,1.28,-12.93,.06,.34,.06)}b(gold,x,2.17,-12.93,3.9,.1,.05)
for(let z of [-16,-20]){rod(dark,[x,2.64,z],[x,2.68,z],1.79);for(let j=1;j<=7;j++){g.color(...tin);g.torus([x,2.89,z],[0,1,0],j*.24,.021,32)}for(let j=-1;j<=1;j++){let a=j*1.047;rod(tin,[x-1.72*Math.sin(a),2.91,z-1.72*Math.cos(a)],[x+1.72*Math.sin(a),2.91,z+1.72*Math.cos(a)],.03)}}
let end=x>0?-26:-28;b(tin,x,.62,(end-23)/2,1.53,1.25,-23-end);b(tin,(x+Math.sign(x)*6)/2,.61,end,Math.abs(x)-4.4,1.27,1.56);for(let j=7;j<Math.abs(x);j++)b(cap,Math.sign(x)*j,.57,end,.055,1.35,1.65)}
b(cold,0,0,-25,12,5.6,10);b(tin,0,5.51,-25,12.46,.22,10.42);for(let j=-14;j<=14;j++)b(tin,j*.41,0,-19.97,.046,5.5,.08)
for(let s of [-1,1]){let x=s*3;b(dark,x,0,-19.87,2.72,2.72,.18);for(let j of [-1,1]){b(tin,x+j*.61,0,-19.74,1.19,2.57,.12);b(dark,x+j*.19,1,-19.64,.058,.43,.08)}b(dark,x,2.92,-19.71,1.83,.23,.51);g.emissive(.95,.08,75,1.45);b(cap,x,2.89,-19.63,1.56,.05,.29);g.emissive(0,0,0,0);b(dark,x,3.65,-19.89,4,1.36,.24);for(let j=0;j<10;j++)b(tin,x,3.69+j*.13,-19.74,4,.052,.13);red(x*1.9,5.73,-20.4)}
for(let s of [-1,1]){let x=-2+s*.72;rod(tin,[x,0,-35],[x,14,-35],.083);for(let j=0;j<10;j++)rod(tin,[x,j*1.4,-35],[x-s*1.44,j*1.4+1.4,-35],.043);for(let j=0;j<3;j++){let y=7+j*2.3;rod(dark,[x,y,-35],[x+s*1.2,y,-35],.08);b(cap,x+s*1.2,y-.86,-35,.45,1.72,.33,.08)}}rod(cap,[-2,0,-35],[-2,18,-35],.27,.089);red(-2,18,-35)
for(let x of [-6,6])for(let j=0;j<20;j++)b(j%2?gold:dark,x,.005,-19+j*.98,1.36,.01,.49)
})}
