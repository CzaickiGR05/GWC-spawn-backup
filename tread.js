import {winterLoose} from './winterGrip'
import {roadsD} from './land/ground'
export const local=true,schema='f32',pointerEvents='none'
export const pipeline={blend:{color:{srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}},depthWriteEnabled:false}
export const vertexCount=6
export const shader=`struct VertexOutput{at:vec3f,across:f32}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{let uv=quad(v.vertexIndex);return VertexOutput(toWorld(vec3f(uv.x,0.,uv.y),k),uv.x);}
fn fragment(c:VertexOutput)->vec4f{let x=abs(c.across);let w=1.-smoothstep(.37,.5,x);let grooves=.64+.36*smoothstep(.013,.041,abs(x-.19));return vec4f(.009,.008,.007,w*grooves*tread(c.thing)*(.82+.22*shoreWear(c.at*63.)));}`
const {min,max,abs,sin,cos,hypot}=Math
let marks=[]
export function skid(t,v,u,w,hand,stop,water){let a=t.rotation.y,c=cos(a),s=sin(a),b=t.at,peak=0
 if(!t.paths)t.paths=[]
 const scooter=t.motorArt===26
 for(let i=0;i<4;i+=scooter?2:1){
 let front=i<2,X=scooter?0:i%2?.89:-.89,Z=(front?-1:1)*(scooter?.66:1.53),x=b.x+c*X+s*Z,z=b.z+c*Z-s*X,y=t.contacts[i]
 let slip=abs(front?t.frontSlip:t.rearSlip)||0
 let strength=min(1,max(0,(slip-.123)*4.6,hand&&!front?1:0,stop?(front?.94:.54):0))*min(1,max(0,(hypot(v,u)-2.4)/4))
 let prev=t.paths[i]
 if(strength<.06||water>.03||t.flats&(1<<i)||b.y+X*sin(t.rotation.z)-Z*sin(t.rotation.x)-y>.22||(t.at.space===11?winterLoose(x,z)>.2:scooter?t.loose>.2:roadsD(x,z)>3.69)||abs(x-380)<5&&z>41&&z<81||abs(z-156)<3&&x>443&&x<475){t.paths[i]=null;continue}
 peak=max(peak,strength)
 if(prev){let dx=x-prev.x,dz=z-prev.z,dy=y-prev.y,d=hypot(dx,dz);if(d<.215)continue
 if(d<1.35&&abs(dy)<.28){let m=spawn({tread:.21+.64*strength,at:[scooter?b.space:x >950?4:1,x-dx*.5,y-dy*.5+.017,z-dz*.5],rotation:[-Math.atan2(dy,d),Math.atan2(dx,dz),0],size:[scooter?.096:.217,.04,hypot(d,dy)+.013],passable:true,ends:time.now+65});marks.push(m);if(marks.length>950){let old=marks.shift();if(old.at)destroy(old)}}}
 t.paths[i]={x,y,z}
 }t.skidding=peak;return peak}
