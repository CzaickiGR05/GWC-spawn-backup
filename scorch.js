export const pipeline={blend:{color:{srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}},depthWriteEnabled:false}
import {fuses} from "./sandbank"
export const schema={mat:'u8',heat:'f32',span:'f32'},local=true,pointerEvents='none'
export function step(t,d){t.scorch.heat=Math.max(0,t.scorch.heat-d*.48)}
export const attributes={trackUV:'float32x2'}
export function mesh(m){for(let [x,y] of [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])m.vertex(x*.5,y*.5,0,x,y)}
const chars=new Float32Array(8*33)
export const buffers={timberBurn:chars}
let nextChar=0
function sear(j,id,h,t,r){let old=j[id],{x,y,z}=h
 let join=old?.wood&&old.t>t-.16&&Math.hypot(old.x-x,old.y-y,old.z-z)<1.6
 let a=join?old:h,slot=nextChar
 if(join&&Math.hypot(old.x-x,old.y-y,old.z-z)<.085){chars[old.slot*8+7]=1;old.t=t;return}
 nextChar=nextChar%32+1;slot=nextChar;chars.set([a.x,a.y,a.z,r,x,y,z,1],slot*8);j[id]={x,y,z,slot,t,wood:true}
}
on('frame',(now,dt)=>{let count=0;for(let i=1;i<=32;i++){let k=i*8;if(chars[k+3]>0){chars[k+7]-=dt*time.scale*.62;if(chars[k+7]< -12)chars[k+3]=0;count=i}}
 if(count||chars[0]){chars[0]=count;gpu.writeBuffer(chars)}})
export const shader=`var<storage,read> timberBurn:array<vec4f>;
fn timberAsh(p:vec3f)->vec2f{
 var result=vec2f(0.);let n=u32(timberBurn[0].x);
 for(var i=1u;i<=n;i++){
 let a=timberBurn[2u*i];let b=timberBurn[2u*i+1u];let u=b.xyz-a.xyz;let v=p-a.xyz;
 let e=v-u*clamp(dot(u,v)/max(.00001,dot(u,u)),0.,1.);let d=dot(e,e);
 if(a.w>0. && d<a.w*a.w*1.4){let grain=fract(sin(dot(floor(p*120.),vec3f(17.,39.,27.)))*1137.);let w=sqrt(d)/a.w+.15*grain+.055*sin(p.y*79.);let soot=1.-smoothstep(.41,1.08,w);result=max(result,vec2f(soot,soot*max(0.,b.w)*(.34+.66*grain)));}}
 return result;
}
struct VertexOutput{at:vec3f,uv:vec2f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{return VertexOutput(toWorld(v.at,k),v.trackUV);}
fn fragment(c:VertexOutput)->vec4f{
 let k=c.thing;let m=scorch_mat(k);let t=scorch_heat(k);let p=c.at;let grain=fract(sin(dot(floor(p*113.),vec3f(17.,39.,27.)))*1137.);
 let x=max(0.,(abs(c.uv.x)-1.)*scorch_span(k)+1.);var d=length(vec2f(x,c.uv.y))+.09*grain+.042*sin(dot(p,vec3f(51.,62.,45.)));
 var edgeD=d;if(m==7.){edgeD=length(vec2f(x,c.uv.y))+.018*sin(p.x*29.+p.z*34.)+.012*sin(p.z*52.);}
 d=edgeD;if(d>.95){discard;}
 var ash=vec3f(.012,.009,.009)+grain*.018+d*d*.03;var fire=vec3f(4.,.31,.022);
 if(m==1.){ash+=vec3f(.07,.066,.062)*(grain+.2);}
 if(m==2.){ash=vec3f(.0015,.0007,.0004)*grain+vec3f(.003,.001,.0006)*pow(abs(sin(p.y*190.+p.x*32.)),2.);}
 if(m==3.){ash=mix(vec3f(.052,.065,.105),vec3f(.49,.24,.067),smoothstep(.47,.86,d));fire=vec3f(8.,2.,.21);}
 if(m==4.){ash=vec3f(.12,.32,.4)*(.46+grain)+vec3f(.46,.63,.71)*smoothstep(.62,.9,d);fire=vec3f(2.,.59,.33);}
 if(m==5.){ash=vec3f(.19,.085,.024)*(.33+grain);}
 if(m==7.){
 let eye=normalize(camera.at-p);
 let wave=sin(2.1*p.x+1.33*p.z)+.34*cos(5.3*p.z-3.7*p.x);
 let n=normalize(c.normal+vec3f(.039*wave,0.,.035*sin(p.z*3.7+p.x*2.2)));
 let refl=reflect(-eye,n);let fres=pow(1.-abs(dot(eye,n)),3.);
 let cloud=.5+.5*sin(7.*refl.x+3.*refl.z+1.6*sin(refl.z*6.+refl.y*5.));
 let glint=pow(cloud,44.);
 let silver=vec3f(.045,.057,.061)+vec3f(.095,.11,.12)*cloud*cloud+vec3f(.53,.54,.52)*glint;
 let hot=smoothstep(.09,1.,t);
 let molten=vec3f(2.6,.4,.03)*hot*(.36+grain*.1+exp(-abs(d-.5)*6.));
 let opacity=clamp(.29+.41*fres+.19*glint+.66*hot,.25,1.);
 return vec4f(fogged(silver+molten,p),opacity);}
 if(m==6.){ash=vec3f(.057,.038,.006)*grain;}
 return vec4f(fogged(ash+fire*t*(.15+exp(-abs(d-.48)*9.)*(.45+grain)),p),1.);}`
const {sin,cos,atan2,hypot,abs}=Math
export function trail(p,j,h,i,r,mat){
 let {x,y,z,nx,ny,nz,thing}=h,t=time.now,space=p.at.space,id='burn'+i,last=j[id]
 if(space===9&&Math.abs(ny)<.65&&(thing?.lakePart||thing?.packanack)){sear(j,id,h,t,Math.max(.21,r));return}
 if(Math.abs(ny)<.65){if(thing?.packanack||thing?.lakePart)mat=thing.lakePart===3||thing.lakePart===7?"stone":"wood";r=Math.max(.18,r);let b=mainCamera.at;if((b.x-x)*nx+(b.y-y)*ny+(b.z-z)*nz<0){nx=-nx;ny=-ny;nz=-nz}}
 if(mat==='water'||thing?.broken){j[id]=null;return}
 if(p.voyage.hero===6&&fuses(h,space)){mat='fused';r=Math.max(.118,r*.79)}
 let yaw=atan2(nx,nz),pitch=-atan2(ny,hypot(nx,nz)),dx=0,dy=0,dz=0
 if(last&&last.space===space&&last.thing===thing&&last.mat===mat&&last.t>t-.17&&last.nx*nx+last.ny*ny+last.nz*nz>.98){dx=x-last.x;dy=y-last.y;dz=z-last.z
 if(hypot(dx,dy,dz)>5||abs(dx*nx+dy*ny+dz*nz)>.045)dx=dy=dz=0
 else if(hypot(dx,dy,dz)<r*.57&&last.mark?.at){last.mark.scorch.heat=1;last.mark.ends=t+(mat==='fused'?65:20);last.t=t;return}}
 let len=hypot(dx,dy,dz),angle=len?atan2(dy*cos(pitch)+(dx*sin(yaw)+dz*cos(yaw))*sin(pitch),dx*cos(yaw)-dz*sin(yaw)):0
 let width=2*r,length=len+width*(len||mat==='fused'?1:1.85),off=(abs(ny)<.65?(.004):.017)+.003*sin(t*7)
 let mark=spawn({at:[space,x-dx*.5+nx*off,y-dy*.5+ny*off,z-dz*.5+nz*off],rotation:[pitch,yaw,angle],size:[length,width,.025],scorch:{span:length/width,heat:1,mat:Math.max(0,['road','stone','wood','metal','glass','sand','grass','fused'].indexOf(mat))},passable:true,ends:t+(mat==='fused'?65:20)})
 j[id]={x,y,z,nx,ny,nz,t,thing,space,mat,mark}
}
