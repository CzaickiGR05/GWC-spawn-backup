export const schema='bool',local=true,pointerEvents='none'
export {pipeline,shader} from './dbGlass'
export function mesh(m){for(let [z,w] of [[-.77,-.355],[1.54,.75]]){let a=[-.84,.83,z],b=[.84,.83,z],c=[.66,1.31,w],d=[-.66,1.31,w];for(let p of [a,b,c,a,c,d])m.vertex(...p)}}
