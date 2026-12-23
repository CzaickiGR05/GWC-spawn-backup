// Swept triple cutting planes, ground fracture and ballistic spark fans.
export const schema={kind:'u8',life:'f32',age:'f32',heat:'bool',single:'bool'},local=true,pointerEvents='none',bounds=30,instances=60,vertexCount=6
export const pipeline={blend:{color:{srcFactor:'one',dstFactor:'one'},alpha:{srcFactor:'zero',dstFactor:'one'}},depthWriteEnabled:false}
on('frame',()=>{for(let o of having('rend'))o.rend.age=Math.max(0,1-(o.ends-time.now)/o.rend.life)})
export const shader=`
struct VertexOutput{at:vec3f,uv:vec2f,gain:f32}
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{
 let f=clamp(rend_age(k),0.,1.); let kind=rend_kind(k);let q=quad(v.vertexIndex);let h=q.y*2.-1.;let j=f32(i);let seed=fract(sin(j*47.27+3.)*832.11);let ang=j*2.39996;
 var pos=vec3f(0.);var u=q.x;var fade=1.-f*f;
 if(kind==3.){
 let axis=vec3f(cos(ang),seed*1.65-.26,sin(ang));let t=f*rend_life(k);let vel=(2.+fract(j*.371)*7.)*axis;
 let along=normalize(vel-vec3f(0,16.*t,0));let side=normalize(cross(camera.forward,along));
 pos=t*vel-vec3f(0,8.*t*t,0)+side*h*.024*fade+along*(u-.5)*(.04+.32*seed)*fade;
 fade*=1.-smoothstep(.36+.59*seed,1.,f);
 }else if(kind==4.){
 u=(j+q.x)/60.;let a=u*6.2831853;let tooth=fract(sin((j+q.x)%60.*23.91)*433.22);
 pos=vec3f(cos(a),0,sin(a))*((.82+.21*tooth)*(1.-fade*fade*(1.-f)*.91)+h*.053)+vec3f(0,.13*tooth*fade,0);
 }else{
 let twin=(kind==2.||kind==5.)&&rend_single(k)==0.;let group=select(20u,10u,twin);let blade=f32((i/group)%3u)-1.;let signX=select(1.,-1.,twin&&i>=30u);
 u=(f32(i%group)+q.x)/f32(group)*min(1.,f*5.+.21);
 let angle=select(select(.13,.94,kind==1.),.74*signX,twin);let way=vec2f(cos(angle),sin(angle));
 let width=sin(3.14159*u);let cut=(u-.5)*2.*select(-1.,1.,kind==1.||signX<0.);
 let xy=way*cut+vec2f(-way.y,way.x)*(blade*.091+h*.081*width+.065*cut*cut);
 pos=vec3f(xy,-(.94-.51*cut*cut+.11*f));
 if(kind==5.){pos=vec3f(xy*(.21+1.12*sqrt(f)),-.21-1.22*f-.21*width);}
 fade*=width;
 }
 return VertexOutput(toWorld(pos,k),vec2f(u,h),fade);
}
fn fragment(c:VertexOutput)->vec4f{
 let heat=rend_heat(c.thing)>0.;let rad=abs(c.uv.y);let edge=1.-rad;let core=pow(edge,9.);
 let flare=select(vec3f(.09,.39,.82),vec3f(2.9,.34,.008),heat);
 let glint=select(vec3f(3.,4.,5.),vec3f(8.,6.,2.5),heat);
 let strength=select(1.,.43+.57*sin(c.uv.x*3.14159),rend_kind(c.thing)==3.);
 return vec4f((flare*edge*edge+glint*core)*c.gain*strength,1.);
}`
