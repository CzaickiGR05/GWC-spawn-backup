import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,shader=material({},{},0)
export function mesh(m,l,t){build(m,g=>{let id=t.goldDoor,A='#ffc139';g.color(A).roughness(.23).metalness(.74).emissive(A,.34)
if(id===1){for(let s of [-1,1]){g.save();g.scale(s,1,1);g.extrude([[-.01,3.75],[1.25,3.08],[1.64,2.32],[1.86,0],[4,0],[3.92,3.3],[3.62,4.75],[2.98,5.58],[2.22,6.13],[1.28,6.49],[-.01,6.66]],.85,.12);let pts=[[.48,4.95,0],[2.74,5.27,0],[2.57,4.19,0],[1.56,3.78,0],[.62,3.97,0],[.48,4.95,0]];g.translate(0,0,-.94);g.tube(pts,.115,14);g.color('#fb1205').emissive('#ff1805',4);for(let i=1;i<4;i++)g.tri(pts[0],pts[i],pts[i+1]);g.restore()}}
if(id===2)g.emissive(A,5).torus([0,0,0],[0,1,0],1,.019,64)
if(id===3){g.cylinder([0,0,-.03],[0,0,.03],.116);g.torus([0,0,-.031],[0,0,1],.094,.009)}if(id===4)g.color('#b7ebff').lathe([[0,-.17],[.08,-.17],[.014,-.15],[.012,-.03],[.063,0],[.09,.12],[.082,.12],[.05,.02],[0,0]],24)
if(id===5){g.emissive('#ffdf69',9);for(let i=0;i<120;i++){let x=Math.sin(i*45)*.7,y=4*Math.abs(Math.sin(i*32)),z=Math.cos(i)*.48;g.cylinder([x*y/4,y,z],[x*(y+.21)/4,y+.21,z],.012,.002,4)}}})}
