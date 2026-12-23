export const local=true,schema={kind:'u8',life:'f32'},pointerEvents='none'
export const pipeline={blend:{color:{srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}},depthWriteEnabled:false}
export function mesh(m,l,t){
 const k=t.silkFX.kind,{cos,sin}=Math
 function strip(n,fn){let old;for(let i=0;i<=n;i++){let a=fn(i/n,i);if(old)for(let j of [0,1,2,2,1,3])m.vertex(...(j<2?old[j]:a[j-2]));old=a}}
 if(k===3){
  // irregular radial adhesive fan, doubled threads and sagging cross ties
  let ray=(i,r)=>{i=i%11;let a=i*.5712+.105*sin(i*71),l=r*(.42+.068*sin(i*31.7));return [cos(a)*l,sin(a)*l]}
  for(let i=0;i<11;i++){
   let [x,y]=ray(i,1),[a,b]=ray(i+1,1)
   strip(9,u=>[-1,1].map(side=>{let w=(.017+.012*cos(u*6.28)+.08*(1-u)**6)*side+.013*sin(7*u+i);return [x*u-y*w,y*u+x*w,.34*(1-u)**4]}))
   for(let j=1;j<=4;j++)strip(6,u=>[-1,1].map(side=>{let r=(.189*j+.016*sin(i+j))*(1-.14*sin(3.14159*u))+.012*side;return [(x+(a-x)*u)*r,(y+(b-y)*u)*r,.32*(1-r)**4]}))
  }return
 }
 if(k===0){for(let h=0;h<3;h++)strip(24,u=>[-1,1].map(s=>{let a=u*24+h*2.094,r=.16*sin(u*3.14159),w=h?.055:.14;return [r*cos(a)+s*w*cos(h*2),r*sin(a)+s*w*sin(h*2),u-.5]}));return}
 if(k===1){for(let h=0;h<15;h++)strip(5,(u,i)=>[-1,1].map(s=>{let a=h*.37-1.02+.03*(i%2?1:-1)+s*.033*(1-u),r=.18+u*(.23+.075*sin(h*24));return [r*cos(a),r*sin(a),0]}));return}
 // opposing spirals around shoulders, hips and knees, tensioned down into a flared skirt
 for(let h=0;h<6;h++)strip(96,u=>[-1,1].map(s=>{let a=h*1.04+u*(h%2?24:-20),y=u-.5+.02*sin(3*a)+s*(h<3?.012:.006),r=.26+.16*sin(u*2.9)+.18*Math.pow(1-u,12)+.04*cos(u*9);return [r*sin(a),y,r*cos(a)]}))
}
export const shader=`struct VertexOutput{at:vec3f,side:f32}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 let r=select(0.,1.,silkFX_kind(k)==1.);
 let p=toWorld(v.at,k);let center=toWorld(vec3f(0.),k);
 let q=center+(v.at.x*camera.right+v.at.y*camera.up)*size_y(k)*(.92+.1*sin(camera.time*34.));
 return VertexOutput(mix(p,q,r),select(0.,1.,v.vertexIndex%6u==1u||v.vertexIndex%6u>=4u));}
fn castShadow(c:VertexOutput)->bool{return silkFX_kind(c.thing)!=1.;}
fn fragment(c:VertexOutput)->vec4f{
 let k=c.thing;let sense=silkFX_kind(k)==1.;let f=abs(c.side-.5)*2.;
 let tintSilk=mix(vec3f(2.,2.25,2.6),select(vec3f(.28,.46,.68),vec3f(.02,.48,3.),sense),f*f);
 return vec4f(tintSilk,select(.95,.8+.19*sin(camera.time*36.),sense));}`

export function step(t,dt){if(t.silkFX.kind!==3)return
 let w=t.silkFX.life*Math.min(1,Math.max(0,t.ends-time.now)*2.3)
 t.size.x+=(w-t.size.x)*(1-Math.exp(-35*dt));t.size.y=t.size.x;t.size.z=.16*t.size.x
}
