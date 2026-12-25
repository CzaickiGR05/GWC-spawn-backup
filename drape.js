export const schema={slot:'u8',wind:'f32',step:'f32',lift:'f32',kick:'f32',tuck:'f32'},local=true,bounds=10,pointerEvents='none'
export function mesh(m,lod,o){for(let i=0;i<72;i++)for(let j=0;j<18;j++)for(let [x,y] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])m.vertex((i+x)/72,(j+y)/18,0)}
export const shader=`struct VertexOutput{at:vec3f,fold:f32}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{let a=v.at.x*6.283185;let u=v.at.y;let s=drape_slot(k);let shirt=s==5.;let b=drape_lift(k);let wind=drape_wind(k);let tuck=drape_tuck(k);let kick=drape_kick(k);let t=camera.time;let hem=u*u;let fold=sin(a*14.+u*.8+wind*sin(t*6.));let f=select(.018,.006,shirt)*hem*fold;let r=.139+.085*smoothstep(0.,.21,u)+u*select(.119,.018,shirt)+f;let y=.133-u*select(select(.78,.674,s==6.)-.23*tuck-.12*wind,.216,shirt)+hem*.013*sin(5.*a+t*3.);var z=cos(a)*r*.82+hem*(.036*sin(t*3.)+wind*.083);var x=sin(a)*r;
var p=vec3f(x,y,z);if(!shirt){p.z-=max(0.,-cos(a))*u*(abs(drape_step(k))*.37+kick*5.2);p.y+=kick*u*1.12*max(0.,-cos(a));p=mix(p,vec3f(x*.72,.13-u*.62+cos(a)*.12,-.59*smoothstep(0.,.8,u)+.13*cos(a)),b);}else{p.x*=.99;p.z+=.014*cos(a);}
return VertexOutput(toWorld(p,k),fold);}
fn fragment(c:VertexOutput)->Lit{return Lit(vec3f(.86,.80,.71)*(.94+c.fold*.064),c.at,c.normal,.52,0.,vec3f(.04));}`
