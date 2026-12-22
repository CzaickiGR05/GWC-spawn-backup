import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',local=true,shader=material()
export function mesh(m){build(m,g=>{let S=[.81,.012,240],R=[.46,.19,23],B=[.34,.118,259],p=(r,t,d=0)=>[r*Math.sin(t),r*Math.cos(t),-.09+.64*r*r+d];g.metalness(.65);g.roughness(.38)
for(let [a,b,k,d,e] of [[0,.173,B],[.173,.177,S],[.177,.236,R],[.236,.294,S],[.294,.36,R],[.36,.366,S],[.366,.366,S,0,.021],[.366,0,S,.021,.021]]){g.color(...k);for(let i=0;i<96;i++){let t=i*Math.PI/48,u=t+Math.PI/48;g.quad(p(a,t,d),p(b,t,d),p(b,u,e),p(a,u,e))}}
for(let i=0;i<10;i++)g.tri(p(0,0,-.009),p(i%2?.07:.171,i*Math.PI/5,-.005),p(i%2?.171:.07,(i+1)*Math.PI/5,-.005));g.metalness(0);g.color(.32,.065,47);for(let x of [-.11,.11])for(let i=0;i<24;i++){let v=(j,s)=>[x+s,.13*Math.cos(j*Math.PI/24),-.044+.129*Math.sin(j*Math.PI/24)];g.quad(v(i,-.026),v(i,.026),v(i+1,.026),v(i+1,-.026))}})}
