export const schema='bool',local=true,pointerEvents='none',pipeline={blend:true,depthWriteEnabled:false}
export function shell(a,b,r=1){return [1.08*r*Math.sin(a)*Math.cos(b),1.45+r*Math.sin(b),-.55-1.3*r*Math.cos(a)*Math.cos(b)]}
export function mesh(m){for(let i=-26;i<26;i++)for(let j=-7;j<16;j++){
 let point=(i,j)=>shell(i*.08,j*Math.PI/32),a=point(i,j),b=point(i+1,j),c=point(i+1,j+1),d=point(i,j+1)
 if(Math.abs(a[0]+c[0])>1.62&&a[2]+c[2]>-2.16)continue
 for(let p of [a,b,c,a,c,d])m.vertex(...p)
}}
export const shader=`fn fragment(c:VertexOutput)->vec4f{
 let p=c.at-toWorld(vec3f(0.,1.45,-.55),c.thing);
 let z=rotate(vec3f(0.,0.,1.),c.thing);let x=rotate(vec3f(1.,0.,0.),c.thing);
 let n=normalize(p-.408*z*dot(z,p)-.143*x*dot(x,p));let v=normalize(camera.at-c.at);let r=reflect(-v,n);
 let f=pow(1.-abs(dot(n,v)),4.);let glint=pow(max(0.,dot(r,normalize(vec3f(.6,.7,-.4)))),600.);
 let a=.04+.42*f+.62*glint+.09*exp(-50.*abs(r.y));
 return vec4f(mix(vec3f(.04,.3,.45),vec3f(.67,.9,1.),smoothstep(-.12,.02,r.y))+glint*3.,a);
}`
