export const schema='bool',local=true,pointerEvents='none'
export {pipeline,shader} from './dbGlass'
export function mesh(m){for(let [z,w] of [[-.79,-.31],[1.63,1.16]]){let a=[-.919,.945,z],b=[.919,.945,z],c=[.79,1.477,w],d=[-.79,1.477,w];for(let p of [a,b,c,a,c,d])m.vertex(...p)}}
