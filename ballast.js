import {weighted} from './weighted'
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',shader=material({}, {},0)
export function mesh(m){build(m,weighted)}
