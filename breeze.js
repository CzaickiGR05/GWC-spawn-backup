export const schema={x:'f32',z:'f32'},local=true
export function wind(source,which){return source.replace('c.normal = worldNormal',`let kindWind=${which}(k);
 let bladeWind=${which==='strand'?'kindWind<3.':'false'};
 if(bladeWind||${which==='strand'?'kindWind>=6.':'(kindWind>=21.&&kindWind<=23.)'}){
 let rootWind=vec2f(at_x(k),at_z(k));let farWind=distance(camera.at.xz,rootWind);
 if(farWind<112.){
 let tipWind=max(0.,v.at.y);let alongWind=min(1.,tipWind*select(.125,1.83,bladeWind));
 let phaseWind=dot(rootWind,vec2f(.41,.22))-camera.time*1.87;
 let gustWind=sin(phaseWind)+.5*sin(phaseWind*1.73+tipWind*.82);
 let flexWind=(vec2f(breeze_x(k),breeze_z(k))+vec2f(.076,.032)*gustWind+vec2f(.013,-.017)*sin(dot(c.at.xz,vec2f(5.,8.))+camera.time*5.))*alongWind*alongWind*(1.-smoothstep(64.,112.,farWind));
 c.at+=vec3f(flexWind.x,-min(.44*tipWind*size_y(k),dot(flexWind,flexWind)*select(.25,1.24,bladeWind)),flexWind.y);
 }} c.normal = worldNormal`)}
const active=new Set()
function push(x,y,z,r,f,burst,space=1){for(let id of ['strand','cape'])for(let t of near([space,x,y,z],r+2,id)){
 let grass=t.strand<3;if(!grass&&!(t.strand>=6||t.cape>=21&&t.cape<=23))continue
 let X=t.at.x-x,Z=t.at.z-z,d=Math.hypot(X,Z),u=1-d/(r+(grass?.35:.6));if(u<=0||Math.abs(t.at.y-y)>3+r*.3)continue
 if(!active.has(t)){active.add(t);t.spring={x:0,z:0,v:0,w:0,a:0,b:0};t.breeze={}}
 let m=t.spring,k=f*u*(grass?1:.32)/Math.max(.08,d);if(burst){m.v+=X*k*10;m.w+=Z*k*10}else{m.a+=X*k;m.b+=Z*k}
}}
export function flick(space,x,y,z){push(x,y,z,2.3,.85,true,space)}
export function shockWind(x,y,z){push(x,y,z,12,1.5,true)}
export function step(dt){for(let rock of changed('strand'))if(rock.strand>=3&&rock.strand<6&&rock.passable)rock.passable=false;for(let p of having('voyage','at'))if(p.at.space===1&&!p.voyage.seat)push(p.at.x,p.at.y,p.at.z,.81,.57,false)
 for(let p of having('motorArt','at'))if(Math.abs(p.roadV||0)>.3)push(p.at.x,p.at.y,p.at.z,2.15,1.32,false)
 for(let p of having('locals','at'))if(Math.hypot(p.at.x-mainCamera.at.x,p.at.z-mainCamera.at.z)<30)push(p.at.x,p.at.y,p.at.z,.68,.48,false)
 let h=Math.min(.03,dt)
 for(let t of active){if(!t.at){active.delete(t);continue}let m=t.spring;if(!m){active.delete(t);continue}let g=t.strand<3,k=g?155:44,b=g?9:4
 m.v+=((m.a-m.x)*k-b*m.v)*h;m.w+=((m.b-m.z)*k-b*m.w)*h;m.x+=m.v*h;m.z+=m.w*h;m.a=m.b=0
 let d=Math.hypot(m.x,m.z),s=Math.min(1,.48/Math.max(.001,d));if(t.breeze){t.breeze.x=m.x*s;t.breeze.z=m.z*s}
 if(d+Math.abs(m.v)+Math.abs(m.w)<.002){active.delete(t);delete t.breeze}
 }}
