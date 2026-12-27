export const schema='bool',local=true,vertexCount=6,instances=2500,pointerEvents='none'
export const shader=`struct VertexOutput{at:vec3f}
fn inFrame_downpour(point:vec3f,radius:f32)->bool{
 let rel=point-camera.at;
 let z=dot(rel,camera.forward);
 let slope=tan(camera.fov*.5)*vec2f(camera.resolution.x/camera.resolution.y,1.);
 let offset=abs(vec2f(dot(rel,camera.right),dot(rel,camera.up)));
 return camera.fov<=0. || (z>=-radius && all(offset<=z*slope+radius*sqrt(1.+slope*slope)));
}
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{if(f32(i)>=2500.*size_x(k)){return VertexOutput(camera.at-camera.forward);}let n=hash(i,827u);let t=camera.time;let r=fract(n.xyz+vec3f(t*.052,-t*.74,0.));let a=camera.at+(r-.5)*vec3f(26.,17.,26.);if(!inFrame_downpour(a,.2)){return VertexOutput(camera.at-camera.forward);}return VertexOutput(a+camera.right*v.at.x*.006+vec3f(-.022,.18,0.)*v.at.y);}
fn fragment(c:VertexOutput)->vec4f{return vec4f(.044,.068,.09,1.);}`
