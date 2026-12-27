export const schema='u8',bounds=300,instances=102*22*8,pointerEvents='none'
export function mesh(m){function face(a,b,c,d){for(let v of [a,b,c,a,c,d])m.vertex(...v)}face([-.24,.13,-.2],[.24,.13,-.2],[.24,.11,.2],[-.24,.11,.2]);face([-.24,.11,.2],[.24,.11,.2],[.21,.48,.25],[-.21,.48,.25]);face([-.25,-.24,.1],[-.25,.22,.1],[-.25,.22,-.16],[-.25,.14,-.16])}
export const shader=`struct VertexOutput{at:vec3f,shade:vec3f}
fn inFrame_bleachers(point:vec3f,radius:f32)->bool{
 let rel=point-camera.at;
 let z=dot(rel,camera.forward);
 let slope=tan(camera.fov*.5)*vec2f(camera.resolution.x/camera.resolution.y,1.);
 let offset=abs(vec2f(dot(rel,camera.right),dot(rel,camera.up)));
 return camera.fov<=0. || (z>=-radius && all(offset<=z*slope+radius*sqrt(1.+slope*slope)));
}
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{var o:VertexOutput;let t=u32(bleachers(k));let j=(i/8u)%22u;let b=i/176u;let n=array(17u,16u,10u,22u)[t];let r=array(70.,79.,86.,90.)[t]+.44+.77*f32(j);let count=floor(r*.04362/.53);let seat=f32(i%8u);let a=(f32(b)-51.+(seat+.5)/count)*.04363323;let y=array(3.7,11.9,20.,26.)[t]+.32+.42*f32(j);let p=v.at+vec3f(0.,y,r);o.at=camera.at+vec3f(0.,-1000.,0.);if(inFrame_bleachers(toWorld(vec3f(r*sin(a),y,r*cos(a)),k),.85*max(size_x(k),max(size_y(k),size_z(k))))&&j<n&&seat<count&&!(b%4u==0u&&seat<2.)&&!(b%4u==0u&&j>=5u&&j<=9u&&seat>count-3.)){o.at=toWorld(vec3f(p.x*cos(a)+p.z*sin(a),p.y,p.z*cos(a)-p.x*sin(a)),k);}o.shade=array(vec3f(.045,.18,.36),vec3f(.75,.34,.022),vec3f(.63,.059,.023),vec3f(.016,.082,.29))[t]*(.64+.45*fract(sin(f32(i))*41.)+.38*v.at.y);return o;}
fn fragment(c:VertexOutput)->Lit{return Lit(c.shade,c.at,c.normal,.59,.04,c.shade*.12);}`
