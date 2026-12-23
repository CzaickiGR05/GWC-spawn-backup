import {siding} from './sashes'
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const local=true,schema='bool'
export const shader=material({}, {},0,{fragment:`s.color*=.93+.11*grained(c.at.xy*3.+c.at.z).r;`})
export function mesh(m){build(m,g=>{
const white=[.88,.026,231],snow=[.99,.012,240],wall=[.49,.041,241],dark=[.225,.032,241],pine=[.33,.075,157],warm=[.93,.14,65],red=[.64,.218,27],gold=[.89,.155,75],brown=[.41,.07,43]
function b(c,x,y,z,w,h,d){g.color(...c);g.box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2])}
function bulb(x,y,z,i){let c=[red,gold,snow][Math.abs(i)%3];g.color(...c);g.emissive(...c,4);g.sphere([x,y,z],.052,7);g.emissive(0,0,0,0)}
function gable(x,y,z,w,h,d){g.color(...white);g.tri([x-w,y,z],[x+w,y,z],[x,y+h,z]);g.color(...wall);g.tri([x-w*.83,y+.06,z+.02],[x+w*.83,y+.06,z+.02],[x,y+h-.1,z+.02]);for(let s of [-1,1]){g.save();g.translate(x,y+h,z-d/2);g.rotate(0,0,-s*Math.atan2(h,w));let l=Math.hypot(w,h)+.09;b(dark,s*l/2,0,0,l,.09,d);b(snow,s*l/2,.09,0,l,.105,d+.08);g.restore()}b(white,x,y-.13,z,w*2,.15,.21)}
function windowAt(x,y,z,w,h){let back=x< -6?-.62:y>4?-2.16:-.32;for(let s of [-1,1]){b(white,x+s*(w/2+.028),y-.07,z+.08,.09,h+.14,.17);b(white,x+s*(w/2+.027),y,(back+z)/2,.062,h,z-back);b(white,x,s>0?y+h:y-.1,(back+z)/2,w+.13,.1,z-back+.26)}for(let j=1;j<4;j++)b(dark,x,y+h*j/4,z+.16,w,.032,.035);b(dark,x,y,z+.16,.044,h,.05);b(white,x,y+h*.49,z+.19,w,.065,.06);b(snow,x,y-.09,z+.11,w+.31,.07,.28)}
function roof(x,y,z,w,l,a){g.save();g.translate(x,y,z);g.rotate(a,0,0);b(dark,0,0,0,w,.14,l);b(snow,0,.14,0,w+.06,.16,l+.04);g.restore()}
for(let [x,w,h,z] of [[0,12,5.23,0],[-8,4,3.48,-.4]]){for(let i=0;i<h;i+=.125){if(x===0&&i<3.02){for(let s of [-1,1])siding(b,wall,s*3.33,i,z,5.34,.126,.14)}else siding(b,wall,x,i,z,w,.126,.14)}for(let s of [-1,1])b(white,x+s*(w/2-.055),0,z+.08,.115,h,.13);b(white,x,h-.12,z,w+.26,.16,.38);for(let s of [-1,1]){
if(!x&&s>0){for(let [a,e] of [[-6.275,-4],[-2.76,-.62],[.62,2.76],[4,6.275]])roof((a+e)/2,h+1.14,-2.12,e-a,5.3,.45);for(let X of [-3.38,0,3.38])roof(X,h+1.14+.435*1.39,-2.12-.9*1.39,1.24,2.52,.45)}else roof(x,h+1.14,z-4.5+s*2.38,w+.55,5.3,s*.45)
let X=x+s*w/2;g.color(...wall);g.tri([X,h-.1,z+.25],[X,h+2.43,z-4.5],[X,h-.1,z-9.25]);
for(let j=0;j<19;j++){let y=j*.125;b(wall,X,h-.044+y,z-4.5,.11,.122,Math.max(.1,9.39-y*4.08))}
for(let q of [-1,1]){g.save();g.translate(X,h+1.15,z-4.5+q*2.38);g.rotate(.45*q,0,0);b(white,0,-.115,0,.22,.21,5.33);g.restore()}
}b(snow,x,h+2.37,z-4.5,w+.58,.23,.44)}
for(let x of [-3.38,0,3.38]){for(let q of [-1,1])b(white,x+q*.61,4.32,-.94,.27,1.92,2.69);b(white,x,5.95,-.83,1.43,.29,2.44);b(white,x,4.24,-.83,1.43,.24,2.44);windowAt(x,4.48,.37,.95,1.47);gable(x,6.23,.69,.86,.58,3.45)}
for(let x of [-8.91,-7.18,-4.28,-3.11,4.05])windowAt(x,1.48,x< -6?-.3:x>0?.1:.37,x< -6?1.52:1.12,1.76)
for(let j=0;j<22;j++)siding(b,wall,-3.7,1.29+j*.1,.15,2.65,.1,.39);gable(-3.7,3.55,.79,1.56,.37,1);for(let x of [-5.27,-2.1]){b(white,x,1.35,.2,.39,1.96,.1);for(let i=0;i<19;i++)b(wall,x,1.4+i*.096,.27,.33,.05,.04)}
roof(2.35,4.03,1.1,8.34,2.73,.25);gable(0,3.89,2.62,1.91,.67,2.67);b(white,2.35,3.55,2.34,8.33,.23,.24);b(white,2.35,.77,2.35,8.33,.1,.21)
for(let x of [-1.57,1.57,6.26]){b(white,x,.78,2.27,.15,2.83,.16);for(let y of [.81,2.91,3.46])b(white,x,y,2.27,.24,.105,.26);for(let i=0;i<9;i++)bulb(x,1.25+i*.26,2.39,i)}
for(let i=0;i<26;i++)bulb(-1.5+i*.307,3.5,2.47,i);for(let i=0;i<27;i++)b(white,1.62+i*.177,.81,2.28,.05,1,.06);b(snow,3.94,1.8,2.28,4.78,.09,.14)
for(let s of [-1,1]){windowAt(.94*s,1.52,.1,.43,1.38);b(white,s*.68,.8,.1,.13,2.37,.2);g.tube([[s*1.57,1.81,2.27],[s*1.57,1.1,3.94]],.059,8);for(let i=0;i<8;i++)b(white,s*1.57,.8-i*.1,2.35+i*.22,.06,1,.06)}b(white,0,3.02,.1,1.56,.17,.23);g.emissive(...warm,3);b(warm,0,3.58,1,.39,.1,.38);g.emissive(0,0,0,0)
for(let side of [-1,1])for(let j=0;j<9;j++){let x=side*(2.34+j*.53),z=3.12+.2*Math.cos(j);for(let i=0;i<10;i++){let a=i*2.4;g.color(...(i>6?snow:pine));g.sphere([x+.36*Math.cos(a),.38+i*.093,z+.38*Math.sin(a)],i>6?[.41,.23,.44]:.46,7)}bulb(x,.78+.32*Math.sin(j*3.8),z+.8,j)}
})}
