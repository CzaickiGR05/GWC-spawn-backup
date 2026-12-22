import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',bounds=140,shader=material()
export function mesh(m){build(m,g=>{
let cold=[.82,.071,224],dark=[.236,.046,252],steel=[.48,.044,257],pi=Math.PI
function mat(c){g.color(...c);g.roughness(.22);g.metalness(.56);g.emissive(...cold,c===cold?1.3:c===steel?.021:.011+c[0]*c[0]*.29)}
function b(c,x,y,z,w,h,d){mat(c);let r=Y=>[[x-w,y+Y,z-d],[x+w,y+Y,z-d],[x+w,y+Y,z+d],[x-w,y+Y,z+d]],a=r(0),t=r(h);g.quad(...a);g.quad(...t);for(let j=0;j<4;j++)g.quad(a[j],a[(j+1)%4],t[(j+1)%4],t[j])}
for(let j=1;j<22;j++){let t=j*pi/22,T=t+pi/22;for(let i=0;i<88;i++){let p=(a,u)=>[18*Math.sin(a)*Math.cos(u),2+18*Math.sin(a)*Math.sin(u),18*Math.cos(a)],u=i*pi/44,v=u+pi/44;mat([.25+.088*Math.cos(i*31+j*89)**2,.065,254]);g.quad(p(t,u),p(T,u),p(T,v),p(t,v))}}
b(steel,0,-.37,10.125,1.64,.37,7.875);b(dark,0,-.39,0,2.28,.39,2.25);b(steel,0,-.32,31,3,.32,13);b(dark,0,4.99,31,3,.24,13);b(steel,0,0,44,3,5,.22)
for(let s of [-1,1]){b(cold,s*1.52,.01,9,.041,.03,10);b(dark,s*3,0,31,.22,5,13);for(let y of [.56,4.17])b(cold,s*2.77,y,31,.05,.23,13);for(let i=0;i<14;i++)b(steel,s*2.76,0,19+i*1.87,.05,4.93,.027);b(cold,s*1.81,4.91,31,.12,.08,13)}
for(let z of [19,39])for(let i=0;i<64;i++){let t=i*pi/32;g.save();g.translate(2.69*Math.sin(t),2.45+2.69*Math.cos(t),z);g.rotate(0,0,-t);b(steel,0,-.24,0,.14,.68,.47);b(cold,0,-.255,.44,.14,.046,.06);g.restore()}
b(dark,0,0,-1.5,.54,1.19,.4);b(cold,0,1.19,-1.5,.44,.034,.31);for(let j=0;j<20;j++){let t=j*pi/19;b(steel,.27*Math.cos(t),1.32+.24*Math.sin(t),-1.5,.023,.058,.19+j*.0006)}
})}
