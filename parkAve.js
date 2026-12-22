import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',bounds=250
export const surfaces={viaductTar:'cdn/texture-faded-old-cracked-asphalt-with-gravel.png.pbr.json'}
export const shader=material(surfaces).replace('return Painted_(color,',`if(c.material.x<.71&&abs(normal.y)>.8){
let p=c.at.xz+vec2f(3000.,0.);let q=max(vec2f(abs(p.x)-27.,p.y-102.5),vec2f(0.));let south=p.y>120.78&&abs(p.x)<9.;let d=select(abs(length(q)-13.),abs(p.x),south);let w=select(3.8+5.2*(1.-smoothstep(50.,76.,p.y)),6.55,south);var flatRoad=c;flatRoad.normal=vec3f(0.,1.,0.);let tar=surface(viaductTar,flatRoad,4.);let k=clamp((p.y-48.5)/54.,0.,1.);let roadN=normalize(vec3f(0.,1.,-.787*k*(1.-k))+.38*(tar.normal-vec3f(0.,1.,0.)));let coat=metroStreet(c.at,p,vec2f(d,select(p.y-40.,abs(p.y-115.5),south)),tar.color,roadN,w);return Painted_(coat.color,c.at,coat.normal,.84,0.,coat.emissive,1.,false);}
let v=grained(c.at.xz*.013+c.at.y*.002);color*=.68+.43*v.x+.22*grained(c.at.xz*.16).y;return Painted_(color,`)
export function mesh(m){build(m,g=>{
const iron=[.39,.049,176],lip=[.53,.058,168],black=[.27,.027,194],stone=[.69,.031,83],road=[.366,.009,242],gold=[.82,.137,81],white=[.9,.015,85]
function link(c,a,b){g.color(...c);for(let i=0;i<4;i++){let j=(i+1)%4;g.quad(a[i],a[j],b[j],b[i])}g.quad(...a);g.quad(...b)}
function box(c,x,y,z,w,h,d){let r=t=>[[x-w/2,t,z-d/2],[x+w/2,t,z-d/2],[x+w/2,t,z+d/2],[x-w/2,t,z+d/2]];link(c,r(y),r(y+h))}
// 3 spans of the Pershing Square crossing
for(let x of [-27,-9,9,27]){
for(let y of [31.5,39.5]){box(stone,x,0,y,2.24,1.08,2);for(let i=0;i<8;i++)box(stone,x,1.08+.49*i,y,1.68-.04*i,.474,1.66-.04*i);box(iron,x,4.99,y,1.86,1.25,1.9);for(let h of [1.08,4.83,5.12,5.85])box(lip,x,h,y,2.08,.17,2.1)}box(iron,x,5.81,35.5,1.84,.61,10.48)}
for(let x of [-18,0,18])for(let z of [30.49,35.5,40.51]){
function rib(a,b,t,r,w,c){function q(i){let u=i/24-1,y=5.94-2.79*(1-Math.sqrt(1-u*u))+t,X=x+9*u;return [[X,y,z-w],[X,y,z+w],[X,y+r,z+w],[X,y+r,z-w]]}link(c,q(a),q(b))}
for(let i=0;i<48;i++){rib(i,i+1,0,.54,.13,iron);rib(i,i+1,-.075,.085,.25,lip);if(i%3===0){let u=i/24-1,y=5.94-2.79*(1-Math.sqrt(1-u*u));box(iron,x+9*u,y,z,.13,6.45-y,.32)}}}
function lamp(x,y,z){for(let [h,w,d] of [[0,.57,1.25],[1.24,.39,.23],[1.46,.155,2.78],[4.21,.37,.2],[4.4,.52,.1],[5.2,.66,.12],[5.31,.35,.18],[5.49,.09,.27]])box(iron,x,y+h,z,w,d,w);g.emissive(.94,.08,85,.6);box(white,x,y+4.5,z,.402,.7,.402);g.emissive(0,0,0,0);for(let a of [-.22,.22])for(let b of [-.22,.22])box(black,x+a,y+4.5,z+b,.04,.72,.04)}
for(let s of [-1,1]){
let L=27+13*Math.PI/2,end=L+54
function pos(t,u,h){let a=Math.min(Math.PI/2,Math.max(0,t-27)/13),k=Math.max(0,(t-L)/54),y=7.21-7.08*k*k*(3-2*k);let a1=Math.min(1,Math.max(0,(k*54-26.5)/26));u+=Math.min(1,Math.abs(u)/3.8)*Math.sign(u)*5.2*a1*a1*(3-2*a1);return [s*(Math.min(t,27)+(13+u)*Math.sin(a)),y+h,22.5+(13+u)*Math.cos(a)-Math.max(0,t-L)]}
for(let i=0;i<102;i++){let t=i*end/102,T=(i+1)*end/102
function strip(c,u,h,w,d){function ring(j){return [pos(j,u-w/2,h),pos(j,u+w/2,h),pos(j,u+w/2,h+d),pos(j,u-w/2,h+d)]}link(c,ring(t),ring(T))}
g.roughness(.67);strip(road,0,-.85,10.6,.85);g.roughness(1);for(let e of [-1,1]){g.roughness(.67);strip(stone,e*4.55,0,1.49,.18);g.roughness(1);if(t>end-6||e>0&&t<8.2)continue;strip(iron,e*5.28,-1,.18,1.21);strip(lip,e*5.29,-.96,.34,.13);strip(lip,e*5.29,-.21,.36,.11);for(let h of [.28,1.11,1.24])strip(iron,e*5,h,.15,.085);for(let j=0;j<4;j++){let [x,y,z]=pos(t+j*(T-t)/4,e*5,.15);let w=j===0?.106:.045;box(iron,x,y,z,w,1.06,w)}if(i%15===9)lamp(...pos(t,e*4.88,0));if(t>L+13){let [x,y,z]=pos(t,e*5,-.82);if(y>0)box(stone,x,0,z,.51,y,1.04)}}}
for(let [a,b] of [[36,31],[40,19],[40,11]]){box(stone,s*a,0,b,2,5.9,2);for(let h of [.22,5.12,5.74])box(iron,s*a,h,b,2.52,.46,2.52)}
}
// Pershing Square, steel approach to the T junction
function level(z){let k=Math.max(0,Math.min(1,(z-58)/56));return 7.21-7.03*k*k*(3-2*k)}
function run(c,x,z,Z,w,y,h){function q(t){let Y=level(t)+y;return [[x-w/2,Y,t],[x+w/2,Y,t],[x+w/2,Y+h,t],[x-w/2,Y+h,t]]}link(c,q(z),q(Z))}
let start=40.8
for(let j=0;j<74;j++){let z=start+j*(114-start)/74,Z=start+(j+1)*(114-start)/74;g.roughness(.67);run(road,0,z,Z,16.4,-.79,.79);g.roughness(1);if(j%2===0){run(stone,0,z,z+.28,16.32,-1.11,.34);if(j%6===0){g.emissive(.98,.086,83,1.8);run(white,0,z,z+.15,14,-1.13,.04);g.emissive(0,0,0,0)}}
for(let s of [-1,1]){run(stone,s*7.36,z,Z,1.67,0,.17);if(j>=71)continue;run(stone,s*8.16,z,Z,.18,-1.34,1.58);for(let y of [-1.39,-.27,.22,1.16])run(lip,s*8.16,z,Z,.29,y,.11);run(iron,s*8.26,z,z+.057,.08,-1.28,2.49);for(let i=0;i<6;i++){let t=z+i*.162;run(lip,s*8.18,t,t+.036,.06,.26,.93)}if(j%14===2)lamp(s*7.93,level(z),z);if(j>27&&level(z)>1)box(stone,s*8,0,z,.46,level(z)-.25,1.1)}}
for(let s of [-1,1]){for(let z of [51,67]){box(stone,s*7.74,0,z,1.02,5.87,1.16);for(let y of [.28,4.86,5.49])box(lip,s*7.74,y,z,1.39,.41,1.55)}
for(let j=0;j<36;j++){let z=41+j*.69;function rib(t){let y=4.34+1.29*Math.sqrt(Math.max(0,1-((t-53.4)/12.5)**2)),x=s*8.19;return [[x-.19,y,t],[x+.19,y,t],[x+.19,6.12,t],[x-.19,6.12,t]]}link(stone,rib(z),rib(z+.69))}}
},surfaces)}
