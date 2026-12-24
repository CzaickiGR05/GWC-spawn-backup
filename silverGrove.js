import {ground,rand,zone,path} from './overworld'
// Trunks and crowns on the block grid. Reuse the same map to hang the passable growth.
let groveV4
export function garden(){
 if(groveV4)return groveV4
 const timber=[],leaves=[],moss=[],trees=[],floor=new Set(),tops=new Map(),woods=new Set()
 const key=(x,z)=>x*512+z
 const log=(x,y,z,w,h,d,k=34)=>{for(let i=x;i<x+w;i++)for(let j=z;j<z+d;j++){if(k===34)floor.add(key(i,j));for(let a=y;a<y+h;a++)woods.add(32*key(i,j)+a)}}
 function crown(x,y,z,r,seed){for(let u=-r;u<=r;u++)for(let v=-r;v<=r;v++){
  let X=x+u,Z=z+v,n=rand(X+seed,Z-y),s=u*u+v*v
  if(s>(r+.08+n*.68)**2||zone(X,Z)!==4)continue
  let k=32*key(X,Z)+y
  if(!tops.has(k)&&y>=ground(X,Z)+4)tops.set(k,[X,y,Z])
 }}
 // Keep the three through-routes, but let the crowns cover them. Leave a few light wells.
 for(let i=128;i<232;i+=6)for(let j=-93;j<21;j+=6){
  let x=i+Math.floor(4*rand(i,j)),z=j+Math.floor(4*rand(j,i)),n=rand(i+1,j-6)
  if(z>19||n<.095||path(x+.5,z+.5)||trees.some(t=>(t[0]-x)**2+(t[1]-z)**2<20))continue
  let a=ground(x,z),b=ground(x+1,z),c=ground(x,z+1),d=ground(x+1,z+1),h=Math.max(a,b,c,d),lo=Math.min(a,b,c,d)
  if(lo<1||h-lo>2)continue
  let peak=h+5+Math.floor(rand(z-5,x)*4),dx=rand(x,z+4)>.5?1:-1,dz=rand(x-7,z)>.5?1:-1
  trees.push([x,z]);log(x,lo,z,2,peak-lo,2)
  let X=x+(dx>0?1:0),Z=z+(dz>0?1:0)
  log(X,peak,Z,2,1,2);log(x+(dx>0?2:-1),peak-1,Z,1,2,1)
  if(n>.32){let zz=z+(dz>0?2:-1);log(x,peak-1,zz,1,1,1);if(n>.64)log(x,peak-2,zz,1,1,1);crown(x,peak,zz,2,x)}
  crown(x,peak,z,3+Math.floor(n*1.5),x);crown(X,peak+1,Z,4,z);crown(X,peak+2,Z,2+(n>.53?1:0),z)
  if(n>.31)crown(X+dx*2,peak-1,Z,2,x)
 }
 // Combine horizontal runs and omit internal leaves. The underside stays irregular.
 let placed=new Set()
 function visible(k){let bits=0;for(let [bit,off] of [[1,1],[2,-1],[4,-32],[8,32],[16,-16384],[32,16384]])if(!tops.has(k+off)&&!woods.has(k+off))bits|=bit;return bits}
 // Expose just the outside of each fork, never a second bark plane beneath a leaf.
 for(let k of woods){
  let col=Math.floor(k/32),y=k-col*32,x=Math.round(col/512),z=col-x*512
  let mask=visible(k);if(y<=ground(x,z))mask&=~2
  if(mask&&y>=ground(x,z))timber.push([x+.5,y,z+.5,1,1,1,34,false,mask])
 }
 for(let [k,[x,y,z]] of tops){
  if(woods.has(k))continue
  if(!tops.has(k-1)&&!woods.has(k-1)&&rand(x,z-45)<.128){let length=Math.min(y-ground(x,z)-1,1+Math.floor(rand(z,x+75)*4));for(let j=1;j<=length;j++)if(woods.has(k-j)||tops.has(k-j)){length=j-1;break}if(length>0)moss.push([x,y,z,length])}
  if(placed.has(k))continue
  let faces=visible(k);if(!faces)continue
  let hi=x,lo=x,valid=i=>tops.has(i)&&!woods.has(i)&&!placed.has(i)&&(visible(i)&15)===(faces&15)
  while(valid(k+(hi+1-x)*16384))hi++
  while(valid(k+(lo-1-x)*16384))lo--
  for(let j=lo;j<=hi;j++)placed.add(k+(j-x)*16384)
  let mask=(faces&15)|(visible(k+(lo-x)*16384)&16)|(visible(k+(hi-x)*16384)&32)
  if(mask)leaves.push([(hi+lo+1)*.5,y,z+.5,hi-lo+1,1,1,35,true,mask])
 }
 groveV4={timber,leaves,moss,floor};return groveV4
}
