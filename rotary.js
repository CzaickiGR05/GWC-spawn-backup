import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,pointerEvents='none',shader=material({}, {},0)
export function mesh(m,lod,o){build(m,g=>{
 g.color('#a02615').roughness(.39).metalness(.52)
 if(!o.rotary){g.box([-2,-.58,.42],[2,.68,1.12],.065);g.box([-.75,-.48,.85],[.75,.82,1.84],.09);g.tube([[0,.32,.84],[0,1.3,.84],[.24,1.67,.84],[.59,1.87,.84]],.25,16);for(let s of [-1,1]){g.color('#9b2313').box([s*2-.07,-.6,-.56],[s*2+.07,.68,.73],.04);g.color('#131621').cylinder([s*.68,-.23,1.36],[s*1.07,-.23,1.36],.44,.44,24)}return}
 g.color('#313743').cylinder([-2,0,0],[2,0,0],.16,.16,22);for(let s of [-1,1])for(let k of [0,3.14]){let path=[];for(let i=0;i<=88;i++){let a=i*.17+k;path.push([s*i*.022,.52*Math.cos(a),.52*Math.sin(a)])}g.color('#ded4bd').tube(path,.038,7);g.color('#ba3017').parametric((u,v)=>[s*1.94*u,(.14+.39*v)*Math.cos(u*14.96+k),(.14+.39*v)*Math.sin(u*14.96+k)],88,4)}
})}
