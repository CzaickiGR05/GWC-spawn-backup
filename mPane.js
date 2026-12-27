import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',local=true,pointerEvents='none',pipeline={blend:{color:{srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}},depthWriteEnabled:false},shader=material({}, {},0,{fragment:`let edge=1.-abs(dot(normalize(camera.at-c.at),c.normal));s.alpha+=edge*edge*.39;`})
export function mesh(m,l,t){build(m,g=>{g.color(t.mPane?'#ca269b':'#86cffa').roughness(.09).opacity(t.mPane?.22:.105).parametric((u,v)=>{let a=u*6.283,b=v*1.571;return [Math.sin(a)*Math.cos(b),.72*Math.sin(b),Math.cos(a)*Math.cos(b)]},48,20)})}
