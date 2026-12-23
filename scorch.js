import {fuses} from "./sandbank"
export const schema={mat:'u8',heat:'f32',span:'f32'},local=true,pointerEvents='none'
export function step(t,d){t.scorch.heat=Math.max(0,t.scorch.heat-d*.48)}
export const attributes={trackUV:'float32x2'}
export function mesh(m){for(let [x,y] of [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])m.vertex(x*.5,y*.5,0,x,y)}
export const shader=`struct VertexOutput{at:vec3f,uv:vec2f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{return VertexOutput(toWorld(v.at,k),v.trackUV);}
fn fragment(c:VertexOutput)->vec4f{
 let k=c.thing;let m=scorch_mat(k);let t=scorch_heat(k);let p=c.at;let grain=fract(sin(dot(floor(p*113.),vec3f(17.,39.,27.)))*1137.);
 let x=max(0.,(abs(c.uv.x)-1.)*scorch_span(k)+1.);var d=length(vec2f(x,c.uv.y))+.09*grain+.042*sin(dot(p,vec3f(51.,62.,45.)));
 var edgeD=d;if(m==7.){edgeD=length(vec2f(x,c.uv.y))+.018*sin(p.x*29.+p.z*34.)+.012*sin(p.z*52.);}
 d=edgeD;if(d>.95){discard;}
 var ash=vec3f(.012,.009,.009)+grain*.018+d*d*.03;var fire=vec3f(4.,.31,.022);
 if(m==1.){ash+=vec3f(.07,.066,.062)*(grain+.2);}
 if(m==2.){ash=vec3f(.045,.036,.021)*grain+vec3f(.058,.017,.004)*pow(abs(sin(p.y*190.+p.x*32.)),2.);}
 if(m==3.){ash=mix(vec3f(.052,.065,.105),vec3f(.49,.24,.067),smoothstep(.47,.86,d));fire=vec3f(8.,2.,.21);}
 if(m==4.){ash=vec3f(.12,.32,.4)*(.46+grain)+vec3f(.46,.63,.71)*smoothstep(.62,.9,d);fire=vec3f(2.,.59,.33);}
 if(m==5.){ash=vec3f(.19,.085,.024)*(.33+grain);}
 if(m==7.){
 let eye=normalize(camera.at-p);
 let bend=sin(p.x*8.+p.z*6.)*.055+.014*sin(p.z*35.);
 let n=normalize(c.normal+vec3f(bend,0.,.045*sin(p.x*9.-p.z*7.)));
 let refl=reflect(-eye,n);let fres=pow(1.-abs(dot(eye,n)),4.);
 let glint=pow(max(0.,cos(10.*refl.x+5.*refl.z+2.*bend)),110.);
 let edgelight=smoothstep(.87,.92,d)*smoothstep(.12,.8,sin(p.z*6.+p.x*4.+eye.x*5.));
 let glass=vec3f(.026,.014,.006)*(.8+.26*sin(28.*p.x+14.*p.z+bend*12.))+vec3f(.075,.069,.057)*fres+vec3f(.41,.33,.21)*(glint*.65+edgelight*.36);
 let rim=smoothstep(.54,.9,d);let hot=smoothstep(.06,.98,t);
 let molten=vec3f(3.8,.49,.025)*hot*(.3+grain*.29+exp(-abs(d-.53)*8.))+vec3f(2.,1.4,.26)*hot*hot*hot*(1.-rim);
 return vec4f(fogged(glass+molten,p),1.);}
 if(m==6.){ash=vec3f(.057,.038,.006)*grain;}
 return vec4f(fogged(ash+fire*t*(.15+exp(-abs(d-.48)*9.)*(.45+grain)),p),1.);}`
const {sin,cos,atan2,hypot,abs}=Math
export function trail(p,j,h,i,r,mat){
 let {x,y,z,nx,ny,nz,thing}=h,t=time.now,space=p.at.space,id='burn'+i,last=j[id]
 if(mat==='water'||thing?.broken){j[id]=null;return}
 if(p.voyage.hero===6&&fuses(h,space)){mat='fused';r=Math.max(.164,r)}
 let yaw=atan2(nx,nz),pitch=-atan2(ny,hypot(nx,nz)),dx=0,dy=0,dz=0
 if(last&&last.space===space&&last.thing===thing&&last.mat===mat&&last.t>t-.17&&last.nx*nx+last.ny*ny+last.nz*nz>.98){dx=x-last.x;dy=y-last.y;dz=z-last.z
 if(hypot(dx,dy,dz)>5||abs(dx*nx+dy*ny+dz*nz)>.045)dx=dy=dz=0
 else if(hypot(dx,dy,dz)<r*.57&&last.mark?.at){last.mark.scorch.heat=1;last.mark.ends=t+(mat==='fused'?65:20);last.t=t;return}}
 let len=hypot(dx,dy,dz),angle=len?atan2(dy*cos(pitch)+(dx*sin(yaw)+dz*cos(yaw))*sin(pitch),dx*cos(yaw)-dz*sin(yaw)):0
 let width=2*r,length=len+width*(len||mat==='fused'?1:1.85),off=.017+.003*sin(t*7)
 let mark=spawn({at:[space,x-dx*.5+nx*off,y-dy*.5+ny*off,z-dz*.5+nz*off],rotation:[pitch,yaw,angle],size:[length,width,.025],scorch:{span:length/width,heat:1,mat:Math.max(0,['road','stone','wood','metal','glass','sand','grass','fused'].indexOf(mat))},passable:true,ends:t+(mat==='fused'?65:20)})
 j[id]={x,y,z,nx,ny,nz,t,thing,space,mat,mark}
}
