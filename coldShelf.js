import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const local=true,schema='u8',shader=material({}, {},0)
export function mesh(m,l,t){build(m,g=>{let w=[.94,.019,92],k=[.39,.03,210];function b(c,x,y,z,W,H,D){g.color(...c);g.box([x-W/2,y,z-D/2],[x+W/2,y+H,z+D/2],.013)}
if(t.coldShelf===1){b(w,-.46,0,0,.92,1.31,.085);b(k,-.83,.6,-.078,.052,.52,.062);return}
if(t.coldShelf===2){g.color(...w);g.cylinder([0,0,0],[0,.045,0],.205,.249,26);for(let i=-1;i<=1;i++){g.color(...w);g.cylinder([i*.103,.09,.01],[i*.126,.117,-.162],.022,.018,9);g.sphere([i*.126,.117,-.162],[.034,.022,.023],8);for(let j=0;j<22;j++){g.color(.58+.08*Math.cos(j),.143,56);g.sphere([i*.103+.036*Math.cos(j*4),.098+.025*Math.sin(j*4),.064+.072*Math.sin(j*3)],.033,7)}}return}
b(w,0,1.35,0,.95,.65,.83);b(k,0,1.31,0,.94,.04,.81);b(w,0,0,.37,.95,1.32,.09);for(let s of [-1,1])b(w,.44*s,0,0,.07,1.33,.82);for(let y of [0,.38,.77,1.23])b(w,0,y,0,.88,.046,.805);g.emissive(.81,.043,226,.56);b(w,0,.04,.31,.83,1.24,.024)
})}
