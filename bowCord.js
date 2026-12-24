import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',local=true,shader=material()
export function mesh(m){build(m,g=>{g.color('#ffc376');g.cylinder([0,-.5,0],[0,.5,0],.0035,.0035,7)})}
