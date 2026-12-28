export const schema='bool',local=true,vertexCount=6,bounds=120,pointerEvents='none',instances=d=>d<=.25?0:Math.floor(9800*Math.min(1,d*d)),pipeline={depthWriteEnabled:false,blend:'add'}
export const shader=`struct VertexOutput{at:vec3f,q:vec2f,glint:vec3f}
fn inFrame_dcShower(point:vec3f,radius:f32)->bool{
 let rel=point-camera.at;
 let z=dot(rel,camera.forward);
 let slope=tan(camera.fov*.5)*vec2f(camera.resolution.x/camera.resolution.y,1.);
 let offset=abs(vec2f(dot(rel,camera.right),dot(rel,camera.up)));
 return camera.fov<=0. || (z>=-radius && all(offset<=z*slope+radius*sqrt(1.+slope*slope)));
}
fn vertex(v:VertexInput,k:Thing,j:u32)->VertexOutput{
let st=quad(v.vertexIndex);let h=hash(j,793u);let t=camera.time;let speed=13.+5.*h.w;let span=vec3f(46.,29.,46.);let drift=vec3f(1.6,-speed,.52);let p=camera.at+(fract(h.xyz+(drift*t-camera.at)/span+.5)-.5)*span;if((abs(p.x-300.)<42.&&abs(p.z-180.)<42.&&p.y<5.)||(abs(p.x-300.)<24.&&abs(p.z-180.)<24.&&p.y<23.)||(p.x>19.&&p.x<101.&&p.z>158.&&p.z<198.&&p.y<25.)||!inFrame_dcShower(p,1.)){p=camera.at-camera.forward*5.;}
let grid=abs(fract(p.xz/120.+.5)-.5)*120.;let offset=min(abs(grid-28.),abs(grid-60.));let lampDist=min(length(vec2f(grid.x-12.4,offset.y)),length(vec2f(grid.y-12.4,offset.x)));let glow=exp(-.24*length(vec2f(lampDist,p.y-12.)));let near=distance(camera.at,p);var gain=(.033+h.x*.066)*smoothstep(1.2,4.,near)*(1.-smoothstep(15.,23.,near));
let home=abs(p.xz-vec2f(-780.,-700.));if((p.x> -743.&&p.x< -637.&&home.y<6.&&p.y<min(14.,-23.+(p.x+740.)*.37))||(p.y<63.5&&all(abs(p.xz-vec2f(-780.,-660.))<vec2f(24.5,16.7)))||(p.y<6.&&home.x<42.&&home.y<37.)||(p.y<21.&&(distance(p.xz,vec2f(-780.,-660.))<25.||distance(p.xz,vec2f(-180.,-60.))<25.||distance(p.xz,vec2f(60.,180.))<25.||distance(p.xz,vec2f(900.,-420.))<25.))){gain=0.;}
let pt=p+camera.right*(st.x-.5)*(.013+.001*near)+drift*st.y*.021;return VertexOutput(pt,st,(vec3f(.56,.72,.94)+glow*vec3f(2.,1.,.3))*gain);}
fn fragment(c:VertexOutput)->vec4f{return vec4f(c.glint*sin(c.q.y*3.14159),1.);}`
