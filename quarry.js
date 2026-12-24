import {cells} from './craftPixels'
export const buffers={meadowCells:new Uint32Array(cells.slice(2,6).flat())}
import {ground,mat,zone} from './overworld'
import {colors,structures} from './blocks'
export const schema='u16',local=true,bounds=180,attributes={rock:'float32x4'}
const rgb=colors.map(s=>s.match(/../g).map(a=>(parseInt(a,16)/255)**2.2))
let groups=null
export function mesh(m,l,t){let n=t.quarry%256,X=n%16*36-288,Z=Math.floor(n/16)*36-288
if(!groups?.islandV7){groups={islandV7:true};structures((x,y,z,w,h,d,k,leaf,mask)=>{let i=(leaf?256:0)+Math.floor((x+288)/36)+16*Math.floor((z+288)/36);(groups[i]??=[]).push([x-w/2,y,z-d/2,w,h,d,k,false,mask])})}
function box(x,y,z,w,h,d,k,top=false,mask=63){let col=rgb[k],p=(i)=>m.vertex(x-X+(i&1)*w,y+(i>>1&1)*h,z-Z+(i>>2)*d,...col,k===21&&h>.2&&h<2&&d<=1.51?33:k),q=(a,b,c,e)=>{p(a);p(b);p(c);p(a);p(c);p(e)};if(mask&1)q(2,6,7,3);if(top)return;if(mask&2)q(0,1,5,4);if(mask&4)q(0,2,3,1);if(mask&8)q(4,5,7,6);if(mask&16)q(0,4,6,2);if(mask&32)q(1,3,7,5)}
if(t.quarry<256)for(let x=X;x<X+36;x++)for(let z=Z;z<Z+36;z++){let y=ground(x,z),k=mat(x,z,y),low=Math.min(y,ground(x-1,z),ground(x+1,z),ground(x,z-1),ground(x,z+1));if(y===24&&k===18)low=24-Math.floor(4+(.5+.5*Math.cos(Math.hypot(x-210,z-167)*.085))*16);if(k===0&&y-low>1){box(x,low,z,1,y-low-1,1,32);box(x,y-1,z,1,1,1,k)}else box(x,low,z,1,y-low,1,k,low===y)}else for(let a of groups[t.quarry-256]||[])box(...a)}
export const shader=`var<storage,read> meadowCells:array<u32>;
struct VertexOutput{at:vec3f,rock:vec4f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{return VertexOutput(toWorld(v.at,k),v.rock);}
fn fragment(c:VertexOutput)->Lit{let p=c.at;let k=round(c.rock.a);let uv=select(select(p.xy,p.zy,abs(c.normal.x)>.6),p.xz,abs(c.normal.y)>.6);let footprint=fwidth(uv)*16.;let f=floor(uv*16.);let r=hash(u32(i32(f.x)),u32(i32(f.y))).x;var a=c.rock.rgb*(.74+r*.46);if(k==0.&&c.normal.y<.5&&fract(p.y)<.78){a=vec3f(.31,.14,.056)*(.72+.52*r);}if(k==1.||k==2.||k==9.){a*=select(.52,1.,fract(uv.y*4.)>.07)*(.84+.26*fract(sin(f.y)*341.));}if(k==7.){a*=.66+.56*fract(floor(p.y)*.382);}a*=select(.84,1.,min(fract(uv.x),fract(uv.y))>.024);if(k==12.){let molten=floor(uv*16.+vec2f(0.,floor(camera.time*7.)));a*=.5+hash(u32(i32(molten.x)),u32(i32(molten.y))).x;}
if(k==3.||k==25.){let mortar=fract(uv*vec2f(2.,3.)+vec2f(floor(uv.y*3.)*.5,0.));a*=select(.52,1.,min(mortar.x,mortar.y)>.085);}
if(k==26.||k==28.||k==31.){let row=floor(f.y/4.);let board=fract((f.x+floor(row*.5)*9.)/26.);a*=(.81+.36*hash(u32(i32(row)),35u).x)*select(1.,.6,board<.038||fract(f.y*.25)==0.);}
if(k==27.){a*=.56+.74*hash(u32(i32(f.x)),u32(i32(floor(f.y/17.)))).x;}
if(k==29.||k==30.){let q=floor((f+vec2f(floor(f.y/5.)*3.,floor(f.x/4.)))/vec2f(6.,5.));let n=hash(u32(i32(q.x)),u32(i32(q.y))).x;let m=fract((f+vec2f(floor(f.y/5.)*3.,floor(f.x/4.)))/vec2f(6.,5.));a*=(.52+n*.83)*select(1.,.52,min(m.x,m.y)<.1);if(k==30.&&n+r>1.21){a*=vec3f(.51,.84,.29);}}
if(k==0.||k==32.){
 let face=select(select(2u,1u,c.normal.y>.6),0u,k==32.||c.normal.y<-.6);
 let texel=vec2u(floor(fract(-uv)*16.));let px=meadowCells[face*256u+texel.y*16u+texel.x];
 let srgb=vec3f(f32((px>>16u)&255u),f32((px>>8u)&255u),f32(px&255u))/255.;
 a=pow((srgb+.055)/1.055,vec3f(2.4));}
if(k>=34.&&k<=37.){
 // Sixteen hand-scaled texels per block; broken vertical bark, silvery leaf clusters and lichen.
 let g=vec2i(f);let tile=vec2i(floor(f*.5));let cl=hash(u32(tile.x),u32(tile.y));
 let seed=hash(u32(g.x),u32(g.y));let light=select(.88,1.,abs(c.normal.y)>.6);
 if(k==34.){
  let strip=hash(u32(g.x),u32(i32(floor((f.y+floor(cl.z*4.))/8.)))).x;
  let cut=hash(u32(i32(floor(f.x*.5))),u32(i32(floor(f.y*.21)))).y;
  a=c.rock.rgb*(.42+.91*strip+.65*cut+.34*r)*select(.64,1.,fract(uv.x)>.06);
  if(abs(c.normal.y)>.6){let rings=abs(fract(uv)-.5);let ring=max(rings.x,rings.y);a=select(vec3f(.49,.43,.392)*(.67+.45*r)*select(1.,.62,fract(ring*7.+.08*r)<.32),c.rock.rgb,ring>.42);}
 }else if(k==35.){
  let cluster=cl.x*.57+seed.y*.43;
  a=c.rock.rgb*(.23+.95*cluster+.27*r)*select(.43,1.11,cluster>.339)*light;
  if(seed.z>.95){a*=.26;}
 }else{
  let tuft=seed.z*.52+cl.x*.32+hash(u32(i32(floor(f.x*.18))),u32(i32(floor(f.y*.2)))).x*.16;
  a=c.rock.rgb*(.34+tuft*1.19+.22*r)*select(1.,.58,seed.x>.94);
  if(abs(c.normal.y)<.5&&fract(p.y)<.71+.19*cl.y){a=vec3f(.168,.132,.117)*(.55+tuft*.94);}
 }
}
// Reduce sub-pixel noise at grazing angles, never filter a nearby face flat.
if(k>=34.&&k<=37.){
 let coarse=vec2i(floor(f*.25));let cluster=hash(u32(coarse.x),u32(coarse.y)).y;
 let span=max(footprint.x,footprint.y);
 let avg=c.rock.rgb*select(.93,1.24,k==34.)*(.87+.26*cluster);
 a=mix(a,avg,smoothstep(.34,1.55,span)*.86);
}
if(k==10.&&r>.96){a=vec3f(.02,.69,.77);}
let range=distance(camera.at,p);let fog=smoothstep(5.,82.,range);
// Mist belongs to the surface's biome, not the observer's.
let pale=smoothstep(125.,145.,p.x)*smoothstep(-96.,-74.,p.z)*(1.-smoothstep(2.,23.,p.z));
let heat=smoothstep(119.,145.,p.x)*smoothstep(23.,44.,p.z)*(1.-smoothstep(93.,116.,p.z))*(1.-smoothstep(14.,36.,p.y));
let deep=1.-smoothstep(21.,34.,distance(p.xz,vec2f(-87.,18.)));
a=mix(a,vec3f(.39,.42,.43),pale*fog*.79);
a=mix(a,vec3f(.57,.087,.024),heat*fog*.43);
a=mix(a,mix(a*.39,vec3f(.01,.12,.15),fog*.79),deep);

let pulse=.93+.07*sin(camera.time*8.+floor(p.z));
let gem=select(0.,1.19,k==15.||k==22.||k==10.&&r>.96);
let flame=select(0.,3.53*pulse,k==12.);
let portal=select(0.,3.7+.7*cos(camera.time*3.+p.y),k==20.);
let lantern=select(0.,2.95*pulse,k==33.);
return Lit(a,p,c.normal,.91,0.,a*(gem+flame+portal+lantern));}`
