import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',bounds=9,shader=material()
export function mesh(m){build(m,g=>{
function bar(x,y,z,w,h,d,c){g.color(...c);g.roughness(.24);g.metalness(.53);let row=t=>[[x-w,t,z-d],[x+w,t,z-d],[x+w,t,z+d],[x-w,t,z+d]],a=row(y-h),b=row(y+h);for(let j=0;j<4;j++){let k=(j+1)%4;g.quad(a[j],a[k],b[k],b[j])}g.quad(...a);g.quad(...b)}
let metal=[.58,.018,220],glass=[.35,.069,233],gold=[.79,.094,79];bar(0,1.51,.04,1.04,1.51,.04,glass);for(let i of [-1,0,1])bar(i,1.51,.09,.034,1.51,.041,metal);for(let y of [.12,2.24,3])bar(0,y,.1,1.03,.044,.04,metal);for(let s of [-1,1]){bar(.5*s,.12,.1,.45,.11,.025,metal);bar(.13*s,1.13,.19,.023,.34,.022,gold);for(let y of [.84,1.42])bar(.13*s,y,.14,.023,.02,.06,gold)}
})}
