export const local=true,schema={veil:'bool',seat:'bool',wind:'f32'},bounds=4,pointerEvents='none'
export function mesh(m,lod,o){for(let i=0;i<44;i++)for(let j=0;j<24;j++)for(let [x,y] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])m.vertex((i+x)/44,(j+y)/24,0)}
export const shader=`struct VertexOutput{at:vec3f,u:f32}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{let u=v.at.x;let b=v.at.y;let w=chiffon_wind(k);let tuck=chiffon_seat(k);let a=(u-.5)*3.14;let wave=b*b*(.011+w*.048)*sin(camera.time*4.+b*5.);let r=.173+b*.143+.013*sin(35.*u);var p=vec3f(sin(a)*r+wave,.784-.16*abs(sin(a))-.86*b+b*tuck*.54+.1*w*b,.04+.18*cos(a)+b*(.17+w*.31)-tuck*b*.19);if(chiffon_veil(k)<.5){p=vec3f(.04+sign(u-.5)*(.017+.045*b)+.032*(fract(u*2.)-.5)+wave,.125-b*select(.35,.26,u>.5),-.125-.119*b-wave);}return VertexOutput(toWorld(p,k),u);}
fn keep(c:VertexOutput)->bool{return chiffon_veil(c.thing)<.5||abs(c.u-.5)>.478||fract(dot(floor(c.pixel.xy),vec2f(.5,.25)))<.42;}
fn fragment(c:VertexOutput)->Lit{return Lit(vec3f(.89,.84,.73),c.at,c.normal,.55,0.,vec3f(.04));}`
