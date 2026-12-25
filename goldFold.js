export const schema={wind:'f32',wave:'f32'},local=true,bounds=4,attributes={fold:'float32x2'}
export function mesh(m){for(let i=0;i<36;i++)for(let j=0;j<30;j++)for(let [a,b] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])m.vertex(0,0,0,(i+a)/18-1,(j+b)/30)}
export const shader=`fn vertex(v:VertexInput,k:Thing)->VertexOutput{let u=v.fold.x;let t=v.fold.y;let f=goldFold_wind(k);let w=goldFold_wave(k);let phase=camera.time*5.-t*8.;let z=.094+t*(.24+.94*f)+.068*smoothstep(0.,.35,t)*cos(17.*u+t*1.4+.33*sin(phase))+.082*t*sin(phase+u);return VertexOutput(toWorld(vec3f(u*(.255+t*(.16+.21*f))+w*t*t,-t*(1.27-.83*f)+.058*t*sin(phase+u*6.)+.023-.046*u*u,z),k));}
fn fragment(c:VertexOutput)->Lit{return Lit(vec3f(.68,.34,.013)*(.54+.46*abs(c.normal.z)),c.at,c.normal,.51,0.,vec3f(.012,.006,0.));}`
