export const local=true,schema='bool',vertexCount=6
export const shader=`
fn vertex(v:VertexInput,k:Thing)->VertexOutput{var o:VertexOutput;o.at=toWorld(vec3f(quad(v.vertexIndex)-.5,0.),k);return o;}
fn fragment(c:VertexOutput)->vec4f{
 let p=(c.pixel.xy/camera.resolution-vec2f(.5,.475))*vec2f(camera.resolution.x/camera.resolution.y,1.);
 let a=exp(-dot(p,p)*5.);
 let q=p*vec2f(.69,4.3)-vec2f(0.,.84);
 var sky=vec3f(.003,.009,.022)+vec3f(.052,.13,.209)*a+vec3f(.022,.071,.121)*exp(-dot(q,q)*4.);
 let rose=p-vec2f(-.17,-.088);
 sky+=vec3f(.19,.096,.049)*exp(-dot(rose,rose)*16.);
 let tile=p*32.;let cell=floor(tile)+vec2f(500.);let rand=hash(u32(cell.x),u32(cell.y));
 let star=length(fract(tile)-.1-.8*rand.yz);
 sky+=vec3f(.51,.79,1.)*step(.78,rand.x)*(1.-smoothstep(.005,.026+rand.w*.019,star))*(.22+.43*rand.w);
 return vec4f(sky,1.);
}`
