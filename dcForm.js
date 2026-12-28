import {wayneTower} from './wayneTower'
import {iceClub} from './iceClub'
import {opera} from './opera'
import {belfry} from './belfry'
import {bank} from './gothamBank'
import {backroad} from './bridle'
import {vault} from './vaultDC'
import {drive} from './laneStone'
import {household} from './household'
import {rooms} from './greatRoom'
import {hall,winter} from './highHall'
import {vessel} from './harborFleet'
import {pool} from './motorPool'
import {lettering} from './dcLetters'
import {harbor} from './dcQuay'
import {city} from './masonry'
import {avenue} from './avenueDC'
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
import {sites} from './dcAtlas'
export const schema='u16',local=true,surfaces={tarDC:"cdn/texture-faded-old-cracked-asphalt-with-gravel.png.pbr.json",ironDC:'cdn/texture-iron.png.pbr.json',brickDC:'cdn/texture-brick.png.pbr.json',rockDC:'cdn/texture-stone.png.pbr.json',oakDC:'cdn/texture-oak.png.pbr.json'},shader=material(surfaces,{},0,{recolor:Object.keys(surfaces),vertex:`
 if(bentDC_wear(k)>0.){
  let p=v.at;let axial=p.z/max(.01,bentDC_length(k));let top=p.y/max(.01,bentDC_height(k));
  let crush=select(bentDC_left(k),bentDC_right(k),p.x>0.)*(1.-smoothstep(.44,.91,abs(axial)));
  let buckle=select(bentDC_tail(k),bentDC_nose(k),p.z>0.)*smoothstep(.36,.95,abs(axial));
  let dent=clamp(bentDC_roof(k),0.,1.)*smoothstep(.41,.98,top);
  c.at+=rotate(vec3f(-p.x*crush*.41,-p.y*dent*.52+.17*buckle,-p.z*buckle*.32)*(.83+.17*sin(dot(p,vec3f(8.,12.,9.)))),k);
 }`,fragment:`if(dcForm(c.thing)==11.){
 let q=c.at-vec3f(60.,6.,180.);
 if(q.z<17.6 && q.z> -21.5 && q.y<18.98 && q.y>=1.99 && abs(q.x)<40.){
 let heat=max(0.,sin(camera.time*.49+c.at.x*.022));let dye=vec3f(1.,.006+.19*heat,.028-.022*heat);
 s.color*=vec3f(.34,.075,.065);s.emissive=s.emissive.r*dye+s.color*dye*(.5+1.5*heat);
 }
 let spots=pow(.5+.5*cos((q.x+3.)*1.04),2.);
 let pool=exp(-.22*abs(q.y-3.))*(.48+spots)*smoothstep(16.,26.,q.z);
 s.emissive+=s.color*vec3f(.43,1.95,3.8)*pool;
 }if(dcForm(c.thing)==6.){
 let q=c.at-vec3f(-60.,6.,60.);
 let col=abs(fract(q.x/4.+.5)-.5);
 let facade=(.28+.72*col*2.)*(.35+.65*pow(max(0.,1.-abs(q.y-7.)/13.),2.));
 let drum=.4+.6*pow(max(0.,1.-abs(q.y-26.)/14.),2.);
 let wash=mix(facade,drum,smoothstep(18.,24.,q.y))*(.45+.55*max(0.,s.normal.z))*(1.-smoothstep(28.,35.,q.z));
 let pool=exp(-abs(q.y-19.3)*1.35)*smoothstep(17.,21.,q.z)+.6*exp(-abs(q.y-25.)*.41);
 let grade=(1.-smoothstep(27.,35.,q.z))*(.54+.46*smoothstep(0.,7.,q.y));
 s.color*=mix(vec3f(1.),vec3f(.49,.264,.067),grade);
 s.emissive+=s.color*vec3f(1.,.77,.22)*(wash*3.4+pool*2.2);
 }if(bentDC_wear(c.thing)>0.){let w=bentDC_wear(c.thing);s.color*=1.-w*(.7+.14*sin(dot(c.at,vec3f(7.,12.,11.))));s.emissive*=1.-w;}`})
export function mesh(m,l,t){
// A triangle belongs to just one wing. Keep full triangle extent, not the
// nominal cell, for the renderer's bounds, shadows and collision queries.
let id=t.dcForm,cell=(id-300)%4,i=id>=300&&id<316?[0,195,198,199][(id-300)>>2]:id
if(i!==id){
 const out=m,x=cell&1?12:-12,z=cell&2?8:-8
 let n=0,keep=false
 m={lod:out.lod,surfaces:surfaces,textures:out.textures,bare:out.bare,vertex(X,Y,Z,...data){
 if(n++%3===0)keep=((X>=0?1:0)+(Z>=0?2:0))===cell
 if(keep)out.vertex(X-x,Y,Z-z,...data)
 }}
}
build(m,g=>{
let o=sites[i],k=o?.k,A='#dfac50',B='#182536',W='#ebe3cc',G='#64ecff',D='#344552',M='ironDC',S='rockDC',F=i>99||l>3,dark=o?.z>200&&o.x>1450&&o.x<3000,wall=dark?'#52434a':W,glass=dark?'#223147':'#276187',C=(c,s=null,e=0)=>{g.surface(s,4).color(c).metalness(s===M?.66:.1).roughness(s?.57:.22).emissive(c,e)},box=(x,y,z,w,h,d,b=0)=>g.box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2],b),p=(x,y,z,r,h,b=r,n=12)=>g.cylinder([x,y,z],[x,y+h,z],r,b,n),ring=(x,y,z,r,b)=>g.torus([x,y,z],[0,1,0],r,b,32),rad=(n,f)=>{for(let j=0;j<n;j++){g.save();g.rotate(0,j*6.283185/n,0);f(j);g.restore()}}
if(!k&&i<103||i===104||i>114&&i<120&&i!==116&&i!==117)return
if(i===107){C('#633622','oakDC');p(0,0,0,.5,8,.3,7);for(let j=0;j<4;j++){C(['#295343','#406532','#578643','#75a049'][j]);p(0,4+j*2,0,4-j*.67,6,0,8)}return}
let R='#ff3056',L='#ffbe69',T='#786861',rod=(a,b,r=.15)=>g.cylinder(a,b,r,r,7),lamp=()=>C(L,null,1.8),stone=()=>C(T,S),iron=()=>C(B,M),side=f=>{for(let s of [-1,1])f(s)},dial=(y,z,r)=>{lamp();g.sphere([0,y,z],[r,r,.18],28);iron();g.torus([0,y,z+.1],[0,0,1],r,.15*r,32);for(let j=0;j<12;j++){let a=j*.5236;rod([r*.68*Math.sin(a),y+r*.68*Math.cos(a),z+.23],[r*.91*Math.sin(a),y+r*.91*Math.cos(a),z+.23],r*.035)}rod([0,y,z+.26],[r*.51,y+r*.43,z+.26],r*.05);rod([0,y,z+.26],[-r*.42,y+r*.25,z+.26],r*.07)},spire=(x,z,y,r,h)=>{stone();p(x,0,z,r,y,r,8);iron();p(x,y,z,r*1.14,h,.1,8);lamp();p(x,y+h,z,.22,1)},face=(w,d,h,c=T)=>{C(c,k==='brick'?'brickDC':S);box(0,0,0,w,h,d,.24);iron();box(0,h,0,w+2,1,d+2);rad(4,j=>{let a=(j%2?d:w)/2,b=(j%2?w:d)/2;for(let x=4-a;x<a&&!["wayne","glass","med","cop","neon","church","bank","opera","college","castle","brick","jail"].includes(k);x+=5){stone();box(x-2,0,b,.62,h+2,.9);for(let y=3;y<h-2;y+=l>3?10:5){if((x+y+j)%7<2)C(L,null,.64);else C('#1b3044',M);box(x,y,b,2.4,2.8,.32)}}})}
let kit={C,box,p,rod,side,rad,iron,stone,lamp,M,S,A,B,G,L,W}
if(k==='wayne')return wayneTower(g,l,kit)
if(k==='club')return iceClub(g,l,kit)
if(k==='opera')return opera(g,l,kit)
if(k==='bank')return bank(g,l,kit)
if(k==='manor')return hall(g,l,kit)
if(i===117)return backroad(g,kit)
if(i===189)return drive(g,kit)
if(i===198||i===199)return household(g,i,kit)
if(i>=195&&i<=197)return rooms(g,i,l,kit)
if(i>=190&&i<=194)return winter(g,i,l,kit)
if(i===176||i===254)return vessel(g,i,l,kit)
if(i>=240||i>=150&&i<=154||i>=161&&i<=165)return pool(g,i,l,kit)
if(i>=200){let site=sites[i-200],k=site.k;let name=k==='neon'?(site.x<0?'MONARCH':'AMUSEMENT MILE'):k==='club'?'ICEBERG':site.name.toUpperCase().split('/BAT')[0];let marquee=k==='neon'||k==='club',bridge=k==='bridge';lettering(g,name,marquee?21:bridge?10:14,k==='club'?G:k==='neon'?L:'#ffdc9b',marquee?0:bridge?6.5:3.5);return}
if(i>=180)return harbor(g,i,kit)
if(i>=150||[103,105,106].includes(i))return avenue(g,i,kit)
if(k!=='clock'&&city(g,i,l,k,kit))return
if(i===108){C(R,M);p(0,0,0,.22,1);g.sphere([0,1,0],.22,9);rod([-.4,.7,0],[.4,.7,0]);return}
if(i===109){C('#522e1e','oakDC');box(0,0,0,1,3,.72,.08);dial(2.35,.4,.39);C(A,M);p(0,.32,.39,.07,1.45);return}
if(i===110){C('#bdeaff',null,.8);p(0,0,0,1,205,19);iron();for(let j=-8;j<=8;j++)box(j*1.8,205,j*j*.13,2,.6,10-2*Math.sin(j*1.6));return}
if(i===111){C(R,null,2);p(0,0,0,.08,2);g.sphere([0,2,0],[1,.42,1],14);return}
if(i===112||i===116)return vault(g,i,kit)
if(i===114){side(s=>{let x=s*.87;C('#e6ad52',M,.25);p(x,0,0,.083,78.5,.083,16);for(let y of [0,74.4]){iron();p(x,y,0,.8,.08);C('#151921');p(x,y+.08,0,.67,.03);C('#ffd268',null,1);ring(x,y+.113,0,.68,.029);p(x,y+.1,0,.15,.12)}for(let j=1;j<12;j++){C(G,null,.7);p(x,j*6,0,.09,.055)}});return}
if(i===113){C(R,null,1.6);g.torus([0,0,0],[0,0,1],27,.55,42);for(let j=0;j<16;j++){let x=27*Math.sin(j*.3927),y=27*Math.cos(j*.3927);C(A,M);rod([0,0,0],[x,y,0]);C(j%2?G:R,null,.7);box(x,y,0,3,2,3)}return}
if(k==='bridge')return
if(k==='lake'){stone();box(0,.1,0,7,.4,92);side(s=>box(s*3,0,0,.4,1.6,92));return}
if(['clock','manor','club','asylum'].includes(k)){
stone();box(0,12,0,40,2,32);box(0,0,-15,40,12,2);side(s=>{box(s*19,0,0,2,12,32);box(s*12,0,15,16,12,2);if(k!=='clock')spire(s*18,-14,k==='manor'?36:21,5,15)});C(k==='club'?G:L,null,1);for(let j=0;j<6;j++)g.torus([0,11-j*.32,0],[0,1,0],6-j*.7,.1,24)
if(k==='clock'){
C('#34323c',S);box(0,0,28,94,.085,39);for(let j=-9;j<=9;j++){C('#817464',M);box(j*5,.086,28,.06,.009,38);if(j>0)box(0,.086,8+j*4,94,.009,.05)}
side(a=>{for(let j=0;j<4;j++){let x=a*(5+j*4);stone();p(x,0,16,.69,12.85);C('#505250',M);for(let y of [.1,1,9,11])p(x,y,16,.88,.38);if(j<3){C('#131827');box(x+a*2,1,16.19,2.8,8,.21);C('#dba269',null,.29);for(let i=-1;i<=1;i++)box(x+a*2+i*.7,2,16.2,.32,6,.28)}}
for(let z of [20,32,44]){iron();p(10*a,0,z,.16,5);p(10*a,0,z,.37,.84);lamp();g.sphere([10*a,5,z],[.46,.83,.46],10);iron();p(10*a,5.68,z,.61,.66,0)}
for(let z of [24,36]){C('#65331d','oakDC');box(14*a,.52,z,1,.16,6);box(14.5*a,.52,z,.14,1,6);iron();for(let j of [-2,2])box(14*a,0,z+j,.7,.5,.15)}})
belfry(g,l,kit);C(A,M);for(let x of [-7,0,7]){g.torus([x,5,-8],[0,0,1],3.5,.45,24);for(let a=0;a<6;a++)rod([x,5,-8],[x+3.5*Math.cos(a*1.047),5+3.5*Math.sin(a*1.047),-8],.24)}}
if(k==='manor'){g.translate(0,14,0);face(39,30,13);iron();p(0,14,0,23,13,0,4);g.translate(0,-14,0);box(-2,.7,3,3,.55,2,.16);for(let x of [-3,-1])p(x,0,3,.11,1);for(let a=0;a<24;a++){C(a%3?W:B);box(-3.2+a*.1,1.25,3.85,.09,.055,.45)}}
if(k==='club'){C(G,null,1.6);for(let j=0;j<4;j++)box(0,13+j*2,0,42-4*j,1,34-4*j);for(let a=-5;a<=5;a++)for(let b=-4;b<=4;b++){C((a+b)%2?G:R,null,.44);box(a*1.4,.06,b*1.4,1.34,.04,1.34)}iron();box(0,0,0,4,1,1)}
if(k==='asylum'){g.translate(0,14,0);face(40,30,21);spire(0,-4,31,7,20)}return}
if(k==='wheel'){iron();side(s=>rod([s*17,0,0],[0,32,0],.8));for(let j=-20;j<=20;j++){let y=12+8*Math.cos(j*.34);iron();p(j*2,0,-19,.28,y);C(G,null,.65);box(j*2,y,-19,2.2,.6,3)}return}
if(k==='grave'||k==='yard'){for(let a=-3;a<=3;a++)for(let b=-4;b<=4;b++){if(k==='grave'){g.save();g.translate(a*8,0,b*6);g.rotate(0,.36*Math.cos(a+b),.21*Math.sin(a*b));stone();box(0,0,0,1,2,.42,.1);box(0,1,0,2,.32,.42);g.restore()}else{C((a+b)%2?'#91382a':D,M);box(a*8,0,b*6,7,3+(a+b)%3,3)}}return}
if(k==='ace'||k==='power'){for(let a of [-24,0,24]){C(D,M);p(a,0,0,10,17);C('#9d5037','brickDC');p(a,0,-20,5,55,3);lamp();ring(a,53,-20,3,.3);iron();for(let j=1;j<5;j++)ring(a,j*4,0,10,.28)}rod([-30,13,10],[30,13,10],1);return}
if(k==='garden'){C('#31736b',M,.16);g.sphere([0,0,0],[29,24,29],32);iron();rad(18,()=>g.tube(Array.from({length:13},(_,j)=>[0,24.2*Math.sin(j*.131),29.2*Math.cos(j*.131)]),.26,6));return}
if(!k)return
let h=({wayne:162,glass:121,med:59,cop:47,church:43,neon:22})[k]||30;face(44,36,h,k==='glass'?D:T)
if(['college','castle','church','jail'].includes(k)){side(s=>side(a=>spire(22*s,18*a,h+10,6,k==='jail'?2:31)));if(k==='church')dial(25,18.3,7)}
if(k==='wayne'||k==='glass'){for(let j=0;j<5;j++){iron();box(0,h+j*6,0,40-j*7,6,34-j*6);lamp();box(0,h+j*6+5,0,41-j*7,.5,35-j*6)}p(0,h+30,0,1,30,0)}
if(k==='bank'||k==='opera'){C(W,S);for(let j=-4;j<=4;j++)p(j*5,0,22,1,20);box(0,20,22,47,3,8);if(k==='opera'){C(A,M);g.sphere([0,31,0],[18,11,18],18)}}
if(k==='cop'){C(W);ring(0,h+1.1,0,12,.36);side(s=>box(4*s,h+1,0,1,.2,13));box(0,h+1,0,8,.2,1)}
if(k==='neon'||k==='med'){C(R,null,2);for(let j=0;j<4;j++)box(0,6+j,21,22,.35,7);if(k==='med'){box(0,40,19,4,14,1);box(0,45,19,14,4,1)}}
},surfaces)}
