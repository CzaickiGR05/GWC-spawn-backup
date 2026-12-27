import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,pointerEvents='none',pipeline={blend:{color:{srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}},depthWriteEnabled:false},shader=material({}, {},0,{fragment:`let edge=1.-abs(dot(c.normal,normalize(camera.at-c.at)));s.alpha+=.4*edge*edge;`})
export function mesh(m,l,t){build(m,g=>{if(t.rubyJet===2){g.color('#ff7330').emissive('#ffb125',1.2).opacity(.123).sphere([0,1.32,0],[4,2.05,4.17],52);return}g.color('#ff1224').roughness(.13).opacity(.42).parametric((u,v)=>{let a=u*Math.PI*2,b=v*1.57,r=Math.cos(b);return [r*Math.sin(a),Math.sin(b)*1.32,1.35*(r*Math.cos(a)-1)]},88,32)})}
