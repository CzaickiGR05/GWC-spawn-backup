export const schema='bool',local=true,instances=d=>Math.max(12,Math.floor(62*Math.min(1,d*d))),bounds=74,pointerEvents='none'
export function mesh(m){for(let s of [-1,1]){let a=[0,0,-.24],b=[0,0,.21];for(let [x,z] of [[.32,-.31],[.81,-.22],[.53,.03],[.49,.18],[.23,.12],[.17,.25]]){let c=[s*x,0,z];m.vertex(...a);m.vertex(...b);m.vertex(...c);b=c}m.vertex(...a);m.vertex(.09*s,.09,.06);m.vertex(0,0,.29)}}
export const shader=`
fn inFrame_colony(point:vec3f,radius:f32)->bool{
 let rel=point-camera.at;
 let z=dot(rel,camera.forward);
 let slope=tan(camera.fov*.5)*vec2f(camera.resolution.x/camera.resolution.y,1.);
 let offset=abs(vec2f(dot(rel,camera.right),dot(rel,camera.up)));
 return camera.fov<=0. || (z>=-radius && all(offset<=z*slope+radius*sqrt(1.+slope*slope)));
}
fn vertex(v:VertexInput,k:Thing,j:u32)->VertexOutput{
 let h=hash(j,13u);let a=h.x*6.283+camera.time*(.32+h.z*.31);let f=vec2f(cos(a),sin(a));let t=vec2f(-f.y,f.x);let r=13.+h.y*12.;if(!inFrame_colony(toWorld(vec3f(f.x*r,4.+h.z*10.+2.2*sin(3.*a+h.w*9.),f.y*r),k),1.6)){return VertexOutput(camera.at-camera.forward);}let q=v.at*(.62+h.w*.5);let flap=sin(camera.time*(17.+h.z*8.)+h.y*32.);let pos=f*(r+q.x)+t*(-q.z);return VertexOutput(toWorld(vec3f(pos.x,4.+h.z*10.+2.2*sin(3.*a+h.w*9.)+abs(q.x)*flap+q.y,pos.y),k));}
fn fragment(c:VertexOutput)->vec4f{return vec4f(.002,.001,.006,1.);}`
