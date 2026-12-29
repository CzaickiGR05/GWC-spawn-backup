import {build} from 'lib/mesh'
export const schema={age:'f32'},local=true,pointerEvents='none'
export function mesh(m){build(m,g=>g.sphere([0,0,0],.5,28))}
export const shader=`
fn sootHash(p:vec3f)->f32{var a=fract(p*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
fn sootCloud(p:vec3f)->f32{let i=floor(p);let f=fract(p);let w=f*f*(3.-2.*f);let x=vec3f(1,0,0);let y=x.zxy;let z=x.yzx;
return mix(mix(mix(sootHash(i),sootHash(i+x),w.x),mix(sootHash(i+y),sootHash(i+y+x),w.x),w.y),mix(mix(sootHash(i+z),sootHash(i+z+x),w.x),mix(sootHash(i+z+y),sootHash(i+z+y+x),w.x),w.y),w.z);}
fn fragment(c:VertexOutput)->vec4f{let t=skyBurn_age(c.thing);let p=c.at*.17-vec3f(0.,t*8.,0.);let n=.57*sootCloud(p)+.29*sootCloud(p*2.7)+.14*sootCloud(p*7.);
let rim=abs(dot(c.normal,normalize(camera.at-c.at)));let heat=n+.18*rim-t*.92;
if(n+rim*.52<.37+t*.34){discard;}
let smoke=vec3f(.021,.019,.024)*(.24+2.1*n);let fire=mix(vec3f(.56,.024,.002),vec3f(6.,1.26,.053),smoothstep(.12,.52,heat));return vec4f(mix(smoke,fire,smoothstep(.06,.28,heat))+vec3f(4.,4.,1.2)*smoothstep(.57,.85,heat),1.);}`
