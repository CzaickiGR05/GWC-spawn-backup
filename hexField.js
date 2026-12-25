import {sound} from './heroMix'
export const schema='bool',local=true,bounds=900,pointerEvents='none'
export const pipeline={blend:{color:{srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}},depthWriteEnabled:false}
const data=new Float32Array(8)
export const buffers={broadcast50:data}
let ready=false,prev=null,age=10,mix=0,show=false,air,wall
on('gpu',()=>{ready=true})
function field(x,y,z){let a=Math.abs(x+4280)/250,b=Math.abs(z+575)/325;return Math.max(b,a+b*.5)+Math.max(y,0)*.00065-1}
export function insideWestview(a){return a.space===7&&a.y<=220&&field(a.x,a.y,a.z)<=0}
export function step(dt){for(let p of having('voyage','player'))if(p.player===me){let v=p.voyage,a=v.seat?.at||p.at,live=a.space===7&&v.inGame
if(live&&!wall)wall=spawn({hexField:true,at:[7,-4280,0,-575],passable:true})
if(!live&&wall){destroy(wall);wall=null}
let pos=[a.x,a.y,a.z],inside=live&&insideWestview(a),change=inside!==show,travel=!prev||Math.hypot(a.x-prev[0],a.z-prev[2])>65
if(change){show=inside;age=0;data[3]=0;if(live){sound('tubeSwitch',null,{gain:.54});if(!travel){let lo=0,hi=1,q;for(let i=0;i<9;i++){let t=(lo+hi)/2;q=pos.map((n,j)=>prev[j]+(n-prev[j])*t);if((field(...q)<=0&&q[1]<=220)===inside)hi=t;else lo=t}data.set(q,4);data[3]=1}}}
prev=live?pos:null;age+=dt;mix=!live?0:travel&&inside?1:Math.max(0,Math.min(1,mix+(show?1:-1)*dt/.6));data[0]=mix;data[1]=age;data[2]=live?1:0;if(ready&&(age<2||change||mix>0))gpu.writeBuffer(data)
p.tubeLevel=mix;if(mix&&v.mode===3){if(!air)air=sound('tubeTown',null,{loop:true,gain:.01});air.gain=.32*mix}else if(air){air.stop(.12);air=null}
if(p.applauseAt){if(!show)p.applauseAt=0;else if(time.now>p.applauseAt){let line=p.bark||p.armor?.voice||p.optic?.voice||p.liberty?.voice;if(!line?.playing||time.now>p.applauseAt+3){p.clappedAt=time.now;sound('studioClaps',null,{gain:.49});p.applauseAt=0}}}
}}
export function mesh(m){let ring=[[250,0],[125,325],[-125,325],[-250,0],[-125,-325],[125,-325]];function v(i,y){let [a,b]=ring[i%6],f=1-.00065*Math.max(0,y);m.vertex(a*f,y,b*f)}for(let i=0;i<6;i++){for(let [h,k] of [[-12,0],[0,220]]){v(i,h);v(i+1,h);v(i,k);v(i,k);v(i+1,h);v(i+1,k)}v(i,220);v(i+1,220);m.vertex(0,220,0)}}
export const shader=`
var<storage,read> broadcast50:array<f32>;
fn hexDist50(p:vec3f)->f32{let q=abs(p.xz+vec2f(4280.,575.))/vec2f(250.,325.);return max(p.y-220.,(max(q.y,q.x+.5*q.y)+max(p.y,0.)*.00065-1.)*250.);}
fn snow50(p:vec2f)->f32{let q=fract(vec3f(p.xyx)*.1031);let b=q+dot(q,q.yzx+33.33);return fract((b.x+b.y)*b.z);}
fn fragment(c:VertexOutput)->vec4f{
let p=c.at;let q=abs(p.xz+vec2f(4280.,575.))/vec2f(250.,325.);let t=camera.time;let h=p.y;let s=dot(p.xz,vec2f(.63,.81));let f=vec2f(s,h);
let jitter=snow50(floor(vec2f(s*.27+t,h*1.5+t*4.)));let streak=pow(.5+.5*sin(h*1.43+.6*sin(s*.08+t)+t*2.),12.)*jitter;
let joint=min(abs(q.x-.5*q.y)*205.,q.y*220.);let rim=select(min(joint,min(abs(h)*2.,abs(h-220.))),min(joint,abs(max(q.y,q.x+.5*q.y)-.857)*250.),h>219.99);let seam=exp(-rim*.54)+.27*exp(-rim*.095);
let r=distance(p,vec3f(broadcast50[4],broadcast50[5],broadcast50[6]));let ring=exp(-abs(r-broadcast50[1]*29.)*.64)*broadcast50[3]*max(0.,1.-broadcast50[1]);
let plasma=.48+.16*sin(s*.041+h*.14+t)+.12*sin(h*.55-s*.03-t)+.15*jitter+streak;
let col=vec3f(.71,.005,.024)*plasma+vec3f(2.7,.28,.21)*(seam+ring*3.);
let dist=distance(camera.at,p);let air=max(0.,dist-42.);let dusk=westernDusk();
let fogMix=1.-exp(-air*mix(.00032+.00036*smoothstep(110.,570.,air),.00155,dusk));
let hue=mix(col,col*vec3f(.44,.52,.82),dusk);
let mist=mix(vec3f(.32,.55,.84),vec3f(.196,.275,.398),dusk);
return vec4f(mix(hue,mist,fogMix),exp(-air*.00067)*clamp((.21+.24*plasma+.42*seam+ring)*(1.-.87*broadcast50[0]),.025,.93));}
fn sitcom50(c:vec3f,uv:vec2f)->vec3f{
let m=broadcast50[0];let pop=max(0.,1.-broadcast50[1]/.6)*broadcast50[2];if(m+pop<=0.){return c;}
let px=uv*camera.resolution;let tick=floor(camera.time*24.);let noise=snow50(floor(px*.77)+tick)-.5;let row=snow50(vec2f(floor(px.y*.33),tick))-.5;let v=uv-.5;let shift=vec2f((.015+.022*row)*pop,0.)+v*.025*sin(length(v)*59.-broadcast50[1]*58.)*pop;
let split=vec3f(colliderTap(uv+shift).r,c.g,colliderTap(uv-shift).b);
let l=dot(c,vec3f(.29,.62,.09));let bw=clamp(1.14*l-.045+.065*sin(3.14*l),.004,1.)*(1.-.64*dot(v,v))+.028*noise+.007*sin(px.y*2.7);
return max(vec3f(0.),mix(mix(c,vec3f(bw),smoothstep(0.,1.,m)),clamp(split,vec3f(0.),vec3f(1.)),pop*.65)+pop*(noise*.51+row*.17+.12));}`
