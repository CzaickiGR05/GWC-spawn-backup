import {material,build} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const local=true,schema='u8',pointerEvents='none'
export const surfaces={dispatchCanvas:'cdn/texture-canvas.png.pbr.json',dispatchLeather:'cdn/texture-leather.png.pbr.json',dispatchSteel:'cdn/texture-steel.png.pbr.json'}
export const shader=material(surfaces,{},0,{fragment:`if(incidentArt(c.thing)==3.){s.emissive*=.04+2.3*pow(max(0.,sin(camera.time*10.)),4.);}`})
export function mesh(m,l,t){build(m,g=>{
 const box=(x,y,z,w,h,d,b=0)=>g.box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2],b),c=(col,s=null)=>g.surface(s,.64).color(col).roughness(.74).metalness(0)
 let k=t.incidentArt
 if(k===1){c('#333039','dispatchCanvas');box(0,.01,0,.78,.319,.39,.119);c('#141321','dispatchLeather');box(0,0,0,.734,.099,.39,.044);for(let u of [-.22,.22]){box(u,.009,0,.053,.322,.405,.026);c('#c39552','dispatchSteel');box(u,.166,.2,.06,.051,.016,.007);c('#1b1b22','dispatchLeather')}for(let z of [-.13,.13]){g.tube([[-.218,.25,z],[-.14,.4,z],[.12,.409,z],[.218,.25,z]],.02,6)}c('#bf772f','dispatchSteel');box(.21,.328,0,.062,.01,.024)}
 else if(k===2){for(let j=0;j<4;j++){g.save();g.rotate(0,j*.25,0);c('#bdd7b8');box(.049*j,.032*j,0,.178,.032,.083,.002);c('#537360');box(.049*j,.032*j+.032,0,.162,.002,.068);c('#fff3ae');box(.049*j,.032*j,.0,.041,.035,.087);g.restore()}}
 else if(k===3){c('#202534','dispatchSteel');box(0,0,0,.42,.45,.17,.033);g.color('#ff1638').emissive('#ff1227',4);g.sphere([0,.237,.113],[.161,.164,.122],12)}
 else if(k===4){c('#4b201c','dispatchLeather');box(0,.012,0,.385,.22,.151,.044);c('#aa8051','dispatchSteel');box(0,.159,.08,.076,.062,.018,.008);g.tube([[-.149,.18,0],[-.108,.383,0],[.104,.388,0],[.15,.18,0]],.013,8)}
 else if(k===5){c('#242a37','dispatchSteel');box(0,0,0,1.83,.925,.798,.066);for(let y of [.1,.75]){c('#8f7657');box(0,y,0,1.848,.083,.814,.01)}c('#353f54');for(let x of [-.77,-.63,-.49,-.35,-.21,-.07,.07,.21,.35,.49,.63,.77])box(x,.24,0,.058,.414,.84,.014)}
 else {let h=k===6?'#ff2435':k===7?'#ffc468':'#6bdaff';g.color(h).emissive(h,k===6?2.3:4);box(0,-.5,0,1,1,1)}
})}
export function flash(o,msg,fin){if(detail<.48&&!fin)return;let a=o.at;spawn({at:[21,a.x,a.y+(o.crimeKind==='boss'?2.69:2.18),a.z],text:msg,style:`font:900 28px Arial;color:${fin?'#9afffc':'#ffdb97'};text-shadow:0 2px 5px #02070a`,ends:time.now+.5,passable:true})}
export function impact(pos,metal,fin){if(detail<.45&&!fin)return;spawn({at:pos,incidentArt:0+9,passable:true,size:[.023,.023,.023],color:metal?[.9,.18,65]:[.91,.08,75],'fx/emit':{glow:fin?2:.5,dust:metal?1:3,push:[0,1.5,0],lasts:.17},ends:time.now+.11})}
export function tracer(a,b,kind,beam){let x=b.x-a.x,y=b.y-a.y,z=b.z-a.z,len=Math.hypot(x,y,z),w=kind===6?.009:.027
 if(!beam)beam=spawn({at:[21,0,0,0],size:[1,1,1],rotation:[0,0,0],incidentArt:kind,passable:true,...(kind===6?{}:{ends:time.now+.079})})
 beam.at=[21,a.x+x*.5,a.y+y*.5,a.z+z*.5];beam.rotation=[-Math.atan2(y,Math.hypot(x,z)),Math.atan2(x,z),0];beam.size=[w,w,len];return beam}
