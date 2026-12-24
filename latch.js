import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',local=true,shader=material()
export function mesh(m){build(m,g=>{g.color('#f0dfbf');g.box([0,0,-.057],[1.26,2.51,.057],.012);for(let s of [-1,1]){for(let y of [.16,1.1]){g.color('#beaa8e');g.box([.14,y,s*.071-.016],[1.12,y+(y<1?.76:1.2),s*.071+.016]);g.color('#efddbe');g.box([.17,y+.03,s*.09-.014],[1.09,y+(y<1?.73:1.17),s*.09+.014])}g.color('#965624');g.sphere([1.13,1,s*.124],.064,10)}})}
