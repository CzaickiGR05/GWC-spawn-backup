export const schema='u8',local=true,bounds=190,pointerEvents='none'
export const attributes={arcAxis:'float32x3',arcEdge:'float32x2'}
export const pipeline={blend:{color:{srcFactor:'src-alpha',dstFactor:'one'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}},depthWriteEnabled:false}
export function mesh(m,l,t){
 let seed=1251+Math.floor(t.forkBolt/2)*8191
 function rand(){seed=Math.imul(seed,1664525)+1013904223|0;return(seed>>>0)/4294967296}
 function path(a,b,r,n){if(!n)return [a,b];let q=a.map((x,i)=>(x+b[i])*.5+(i===2?0:r*(rand()*2-1)));return path(a,q,r*.57,n-1).slice(0,-1).concat(path(q,b,r*.57,n-1))}
 function trace(p,w,main){let N=p.length-1
 function vert(i,s){let a=p[Math.max(0,i-1)],b=p[Math.min(N,i+1)],k=w*(main?.88+.12*Math.cos(i*2):1-.96*i/N);m.vertex(...p[i],b[0]-a[0],b[1]-a[1],b[2]-a[2],s,k)}
 for(let i=0;i<N;i++){vert(i,-1);vert(i,1);vert(i+1,1);vert(i,-1);vert(i+1,1);vert(i+1,-1)}}
 let p=path([0,0,0],[0,0,-1],.46,5);trace(p,1,true)
 for(let j=0;j<5;j++){let a=p[2+5*j+Math.floor(rand()*5)],h=rand()*6.28,r=.42+rand()*.83,b=path(a,[a[0]+r*Math.sin(h),a[1]+r*Math.cos(h),a[2]-(.05+rand()*.14)],r*.24,3);trace(b,.45,false);let c=b[4];trace(path(c,[c[0]+.36*Math.cos(h),c[1]-.36*Math.sin(h),c[2]-.05],.09,2),.21,false)}
}
export const shader=`struct VertexOutput{at:vec3f,edge:vec2f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 let w=size_x(k);let l=size_z(k);let sc=vec3f(vec2f(min(w*clamp(l*.19,1.,3.),l*.45)),l);
 let p=toWorld(vec3f(0.),k)+rotate(sc*v.at,k);let side=normalize(cross(camera.at-p,rotate(sc*v.arcAxis,k))+vec3f(.000001));
 let width=max(.118*w*v.arcEdge.y,clamp(distance(camera.at,p)*.00135,.001,.026));return VertexOutput(p+side*width*v.arcEdge.x,v.arcEdge);}
fn fragment(c:VertexOutput)->vec4f{let x=abs(c.edge.x);let hue=select(vec3f(.22,.49,1.),vec3f(1.,.49,.075),u32(forkBolt(c.thing))%2u==1u);let life=fract((ends(c.thing)-camera.time)/3600.)*34285.714;let pulse=smoothstep(0.,.72,life);let core=1.-smoothstep(.018,.235,x);return vec4f(hue*exp(-5.*x)+core*(hue+vec3f(1.8)),(.15+.85*pulse)*sqrt(c.edge.y));}`
