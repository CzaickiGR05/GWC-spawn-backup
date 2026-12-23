import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,shader=material({}, {},0,{fragment:`s.emissive+=s.color*.39;`})
export function mesh(m,l,t){build(m,g=>{let n=t.billiard;if(n===16){g.color(.83,.091,83);g.cylinder([0,0,-.5],[0,0,.5],.47,.29,12);return}if(n===17){g.color(.98,.035,94);g.emissive(.95,.07,90,1);g.sphere([0,0,0],.5,8);return}let c=[[1,.01,86],[.88,.18,90],[.52,.2,259],[.59,.23,27],[.47,.17,310],[.73,.18,50],[.58,.16,152],[.38,.12,28],[.12,0,0]][n>8?n-8:n];g.roughness(.2);g.color(...c);g.sphere([0,0,0],.5,24);if(n>8){g.color(1,.01,90);for(let s of [-1,1])g.sphere([s*.31,0,0],[.204,.402,.402],18)}if(n){g.color(1,.01,90);g.cylinder([0,.45,0],[0,.51,0],.21,.2,16)}})}
