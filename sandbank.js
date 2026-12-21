import {change} from 'lib/land'
import {column,lies} from './land/ground'
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,shader=material()
export function mesh(m,l,t){build(m,g=>{let boot=t.sandbank===1
 for(let i=0;i<20;i++){let p=(j,x)=>{let z=j/20-.5,s=boot?Math.sqrt(Math.max(.01,1-z*z*4))*(1-.19*Math.sin(z*11)):1;return [x*s,0,z]};for(let side of [-1,1]){let last;for(let [x,y,v] of [[0,.02,.58],[.21,.03,.61],[.32,.23,.67],[.37,.5,.78],[.5,-.15,.73]]){let a=p(i,x*side),b=p(i+1,x*side);a[1]=b[1]=y+(i%2)*.046;if(last){g.color(v,.057,81);g.quad(last[0],a,b,last[1])}last=[a,b]}}}})}
let marks=[]
function soft(x,z,y){let h=column(x,z,1);return h> -1.24&&Math.abs(y-h)<.32&&lies(x,h,z)[0]>.53}
function press(x,y,z,a,w,d,k,slope=0){if(!soft(x,z,y))return
 let m=spawn({sandbank:k,passable:true,at:[1,x,y+.009,z],rotation:[slope,a,0],size:[w,k?.048:.094,d],ends:time.now+65});marks.push(m);if(marks.length>680){let o=marks.shift();if(o.at)destroy(o)}}
export function print(p){let a=p.rotation.y,s=p.bootSide=-(p.bootSide||1),x=p.at.x+.11*s*Math.cos(a),z=p.at.z-.11*s*Math.sin(a);press(x,column(x,z,1),z,a+.09*s,.225,.33,1)}
export function rut(t){let b=t.at,a=t.rotation.y;if(!soft(b.x,b.z,b.y)){t.lastRut=null;return}let l=t.lastRut;if(l&&Math.hypot(b.x-l.x,b.z-l.z)<.31)return
 for(let side of [-1,1]){let x=b.x+side*.89*Math.cos(a)+1.53*Math.sin(a),z=b.z-side*.89*Math.sin(a)+1.53*Math.cos(a),y=column(x,z,1);if(!l)continue;let X=l.x+side*.89*Math.cos(l.a)+1.53*Math.sin(l.a),Z=l.z-side*.89*Math.sin(l.a)+1.53*Math.cos(l.a),d=Math.hypot(x-X,z-Z),Y=column(X,Z,1);if(d<1.5)press((x+X)/2,(y+Y)/2,(z+Z)/2,Math.atan2(x-X,z-Z),.39,d+.023,0,-Math.atan2(y-Y,d))}t.lastRut={x:b.x,z:b.z,a}}
export function crater(x,y,z){let h=column(x,z,1);if(!soft(x,z,h)||Math.abs(y-h)>2.6)return;change(1,x,h+.61,z,[3.1,2.52,3.1],null,true)}
