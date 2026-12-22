import {cx,cz,deck} from './flightZone'
import {sound} from 'lib/sound'
export const schema='u8',local=true,pointerEvents='none',bounds=500
export function launch(){function add(arsenal,x=0,y=0,z=0,a=0){return spawn({ny:true,arsenal,at:[7,cx+x,deck+y,cz+z],rotation:[0,a,0],passable:arsenal===3})}
function fx(flagship,x,y,z){return spawn({ny:true,flagship,passable:true,at:[7,cx+x,deck+y,cz+z]})}
add(1);add(2);add(7);fx(1,35,13.2,-2);fx(2,0,-10,-104);fx(3,0,-265.25,0);fx(4,35,14.5,-2)
for(let s of [-1,1])for(let j of [-1,1]){let x=s*79,z=j*102;add(4,x,-6,z);add(3,x,-6,z);fx(5,x,-9,z);for(let h of [-1,1])spawn({ny:true,at:[7,cx+s*55,deck-7,cz+z+h*34],size:[32,7,16],color:[.41,.026,248],'shape/box':true,passable:false})}
for(let i=0;i<4;i++){add(i%2?5:6,-37,0,-52-i*29,.29);add(6,37,0,61+i*29,-.45);add(5,-19,-15.65,76+22*i,1.57)}
for(let [x,y,z] of [[0,-6,-104],[0,-10,-64],[0,-6,-19],[0,-6,34],[0,-6,94],[35,15,-2],[-32,-6,53]])spawn({ny:true,at:[7,cx+x,deck+y,cz+z],passable:true,color:[.88,.089,226],'light/lamp':{range:31,intensity:460,castShadow:false}})
add(8,10,-263.56,-190);add(5,10,-263.56,-190,Math.PI)
}
export function step(dt){for(let t of having('arsenal'))if(t.arsenal===3){t.rotation.y+=dt*4.7;let a=mainCamera.at,d=Math.hypot(a.x-t.at.x,a.y-t.at.y,a.z-t.at.z);if(a.space===7&&d<410){if(!t.engine)t.engine=sound('carrierHum',null,{loop:true,gain:.01});t.engine.gain=.23*(1-d/410)**2}else if(t.engine){t.engine.stop(.2);t.engine=null}}}
export const pipeline={blend:{color:{srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}},depthWriteEnabled:false}
export const shader=`fn fragment(c:VertexOutput)->vec4f{let k=flagship(c.thing);let p=c.at-vec3f(at_x(c.thing),at_y(c.thing),at_z(c.thing));if(k==3.){return vec4f(.006,.01,.023,.34*(1.-smoothstep(.57,1.,length(p.xz/vec2f(102.,232.)))));}if(k==5.){return vec4f(.85,.93,1.,.059*(.6+.4*sin(p.y*.51+camera.time*7.+3.*sin(p.x)))*smoothstep(-65.,0.,p.y));}if(k==1.){let grid=abs(fract(p.xz*3.)-.5);return vec4f(.02,1.,2.,.44+.3*step(.43,max(grid.x,grid.y))+.22*cos(atan2(p.x,p.z)-camera.time));}return vec4f(.22,.58,.79,.14+.15*pow(abs(sin(p.y*1.2)),12.));}`
export function mesh(m,l,t){let k=t.flagship;function q(a,b,c,d){for(let p of [a,b,c,c,d,a])m.vertex(...p)}if(k===3)return q([-102,0,-232],[102,0,-232],[102,0,232],[-102,0,232]);if(k===4){for(let s of [-11,11])q([s,-2,-14],[s,2,-14],[s,2,14],[s,-2,14]);return q([-11,-2,-14],[11,-2,-14],[11,2,-14],[-11,2,-14])}for(let i=0;i<64;i++){let p=(j,r,y)=>[Math.sin(j*.098175)*r,y,Math.cos(j*.098175)*r];let r=k===1?3:k===2?6:27,h=k===2?5:0,b=k===1?0:k===2?6:36;q(p(i,r,h),p(i+1,r,h),p(i+1,b,k===5?-65:-h),p(i,b,k===5?-65:-h))}}
