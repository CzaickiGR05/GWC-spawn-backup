import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',bounds=45,shader=material()
export function mesh(m,l,t){build(m,g=>{
let k=t.stoop,d=[.24,.015,253],br=[.4,.071,42],rust=[.49,.084,44],gr=[.374,.08,158],y=[.81,.16,77],r=[.58,.184,29],w=[.89,.022,87],st=[.57,.026,231],b=[.43,.125,249]
function ring(c,a,h){g.color(...c);let u=a.map(([x,y,z])=>[x,y+h,z]);for(let i=0;i<a.length;i++){let j=(i+1)%a.length;g.quad(a[i],a[j],u[j],u[i])}for(let v of [a,u])for(let j=2;j<a.length;j++)g.tri(v[0],v[j-1],v[j])}
function B(c,x,y,z,W,H,D){ring(c,[[x-W/2,y,z-D/2],[x+W/2,y,z-D/2],[x+W/2,y,z+D/2],[x-W/2,y,z+D/2]],H)}
function C(c,x,y,z,R,h,n=12){ring(c,Array.from({length:n},(_,j)=>[x+R*Math.sin(j*6.283/n),y,z+R*Math.cos(j*6.283/n)]),h)}
if(k===0){for(let s of [-1,1])for(let z of [-1,1])B(d,s*1.38,0,z*1.38,.19,3,.19);for(let i=0;i<10;i++)C(i%2?rust:br,0,3+i*.49,0,2.42,.5,24);for(let j=0;j<6;j++)C(d,0,3.1+j*.9,0,2.47,.091,24);for(let j=0;j<10;j++)C(st,0,7.9+j*.13,0,2.61-j*.255,.14,24);for(let s of [-1,1])B(d,.34*s,0,2.59,.06,8.74,.06);for(let i=0;i<24;i++)B(st,0,i*.36,2.59,.76,.047,.05)}
if(k===1){for(let s of [-1,1]){for(let x of [-3,3]){C(gr,x,0,s*1.22,.104,1.76);C(w,x,1.52,s*1.22,.255,.31);C(gr,x,1.83,s*1.22,.24,.17)}for(let j=0;j<21;j++)B(gr,j*.29-2.88,0,s*1.21,.05,1.15,.05);for(let h of [.16,1.09])B(gr,0,h,s*1.21,6,.08,.08)}B(d,0,0,0,6,.04,2.4);for(let i=0;i<7;i++)B(st,-2.8+i*.36,.045,0,.075,.017,2.3);B(gr,1,1.14,1.2,4,.87,.13);B(d,1,1.2,1.29,3.85,.76,.06)}
if(k===2){C(d,0,0,0,.148,6.3);B(d,2.8,6,0,6,.14,.16);for(let x of [2.4,5.4]){B(y,x,4.72,0,.51,1.42,.44);for(let j=0;j<3;j++){B(d,x,4.77+j*.45,.234,.38,.38,.09);B(j===2?r:gr,x,4.84+j*.45,.285,.23,.23,.06);B(d,x,5.09+j*.45,.36,.39,.04,.31)}}B(gr,0,3.6,0,2.8,.61,.44);B(d,0,2.2,0,.65,.71,.56);B(y,0,2.31,.3,.33,.43,.05)}
if(k===3){B(st,0,0,0,2.4,1.04,1.18);B(r,0,.83,0,2.46,.21,1.24);for(let s of [-1,1]){C(d,s,1,0,.04,1.63);B(y,s*.68,1.12,0,.47,.35,.4)}for(let i=0;i<10;i++)B(i%2?b:y,i*.31-1.4,2.62,0,.31,.19,1.94);for(let i=0;i<5;i++)B(st,0,2.81+i*.085,0,2.8-i*.55,.088,1.72-i*.33)}
if(k===4){C(gr,0,0,0,.375,1);C(d,0,.94,0,.39,.12);C(gr,0,1,0,.28,.075);for(let j=0;j<4;j++){let x=.65+j*.41;C(d,x,0,.33*Math.cos(j*4),.35,.51+j%2*.18,7);C(d,x,.49+j%2*.18,.33*Math.cos(j*4),.144,.11,6)}for(let j=0;j<16;j++)B(j%3?w:rust,Math.sin(9*j)*2,.01,Math.cos(j*5)*1.7,.16,.012,.12)}
if(k===5){for(let j=0;j<8;j++){let x=j*5-17.5;for(let z of [-1.5,1.5]){C(st,x,0,z,.081,4.3);for(let h of [.1,1,2.5,3.7])B(st,x,h,z,5,.07,.07)}B(gr,x,3.46,0,5,.35,3.5);B(gr,x,3.69,1.68,5,.83,.16);B(w,x,3.4,0,1.4,.06,.26)}}
if(k>=6){let col=[r,gr,b,d,y][k-6];B(d,0,0,0,9,4,.35);for(let j=-3;j<=3;j++){B([.34,.04,231],j*1.24,.39,.21,1.14,2.73,.12);for(let h of [1.1,2.61])B(st,j*1.24,h,.28,1.17,.045,.05);if(j!==0)for(let h=0;h<3;h++)B([rust,w,y,br,r][(j+4+h)%5],j*1.24,.46+h*.23,.31,.84,.18,.05)}for(let j=0;j<18;j++)B(j%2?col:w,j*.5-4.25,3.03,1,.5,.33,2);B(col,0,3.33,.56,9,1.04,1.35);for(let x of [-4,4]){B(br,x,0,1.11,.81,.72,.72);for(let j=0;j<4;j++)C(j%2?gr:r,x+j*.16-.24,.72,1.11,.16,.24,6)}}
})}
