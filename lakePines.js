import {lake,road,sites,radius} from './cunningham'
export const schema='u16',local=true
// Identical roll order to the close forest, including the turn only for accepted trees.
export function grove(i,j,plant){
 let seed=(i*7231+j*193)|0,r=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296
 for(let k=0;k<38;k++){
  let x=(i+r())*60,z=(j+r())*60,y=lake(x,z),s=.63+r()*.89
  if(y< -1||road(x,z)<3||sites.some(([,u,v])=>Math.abs(x-u)<65&&Math.abs(z-v)<37))continue
  plant(x,y-.3,z,s,r()*6,x< -850&&Math.abs(z)<480)
 }
}
let tiles=[]
export function woodland(on){
 if(!on){for(let t of tiles)destroy(t);tiles=[];return}
 if(tiles.length)return
 for(let i=-13;i<13;i++)for(let j=-10;j<10;j++){
  let x=i*180+90,z=j*180+90;if(radius(x,z)>2380)continue
  tiles.push(spawn({lakePines:(i+13)*20+j+10,at:[9,x,0,z],passable:true}))
 }
}
export const attributes={foot:'float32x3',shade:'float32'}
export const bounds=[206,420,206]
export function mesh(m,lod,t){
 const i=Math.floor(t.lakePines/20)-13,j=t.lakePines%20-10
 function plant(X,Y,Z,s,a,wet){
  let x=X-i*180-90,z=Z-j*180-90,h=(wet?10:18)*s,w=(wet?3.8:2.85)*s
  function ring(bottom,top,width,light){
   for(let k=0;k<4;k++){
    let u=a+k*1.57079633,b=u+1.57079633
    m.vertex(x,Y+top,z,x,Y,z,light*1.36)
    m.vertex(x+Math.cos(u)*width,Y+bottom,z+Math.sin(u)*width,x,Y,z,light*.55)
    m.vertex(x+Math.cos(b)*width,Y+bottom,z+Math.sin(b)*width,x,Y,z,light*.75)
   }
  }
  let light=.72+a*.07
  ring(-1,h*.54,.31*s,.48);ring(h*.24,h*.82,w,light);ring(h*.49,h,w*.73,light*1.25)
 }
 for(let u=0;u<3;u++)for(let v=0;v<3;v++)grove(i*3+u,j*3+v,plant)
}
export const shader=`struct VertexOutput{at:vec3f,shade:f32}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 let root=toWorld(v.foot,k);let d=distance(root.xz,camera.at.xz);
 let f=smoothstep(94.,147.,d);
 return VertexOutput(root+(v.at-v.foot)*vec3f(f,select(0.,1.,f>0.),f),v.shade);
}
fn fragment(c:VertexOutput)->Lit{let albedo=vec3f(.021,.054,.027)*c.shade; return Lit(albedo, c.at, c.normal, .94, 0., vec3f(0.));}`
