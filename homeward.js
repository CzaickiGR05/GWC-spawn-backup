// A small perspective diorama beyond the chop. Aerial perspective baked by depth layer.
export const schema='bool'
export const attributes={shoreInk:'float32x3'}
export const shader=`struct VertexOutput { at:vec3f, ink:vec3f }
fn vertex(v:VertexInput,k:Thing)->VertexOutput{return VertexOutput(toWorld(v.at,k),v.shoreInk);}
fn fragment(c:VertexOutput)->vec4f{let flash=pow(.5+.5*cos(camera.time*1.72),8.);return vec4f(c.ink*select(1.,.4+flash*4.,c.ink.x>4.),1.);}`
export function mesh(m){
 let seed=80
 const r=()=>((seed=seed*16807%2147483647)/2147483647)
 const tri=(a,b,c,t)=>{for(let p of [a,b,c])m.vertex(...p,...t)}
 function block(x,y,z,w,h,t,w2=w){let a=[x-w,y,z],b=[x+w,y,z],c=[x+w2,y+h,z],d=[x-w2,y+h,z];tri(a,b,c,t);if(w2)tri(c,d,a,t)}
 const blue=[.087,.112,.134],bark=[.054,.073,.097],chalk=[.62,.45,.296],roof=[.19,.104,.083]
 for(let j=0;j<3;j++){
  let z=-150+105*j, last=0
  for(let x=-510;x<=510;x+=2){
   let h=(1-Math.min(1,(Math.abs(x)/505)**5))*(32-11*j+7*Math.sin(x*.038+j)+4*Math.sin(x*.058)+1.1*Math.sin(x*.36)+r()*2+ (j===2?17*Math.exp(-(((x+62)/40)**2)):0))
   let a=[x-2,last,z],b=[x,h,z],c=[x,-10,z],d=[x-2,-10,z],t=[[.36,.31,.3],[.2,.192,.2],blue][j]
   tri(a,b,c,t);tri(c,d,a,t);last=h
   if(j===2&&h>3){block(x,h-2,z+1,1+r()*2,2+r()*4,blue,0);block(x,0,z+2,1.2,h*.46,bark,1.5)}
  }
 }
 for(let i=0;i<170;i++){
  let x=i*1.8-152
  block(x,-6,64,2,12+1.7*Math.cos(.08*x)+1.1*r(),[.079,.088,.105],1.6)
 }
 for(let i=0;i<101;i++){
  let x=(r()-.5)*270,h=2+3*r(),y=1+r()*6,z=65+i*.18
  let w=1+r()*2
  block(x,-2,z,w,h+y+2,r()<.39?[.26,.213,.187]:blue);block(x,y+h,z,w+.35,1+r(),roof,r()*w)
  block(x-w*.5,y+h,z,.32,2,blue)
  block(x,0,86,2.5,1+r()*3,bark,1)
  if(r()<.68)block(x+.7,y+h*.48,z+.1,.42,.77,[2.8,1.16,.22])
 }
 for(let i=0;i<125;i++)block(r()*288-144,-3,89,2,4+r()*2,[.065,.077,.094],1)
 let x=-62
 block(x,12,69,4,26,chalk,2);block(x,12,70,2,26,blue,1);block(x,38,70,3,1.5,bark);block(x,39,70,1.8,3,bark);block(x,42,70,2.6,2,bark,0);block(x,39.6,71,1.25,2,[9,5,1.6]);block(x,43,71,.2,3,bark)
}
