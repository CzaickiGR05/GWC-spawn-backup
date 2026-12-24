export function studioPaint(source){return source.replace('fn fragment(c: VertexOutput) -> Painted_','fn boothPaint(c: VertexOutput) -> Painted_')+`
fn fragment(c:VertexOutput)->vec4f{
 let s=boothPaint(c);let n=s.normal;let v=normalize(camera.at-c.at);
 let l=normalize(vec3f(-.48,.77,.63));let e=pow(1.-abs(dot(v,n)),3.);
 let key=.44+.9*max(0.,dot(n,l))+.25*n.y;
 let sheen=pow(max(0.,dot(n,normalize(v+l))),32.);
 return vec4f(s.color*key+vec3f(.32,.64,.87)*(.23*e+.5*sheen)+s.emissive,1.);
}`}
