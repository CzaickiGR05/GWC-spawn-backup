import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,shader=material()
export function mesh(m,l,t){build(m,g=>{let k=t.sunsetKit;g.color(['#f9e7cc','#172437','#885744','#12adaf','#8caa68','#d39164','#ffe690','#9c4935','#559094','#ef5645','#edfff9'][k]);if(k===10)g.emissive('#d9fff7',2);if(k===6||k===9)g.emissive(k===6?'#ffbb62':'#ff3311',1.12);g.roughness(k===8?.19:.79);g.box([-.5,-.5,-.5],[.5,.5,.5])})}
