export {schema,local,pipeline,pointerEvents,shader} from './dbGlass'
export function mesh(m){let quad=(a,b,c,d)=>{for(let p of [a,b,c,a,c,d])m.vertex(...p)};quad([-.806,.763,-.66],[.806,.763,-.66],[.66,1.121,.057],[-.66,1.121,.057]);for(let s of [-1,1])quad([s*.802,.774,-.62],[s*.811,.81,1],[s*.657,1.113,.937],[s*.66,1.113,.057])}
