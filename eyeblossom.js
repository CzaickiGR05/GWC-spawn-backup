import {ground,rand,zone,path} from './overworld'
import {garden} from './silverGrove'
export const schema='u16',local=true,bounds=108,attributes={sprig:'float32x4'}
export function mesh(m,l,t){
 const id=t.eyeblossom,X=id%16*36-288,Z=Math.floor(id/16)*36-288,{floor,moss}=garden()
 function quad(a,b,c,d,k,seed=0){let v=(p,u,w)=>m.vertex(p[0]-X,p[1],p[2]-Z,u,w,k,seed);v(a,0,0);v(b,1,0);v(c,1,1);v(a,0,0);v(c,1,1);v(d,0,1)}
 function plant(x,y,z,w,h,k,r){for(let s of [-1,1])quad([x-w,y,z-w*s],[x+w,y,z+w*s],[x+w,y+h,z+w*s],[x-w,y+h,z-w*s],k,r)}
 for(let [x,y,z,len] of moss){if(x<X||x>=X+36||z<Z||z>=Z+36)continue
 for(let i=0;i<len;i++)plant(x+.5,y-i-1+.017,z+.5,.39,.962,i===len-1?3:2,rand(x+i,z))}
 for(let x=X;x<X+36;x++)for(let z=Z;z<Z+36;z++){
  if(zone(x,z)!==4||floor.has(x*512+z))continue
  let y=ground(x,z);if(y<1)continue
  let trail=path(x,z),r=rand(x+62,z-98),a=rand(x-6,z),b=rand(x,z-8),cx=x+.3+.4*a,cz=z+.3+.4*b
  if(r<(trail?.17:.46)){
   let Y=y+.075;quad([x,Y,z],[x+1,Y,z],[x+1,Y,z+1],[x,Y,z+1],4,r)
   for(let [u,v] of [[1,0],[-1,0],[0,1],[0,-1]]){
    let xx=x+.5+u*.5,zz=z+.5+v*.5;let H=ground(x+u,z+v)>y||floor.has((x+u)*512+z+v)
    let ax=xx-.031*u,bz=zz-.031*v,h=H?.49:.073
    quad([ax-.5*v,y,bz-.5*u],[ax+.5*v,y,bz+.5*u],[ax+.5*v,y+h,bz+.5*u],[ax-.5*v,y+h,bz-.5*u],H?5:4,r)
   }
   y=Y
  }
  if(r>(trail?.89:.62))plant(cx,y,cz,.39,.48+b*.49,1,a)
  else if(r<(trail?.013:.047)){
   // The two crossed pixel silhouettes carry a stem, folded petals or an open cup.
   let open=a>.79;plant(cx,y,cz,.36,.79,open?7:6,b)
   if(open){let h=y+.551,w=.105;quad([cx-w,h,cz-w],[cx+w,h,cz-w],[cx+w,h,cz+w],[cx-w,h,cz+w],8)}
  }
 }
}
export const shader=`struct VertexOutput{at:vec3f,sprig:vec4f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{return VertexOutput(toWorld(v.at,k),v.sprig);}
fn sprout(c:VertexOutput)->i32{
 let f=vec2i(floor(c.sprig.xy*16.));let k=i32(round(c.sprig.z));let x=f.x;let y=f.y;let a=abs(f32(x)-7.5);let seed=u32(c.sprig.w*500.);
 let col=hash(u32(x),seed);let px=hash(u32(x)+seed,u32(y));
 if(k==1||k==5){let blade=hash(u32(x/2),seed+1u);let h=1.+(blade.x*.56+col.x*.44)*(18.-a*.53);return select(0,1,f32(y)<h&&col.y>.16);}
 if(k==2||k==3){let braid=hash(u32(x/2),seed/20u);let h=select(0.,(1.-braid.x)*11.+col.z*4.,k==3);return select(0,2,braid.y>.17&&f32(y)>=h&&px.y>.08&&col.x>.08);}
 if(k==4){return 4;}if(k==8){return 8;}
 if(y<9){if(a<1.){return 9;}return select(0,1,(y==3||y==6)&&a<3.||y==4&&x>8&&x<12||y==7&&x>=4&&x<7);}
 if(k==6){return select(0,6,a<3.&&y<15&&!(y>12&&a>2.)&&!(y==14&&a<1.));}
 if(y==9&&a<4.){return 9;}if(y==10&&a<5.){return 6;}if(y==11&&a<7.){return select(6,8,a<2.);}if(y==12&&a>3.){return 6;}if(y==13&&a>5.&&a<7.){return 6;}return 0;
}
fn keep(c:VertexOutput)->bool{return sprout(c)>0&&distance(camera.at,c.at)>.26;}
fn fragment(c:VertexOutput)->Lit{
 let span=max(fwidth(c.sprig.x),fwidth(c.sprig.y))*16.;let k=sprout(c);let f=vec2u(floor(c.sprig.xy*16.));let r=hash(f.x+u32(c.sprig.w*810.),f.y);let v=c.sprig.y;
 var a=vec3f(.208,.25,.204)*(.44+v*.68)*(.55+r.x*.79);
 if(k==2){a=vec3f(.146,.174,.15)*(.4+r.x*.45+hash(f.x,1u).y*.75);}
 if(k==4){a=vec3f(.31,.353,.299)*(.5+r.z*.77+.23*hash(f.x/2u,f.y/2u).x);}
 if(k==6){a=vec3f(.61,.54,.59)*(.48+r.x*.39+v*.19);}
 if(k==9){a=vec3f(.072,.056,.06);}
 if(k==8){a=vec3f(.94,.26,.009)*(.75+r.y*.39);}
 if(k==4){a=mix(a,vec3f(.31,.353,.299),.9*smoothstep(.35,1.4,span));}return Lit(a,c.at,c.normal,.97,0.,select(vec3f(0.),a*.48,k==8));}`
