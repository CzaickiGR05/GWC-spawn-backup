import {sound} from './heroMix'
import {inverse} from './puncture'
import {objectHit} from './umRate'
export const schema={stress:'f32',marks:'u8',spots:'vec2f[8]'},local=true
export function mesh(m){for(let i of [0,1,2,0,2,3])m.vertex(i===1||i===2?.5:-.5,i>=2?.5:-.5,0)}
export const pipeline={blend:{color:{srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}},depthWriteEnabled:false}
export const shader=`
struct VertexOutput {at:vec3f, panePos:vec2f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{return VertexOutput(toWorld(v.at,k),v.at.xy*vec2f(size_x(k),size_y(k)));}
fn fragment(c:VertexOutput)->vec4f{
 let k=c.thing;var fracture=0.;for(var i=0u;i<8u;i++){let d=c.panePos-safetyGlass_spots(k,i);let r=length(d);let a=atan2(d.y,d.x+.00001);let q=.31+.64*safetyGlass_stress(k);
 let wob=.024*sin(r*87.+a*3.)+.013*sin(r*177.+a*5.);
 let spoke=abs(sin(6.*(a+wob)+.62*sin(a*5.)))*r/6.;let ring=abs(sin((r+.008*sin(a*9.)+.004*sin(a*16.))*52.))*.021;
 let w=max(.0016,fwidth(r)*.57);let line=1.-smoothstep(w*.3,w*1.5,min(spoke,ring+max(0.,r-.24*q)));
 fracture=max(fracture,max(line,1.-smoothstep(.008,.029,r))*(1.-smoothstep(.18*q,.65*q+.001,r))*select(0.,1.,f32(i)<safetyGlass_marks(k)));}
 let edge=pow(1.-abs(dot(normalize(camera.at-c.at),c.normal)),3.);
 return vec4f(mix(vec3f(.047,.125,.16)+edge*.18,vec3f(.63,.86,.94),fracture),.14+.37*edge+.49*fracture);
}`
const layouts={53:[[0,.946,-.303,1.407,.794,1.106]],0:[[0,1.68,-.58,1.77,.736,.57]],16:[[0,1.425,-.542,1.48,.408,.291]],8:[[0,1.465,-.636,1.52,.68,.26]],30:[[0,1.76,-1.147,1.97,.936,.548],...[-1,1].flatMap(s=>[[s*.995,1.76,-.32,1.27,.79,0,1.571],[s*.5,1.7,2.53,.73,.69]])],1:[...[-1,1].flatMap(s=>[[s*.665,3.26,-1.67,1.25,.81],...Array.from({length:4},(_,i)=>[s*1.38,3.26,-1.15+i*.96,.876,.81,0,1.571])])]}
export function panes(t){if(t.windowsVU||t.traffic||t.ruined)return;t.windowsVU=(layouts[t.motorArt]||[]).map(([x,y,z,w,h,pitch=0,yaw=0],i)=>{let o=spawn({safetyGlass:{},at:[t,x,y,z],size:[w,h,.01],rotation:[pitch,yaw,0],passable:false});o.laminated=i===0&&t.motorArt!==1;return o})}
function world(t,x,y,z){let r=t.rotation,c=Math.cos,s=Math.sin,u=x*c(r.z)-y*s(r.z),v=y*c(r.z)+x*s(r.z),b=z*c(r.x)+v*s(r.x);return [t.at.space,t.at.x+u*c(r.y)+b*s(r.y),t.at.y+v*c(r.x)-z*s(r.x),t.at.z+b*c(r.y)-u*s(r.y)]}
export function crack(o,n,h){if(!o?.at||o.gonePane)return;let t=o.at.parent;if(!t?.at)return;let a=o.at,g=o.safetyGlass,pos=world(t,a.x,a.y,a.z)
 if(h&&g.marks<8){let [x,y,z]=inverse(t.rotation,h.x-t.at.x,h.y-t.at.y,h.z-t.at.z);let [u,v]=inverse(o.rotation,x-a.x,y-a.y,z-a.z);g.spots[g.marks]=[u,v];g.marks++}else if(!g.marks){g.marks=1}
 g.stress+=n/(o.laminated?96:48);if(h)objectHit(t,n)
 let broken=g.stress>=1;if(broken||g.stress<.6)sound('cdn/sfx-small-glass-crack-tinkling-shards.mp3',pos,{gain:broken?1.2:.54,rate:broken?.83:1.28})
 if(!broken)return;o.gonePane=true;let rand=Math.random
 for(let j=0;j<38;j++){let u=(rand()-.5)*o.size.x,w=.013+rand()*.04;spawn({at:world(t,a.x+u*Math.cos(o.rotation.y),a.y+(rand()-.5)*o.size.y,a.z-u*Math.sin(o.rotation.y)),passable:true,color:[.83,.049,209],rotation:[j,j*3,0],size:[w,.007,w*.83],strikeFX:{shape:5,life:.78,speed:[rand()*4-2,rand()*3,rand()*4-2]},ends:time.now+.78})}destroy(o)}
