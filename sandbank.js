import {puff} from "./stuffing"
import {lake,road} from "./cunningham"
import {raycast} from "lib/ray"
import {change} from 'lib/land'
import {column,lies} from './land/ground'
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,shader=material()
export function mesh(m,l,t){build(m,g=>{if(t.sandbank===4){for(let i=0;i<24;i++){let point=(j,r,h)=>{let a=j*Math.PI/12,l=r*(1+.1*Math.sin(7*a)+.055*Math.cos(5*a));return [l*Math.cos(a),h,l*Math.sin(a)]};let last;for(let [r,h,v] of [[0,.04,.18],[.18,.05,.24],[.29,.24,.36],[.34,.55,.63],[.46,-.18,.48]]){let a=point(i,r,h),b=point(i+1,r,h);if(last){g.color(v,.045,75);g.quad(last[0],a,b,last[1])}last=[a,b]}}return}let boot=t.sandbank%2===1,shore=t.sandbank>=2
 for(let i=0;i<20;i++){let p=(j,x)=>{let z=j/20-.5,s=boot?Math.sqrt(Math.max(.01,1-z*z*4))*(1-.19*Math.sin(z*11)):1;return [x*s,0,z]};for(let side of [-1,1]){let last;for(let [x,y,v] of [[0,.02,.58],[.21,.03,.61],[.32,.23,.67],[.37,.5,.78],[.5,-.15,.73]]){let a=p(i,x*side),b=p(i+1,x*side);a[1]=b[1]=y+(i%2)*.046;if(last){g.color(shore?(x<.32?.285+(i%4===0?.088:0):x<.4?.58:.42):v,.047,75);g.quad(last[0],a,b,last[1])}last=[a,b]}}}})}
let marks=[]
function soft(x,z,y){let h=column(x,z,1);return h> -1.24&&Math.abs(y-h)<.32&&lies(x,h,z)[0]>.53}
function press(x,y,z,a,w,d,k,slope=0){if(!soft(x,z,y))return
 let m=spawn({sandbank:k,passable:true,at:[1,x,y+.009,z],rotation:[slope,a,0],size:[w,k?.048:.094,d],ends:time.now+65});marks.push(m);if(marks.length>680){let o=marks.shift();if(o.at)destroy(o)}}
export function print(p){if(p.at.space===9)return beachBoot(p);let a=p.rotation.y,s=p.bootSide=-(p.bootSide||1),x=p.at.x+.11*s*Math.cos(a),z=p.at.z-.11*s*Math.sin(a);press(x,column(x,z,1),z,a+.09*s,.225,.33,1)}
export function rut(t){if(t.at.space===9)return beachRut(t);let b=t.at,a=t.rotation.y;if(!soft(b.x,b.z,b.y)){t.lastRut=null;return}let l=t.lastRut;if(l&&Math.hypot(b.x-l.x,b.z-l.z)<.31)return
 for(let side of [-1,1]){let x=b.x+side*.89*Math.cos(a)+1.53*Math.sin(a),z=b.z-side*.89*Math.sin(a)+1.53*Math.cos(a),y=column(x,z,1);if(!l)continue;let X=l.x+side*.89*Math.cos(l.a)+1.53*Math.sin(l.a),Z=l.z-side*.89*Math.sin(l.a)+1.53*Math.cos(l.a),d=Math.hypot(x-X,z-Z),Y=column(X,Z,1);if(d<1.5)press((x+X)/2,(y+Y)/2,(z+Z)/2,Math.atan2(x-X,z-Z),.39,d+.023,0,-Math.atan2(y-Y,d))}t.lastRut={x:b.x,z:b.z,a}}
export function crater(x,y,z){let h=column(x,z,1);if(!soft(x,z,h)||Math.abs(y-h)>2.6)return;change(1,x,h+.61,z,[3.1,2.52,3.1],null,true)}
export function yielding(x,z,y){
 let u=x-140,d=620-z
 if(y< -1.32||road(x,z)<.16||Math.abs(lake(x,z)-y)>.21)return false
 return y<.85||Math.hypot(u,d)<49&&(d>12&&y<1.42||Math.abs(u-15+1.3*Math.sin(d*.25))<1.44||d<0&&Math.abs(u-9+.18*d)<1.5)||x< -830&&Math.abs(z)<400&&y<1.6
}
function stamp(x,z,a,w,d,k,t,space=9){
 let y=column(x,z,space);if(!(space===9?yielding(x,z,y):soft(x,z,y)))return
 let h=raycast([space,x,y+.49,z],[0,-1,0],.93,t)
 if(!h||h.thing?.lakePart!==undefined||Math.abs(h.y-y)>.25||h.ny<.72)return
 let c=Math.cos(a),s=Math.sin(a),pitch=Math.atan2(s*h.nx+c*h.nz,h.ny),roll=Math.asin(Math.max(-1,Math.min(1,s*h.nz-c*h.nx)))
 let m=spawn({sandbank:k,passable:true,at:[space,x,h.y+.012,z],rotation:[pitch,a,roll],size:[w,k===4?Math.min(.095,w*.16):k===3?.036:.046,d/Math.cos(pitch)],ends:time.now+(y<-.55?22:65)})
 marks.push(m);if(marks.length>680){let old=marks.shift();if(old.at)destroy(old)}
}
function beachBoot(p){let a=p.rotation.y,s=p.bootSide=-(p.bootSide||1),scale=[11,12].includes(p.voyage.hero)?1.58:p.voyage.hero===16?1.32:1
 stamp(p.at.x+.115*s*scale*Math.cos(a),p.at.z-.115*s*scale*Math.sin(a),a+.08*s,.216*scale,.347*scale,3,p)}
function beachRut(t){let {x,z,y}=t.at,a=t.rotation.y,l=t.shorePath,id=t.motorArt,bike=id===24||id===26,ax=id===26?.66:id===24?.79:1.53
 if(Math.abs(y-lake(x,z))>.53){t.shorePath=null;return}
 if(l&&Math.hypot(x-l.x,z-l.z)<.23)return
 t.shorePath={x,z,a};if(!l)return
 for(let side of bike?[0]:[-1,1]){
 let wheel=(x,z,a)=>[x+side*.89*Math.cos(a)+ax*Math.sin(a),z-side*.89*Math.sin(a)+ax*Math.cos(a)]
 let [X,Z]=wheel(x,z,a),[u,v]=wheel(l.x,l.z,l.a),d=Math.hypot(X-u,Z-v)
 if(d<.04||d>2)continue
 let n=Math.ceil(d/.44);for(let i=0;i<n;i++){let f=(i+.5)/n;stamp(u+(X-u)*f,v+(Z-v)*f,Math.atan2(X-u,Z-v),bike?.166:.327,d/n+.021,2,t)}
 }}
let recent=[]
export function pit(h,size=.22,space=mainCamera.at.space){if(puff(h))return true;
 if(!h||space!==9&&space!==1||h.ny<.52||h.thing?.lakePart!==undefined||h.thing?.motorArt!==undefined)return false
 let {x,y,z}=h
 if(!(space===9?yielding(x,z,y):soft(x,z,y)))return false
 if(recent.some(r=>r.space===space&&time.now-r.t<.7&&Math.hypot(x-r.x,z-r.z)<size*.36))return true
 recent.push({x,z,space,t:time.now});if(recent.length>32)recent.shift()
 stamp(x,z,x*4+z,size,size*1.15,4,null,space);return true
}
export function fuses(h,space){let {x,y,z,thing}=h;return h.ny>.58&&thing?.lakePart===undefined&&thing?.motorArt===undefined&&(space===9?yielding(x,z,y):space===1&&soft(x,z,y))}
