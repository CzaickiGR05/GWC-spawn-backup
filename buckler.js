import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,shader=material()
export function mesh(m,lod,t){let k=t.buckler;build(m,g=>{let S=[.81,.012,240],R=[.46,.19,23],B=[.34,.118,259],p=(r,t,d=0)=>[r*Math.sin(t),r*Math.cos(t),-.09+.64*r*r+d];g.metalness(.65);g.roughness(.38)
if(k===3)R=[.38,.055,247];if(k===4){S=[.5,.016,212];R=[.305,.045,21];B=[.25,.045,248];g.roughness(.59)}
if(k===2){g.save();g.rotate(0,0,-1.570796);
let pt=(x,y,z=0)=>[x,y,-.072+.68*x*x+z],w=y=>.312*(1-.96*Math.pow(Math.max(0,(-y-.01)/.39),2)),Y=[.325,.31,.104,.09,.025,-.055,-.115,-.17,-.225,-.27,-.312,-.35,-.38,-.4];
for(let j=1;j<Y.length;j++)for(let i=0;i<9;i++){
let x=i*2/9-1,a=Y[j-1],b=Y[j],v=(f,y,z)=>pt(f*w(y),y,z),u=x+2/9;
for(let z of [0,.021]){g.color(...(z||j===1||j===3?S:j===2?B:i%2?S:R));g.quad(v(x,a,z),v(u,a,z),v(u,b,z),v(x,b,z))}
g.color(...S);if(i===0||i===8){let r=i?1:-1;g.quad(v(r,a,0),v(r,b,0),v(r,b,.021),v(r,a,.021));g.quad(v(r,a,-.002),v(r*.96,a,-.002),v(r*.96,b,-.002),v(r,b,-.002))}
if(j===1||j===Y.length-1){let y=j===1?a:b;g.quad(v(x,y,0),v(u,y,0),v(u,y,.021),v(x,y,.021))}}
for(let x of [-.19,0,.19]){let v=i=>{let a=i*Math.PI/5,r=i%2?.035:.086;return pt(x+r*Math.sin(a),.204+r*Math.cos(a),-.007)};for(let i=0;i<10;i++)g.tri(pt(x,.204,-.008),v(i),v(i+1))}
g.restore()}else{
for(let [a,b,k,d,e] of [[0,.173,B],[.173,.177,S],[.177,.236,R],[.236,.294,S],[.294,.36,R],[.36,.366,S],[.366,.366,S,0,.021],[.366,0,S,.021,.021]]){g.color(...k);for(let i=0;i<96;i++){let t=i*Math.PI/48,u=t+Math.PI/48;g.quad(p(a,t,d),p(b,t,d),p(b,u,e),p(a,u,e))}}
for(let i=0;i<10;i++)g.tri(p(0,0,-.009),p(i%2?.07:.171,i*Math.PI/5,-.005),p(i%2?.171:.07,(i+1)*Math.PI/5,-.005));if(k===4)for(let i=0;i<96;i++){let r=.13+.23*(i*.618%1),t=i*3.42;g.color(.56,.015,75);g.tri(p(r,t,-.002),p(r-.003,t,-.002),p(r-.032,t+.061,-.002))}}g.metalness(0);g.color(.32,.065,47);for(let x of [-.11,.11])for(let i=0;i<24;i++){let v=(j,s)=>[x+s,.13*Math.cos(j*Math.PI/24),-.044+.129*Math.sin(j*Math.PI/24)];g.quad(v(i,-.026),v(i,.026),v(i+1,.026),v(i+1,-.026))}})}
