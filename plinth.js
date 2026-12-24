import {studioPaint} from './vuFinish'
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',local=true,shader=studioPaint(material())
export function mesh(m){build(m,g=>{
 g.scale(.5,.5,.5)
 const top=[.36,.04,233],iron=[.24,.036,241],rim=[.64,.11,71],lit=[.95,.08,85],ink=[.14,.032,236]
 const point=(r,y,a)=>[Math.sin(a)*r,y,Math.cos(a)*r]
 function band(r,h,s,y,c,glow=0,skip=0){g.color(c);g.emissive(...c,glow);for(let i=0;i<192;i++){
 if(skip&&i%skip)continue
 let a=i*Math.PI/96,b=(i+1)*Math.PI/96
 g.quad(point(r,h,a),point(r,h,b),point(s,y,b),point(s,y,a))}}
 band(.72,-.14,.79,-.12,ink);band(.79,-.12,.82,-.098,iron);band(.82,-.098,.82,-.07,rim);band(.82,-.07,.82,-.044,iron);band(.82,-.044,.82,-.031,lit,1.6);band(.82,-.031,.801,-.009,rim);band(.801,-.009,.79,0,iron);band(.79,0,.735,0,top);band(.735,0,.726,0,lit,.5);band(.726,0,.67,0,iron);band(.67,0,.64,0,top);band(.64,0,.633,0,lit,.3);band(.633,0,.39,0,top);band(.39,0,.19,0,iron);band(.19,0,.001,0,ink);band(.717,.001,.68,.001,rim,.22,3);band(.717,.0015,.64,.0015,lit,.35,24)
})}
