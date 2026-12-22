import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,bounds=190,shader=material()
export function mesh(m,l,t){build(m,g=>{let a=t.forkBolt%2?[.9,.17,87]:[.78,.16,234],p=[];function ribbon(path,w){for(let i=1;i<path.length;i++)for(let j=0;j<5;j++){let pt=(n,h)=>[path[n][0]+w*Math.cos(h*1.257),path[n][1]+w*Math.sin(h*1.257),path[n][2]];g.quad(pt(i-1,j),pt(i-1,j+1),pt(i,j+1),pt(i,j))}}g.color(...a);g.emissive(...a,5);for(let i=0;i<=16;i++){let r=i&&i<16?.43:0;p.push([r*Math.sin(i*73+t.forkBolt),r*Math.cos(i*21),-i/16])}ribbon(p,.045);for(let j of [4,10])ribbon([p[j],[1,.4,-j/16-.05],[.75,.5,-j/16-.11],[1.7,.62,-j/16-.19]], .022)})}
