import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',local=true,shader=material(),bounds=32
export function mesh(m){build(m,g=>{g.metalness(.52);g.roughness(.47);for(let s of [-1,1]){let last;for(let [x,z,l,h] of [[0,-2,6,1.3],[1,-1,6,.89],[5,1,5,.58],[10,4,3,.37],[16,8,1,.12]]){let ring=[[s*x,0,z-l],[s*x,h,z-l*.56],[s*x,.1,z+l],[s*x,-h*.65,z-l*.56]];if(last)for(let k=0;k<4;k++){g.color(.27+k*.033,.02,244);g.quad(last[k],ring[k],ring[(k+1)%4],last[(k+1)%4])}last=ring}last=null;for(let [z,r] of [[-6,0],[-6,1],[-5,1.23],[3,.9],[5,0]]){let ring=[];g.color(z===-6?.13:.39,.02,244);for(let i=0;i<=40;i++){ring.push([s*5+r*Math.cos(i*.15708),r*Math.sin(i*.15708),z]);if(i&&last)g.quad(last[i-1],ring[i-1],ring[i],last[i])}last=ring}}})}
