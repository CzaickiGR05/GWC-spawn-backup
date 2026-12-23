import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const local=true,schema='bool',shader=material({}, {},0)
export function mesh(m){build(m,g=>{g.color(.62,.032,224);g.box([-.61,-1.1,-.055],[.61,1.1,.055]);for(let x of [-.27,.27])for(let y of [-.69,0,.69]){g.color(.84,.033,221);g.box([x-.22,y-.28,.05],[x+.22,y+.28,.08]);g.color(.57,.045,225);g.box([x-.18,y-.24,.08],[x+.18,y+.24,.09])}g.color(.29,.092,154);g.torus([0,.33,.14],[0,0,1],.25,.078,24);g.color(.56,.19,26);for(let s of [-1,1])g.sphere([s*.08,.51,.23],[.09,.057,.052],9);g.color(.78,.12,74);g.sphere([.49,-.12,.16],.068,9)})}
