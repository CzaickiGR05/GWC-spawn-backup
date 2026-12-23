import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',local=true,shader=material()
export function mesh(m){build(m,g=>{g.color(.38,.07,48);g.box([-.33,0,-.26],[.33,1.3,.26]);g.color(.63,.09,47);g.box([-.36,1.3,-.36],[.36,2.1,.36]);g.box([-.09,1.33,-.56],[.09,1.64,-.35]);g.box([-.44,.86,-.46],[.44,1.12,-.24]);g.color(.31,.1,150);for(let s of [-.18,.18])g.box([s-.085,1.61,-.38],[s+.085,1.71,-.35])})}
