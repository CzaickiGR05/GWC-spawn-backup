// Sea Dolphin II. Datum is the hangar sole, 5 m above sea level.
// The knife edges of the forward tunnel run right through to the two transoms.
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',local=true
export const surfaces={graphite:'cdn/texture-steel.png.pbr.json'}
export const shader=material(surfaces,{},0,{recolor:['graphite'],fragment:`
 if(c.material.y>.85){
   let ray=reflect(normalize(c.at-camera.at),s.normal);
   let tintBlue=mix(vec3f(.009,.013,.018),vec3f(.119,.167,.212),smoothstep(-.2,.65,ray.y));
   s.emissive+=tintBlue*(.42+.63*pow(1.-abs(dot(s.normal,normalize(c.at-camera.at))),2.));
 }
`})+`
fn keep(c:VertexOutput)->bool{
 // Tinted exterior; look out through the inner faces from the helm.
 let p=mainCamera.at-vec3f(at_x(c.thing),at_y(c.thing),at_z(c.thing));
 return c.material.y<.85 || p.y<8. || p.y>12.8 || abs(p.x)>10.8 || p.z< -8. || p.z>14.;
}`
const steel='#394653',black='#111921',carbon='#222c36',edge='#515f69',glass='#102733',chalk='#a4b1b4',red='#c43626',brass='#dfa13d',cold='+#94e5ff',warm='+#ff7348',side=[-1,1]
const mix=(p,q,u)=>p.map((v,i)=>v+(q[i]-v)*u)
export function mesh(m,l){build(m,g=>{
 const near=l<3
 function set(c){let lit=c[0]==='+';if(lit)c=c.slice(1);return g.surface(null).emissive(c,lit?2.8:0).roughness(c===glass?.12:.53).metalness(c===glass?.94:.38).color(c)}
 function b(c,x,y,z,w,h,d,r=0){set(c).box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2],near?r:0)}
 function pipe(c,p,q,r=.048,r2=r,n=7){set(c).cylinder(p,q,r,r2,n)}
 function plate(c,a,b,d,e){set(c).flat().quad(a,b,d,e)}
 function skin(c,a,b,d,e){set(c).flat().surface('graphite',7).metalness(.31).roughness(.53).quad(a,b,d,e).surface(null)}
 function panel(a,b,c,d,n,offset){for(let j=0;j<n;j++){
  let u=j/n,v=(j+1)/n,A=mix(a,b,u),B=mix(a,b,v),C=mix(d,c,v),D=mix(d,c,u)
  skin([steel,'#35414c','#3c4854','#37434f','#333f4b'][(j*7+offset)%5],A,B,C,D)
  if(j&&near){pipe(carbon,A,D,.019);for(let k of [.08,.92]){let pt=mix(A,D,k);set(edge).sphere(pt,.042,6)}}
 }}
 function rail(x,z,Z,y,Y=y){let p=t=>[x,y+(Y-y)*t,z+(Z-z)*t],n=Math.ceil(Math.abs(Z-z)/2.65)
  for(let i=0;i<=n;i++){let [u,v,w]=p(i/n);pipe(edge,[u,v,w],[u,v+1.08,w],.05)}
  for(let h of [.45,1.08])pipe(h===1.08?chalk:edge,[x,y+h,z],[x,Y+h,Z],.048)
 }
 // Armour belts. The projected brow and the inner cheeks enclose open water,
 // not a filled wedge. Each long face is split at the same five stations.
 for(let s of side){
  let P=(x,y,z)=>[s*x,y,z]
  let tip=P(0,5.25,28),chine=P(15.4,1.67,20),crest=P(0,10.45,15.4),wing=P(9.2,10.45,11.6)
  let gun=P(20.3,.65,14.7),top=P(11.4,10.45,6)
  panel(tip,chine,wing,crest,6,0);panel(chine,gun,top,wing,3,1)
  plate(black,tip,chine,P(14.8,-.84,10),P(0,-.84,12));plate(black,P(0,-.84,12),P(14.8,-.84,10),P(14.8,-.84,0),P(0,-.84,0))
  plate(carbon,chine,gun,P(15.4,-.84,10),P(14.8,-.84,10))
  // Split wave piercing pontoons; the points extend out beyond the bow visor.
  const stations=[// nose, outside knuckle, below, inside knuckle, undercut
   [P(21,-4.14,31),P(21.12,-4.94,31.15),P(21,-7.3,30.3),P(20.8,-4.92,31),P(20.94,-7,30)],
   [P(19.4,-3.13,25),P(22,-4.41,25),P(21,-7.8,25),P(17.9,-3.7,25),P(18.6,-7.8,25)],
   [chine,P(22.48,-2.28,20),P(21.5,-8,20),P(15.4,-.73,20),P(15.9,-8,20)],
   [gun,P(23,-1.45,14.7),P(21.7,-8,14.7),P(14.72,-.82,14.7),P(15.2,-8,14.7)],
   [P(20.3,.65,-44),P(23,-1.45,-44),P(21.7,-8,-44),P(14.72,-.82,-44),P(15.2,-8,-44)],
   [P(17,-.2,-56),P(19,-1.86,-56),P(18.72,-8,-56),P(13,-.83,-56),P(13.3,-8,-56)],
   [P(14,-.2,-69),P(16,-2.2,-69),P(15.7,-8,-69),P(11.8,-.83,-69),P(12.2,-8,-69)]]
  for(let j=1;j<stations.length;j++){
   let [a,c,d,e,f]=stations[j-1],[A,C,D,E,F]=stations[j];panel(a,A,C,c,j===4?10:2,3);skin(carbon,c,C,D,d);plate(black,d,D,F,f);plate('#18222c',f,F,E,e);skin(carbon,e,E,A,a)
   pipe('#18232a',mix(c,d,.52),mix(C,D,.52),.076)
  }
  let [a,c,d,e,f]=stations[6];plate(carbon,c,d,f,e);set(steel).tri(a,c,e)
  // Long stealth facets and recessed cooling scoops.
  panel(gun,P(20.3,.65,-44),P(11.4,10.45,-39),top,14,1)
  panel(P(20.3,.65,-44),P(17,-.2,-56),P(10,7.4,-49),P(11.4,10.45,-39),4,1)
  plate(carbon,P(17,-.2,-56),P(13,0,-51),P(9,7.4,-49),P(10,7.4,-49))
  plate(steel,P(9,7.4,-49),P(10,7.4,-49),P(11.4,10.45,-39),P(8.9,10.45,-39))
  for(let [z,w,y,h] of [[-5,12,6.3,2.6],[-22,14,3.3,3.35],[-36,6,5.6,2.2]]){
   let p=(dy,dz,off)=>P(20.3-(y+dy-.65)*8.9/9.8+off,y+dy,z+dz+dy*.44)
   let u=w/2;plate(black,p(0,-u,.06),p(0,u,.06),p(h,u,.06),p(h,-u,.06));plate(steel,p(h,-u,.08),p(h,u,.08),p(h-.45,u,1.03),p(h-.45,-u,1.03));
   for(let a of side)plate(carbon,p(0,a*u,.06),p(h,a*u,.06),p(h-.45,a*u,1.03),p(.34,a*u,.47))
   if(near)for(let j=0;j<6;j++){let dy=.18+j*h*.144;pipe('#253038',p(dy,-u,.14),p(dy,u,.14),.082)}
  }
  // Raked bridge glass follows the angular cheek panels, each light individually framed.
  let front=P(0,12.82,12.63),corner=P(8.36,12.82,9.34),aft=P(9.84,12.82,5.2)
  function lights(a,b,c,d,n){for(let k=0;k<n;k++){
   let A=mix(a,b,k/n),B=mix(a,b,(k+1)/n),C=mix(d,c,(k+1)/n),D=mix(d,c,k/n)
   plate(glass,A,B,C,D);pipe(black,A,B,.16);pipe(black,D,C,.18);pipe(steel,A,D,.134);pipe(steel,B,C,.134)
  }}
  lights(crest,wing,corner,front,3);lights(wing,top,aft,corner,2);lights(top,P(11.4,10.45,-6),P(9.84,12.82,-6),aft,4)
  plate(steel,front,corner,aft,P(0,12.82,5.2));skin(steel,P(0,12.82,5.2),aft,P(9.84,12.82,-6),P(0,12.82,-6))
  plate(steel,P(9.84,12.82,-6),P(11.4,10.45,-6),P(11.4,10.45,-9.4),P(9.84,10.45,-9.4));skin(carbon,P(0,12.82,-6),P(9.84,12.82,-6),P(9.84,10.45,-9.4),P(0,10.45,-9.4))
  panel(P(0,10.45,-9.4),P(0,10.45,-39),P(11.4,10.45,-39),P(11.4,10.45,-9.4),8,0)
  skin(steel,P(0,10.45,-39),P(11.4,10.45,-39),P(10,7.4,-49),P(0,7.4,-49))
  // Deck ends, internal ribs, rails on raised working galleries.
  b(carbon,s*10.79,0,-48,3,7.43,1.15);
  plate(steel,P(9.8,7.4,-48.8),P(12.29,7.4,-48.8),P(17.86,0,-48.8),P(9.8,0,-48.8));b(edge,s*9.2,0,-48,.52,7.52,1.51);b(warm,s*8.91,.24,-48.72,.11,6.67,.16)
  for(let j=0;j<6;j++){let z=-42+j*9;pipe('#4e5963',P(14.82,.23,z),P(9.56,9.98,z),.27,.27,6);pipe(cold,P(13.18,3.5,z),P(11.51,6.61,z),.087);b(carbon,s*14.65,0,z,1,2.19,.81,.1)}
  b(carbon,s*6.76,0,11.94,13.5,6.44,.4)
  if(s>0)b(steel,0,0,12.47,19,8.63,.54)
  plate(carbon,P(15.4,1.67,20),P(15.4,-.73,20),P(14.72,-.82,14.7),P(14.8,-.84,10))
  plate(carbon,P(14.8,-.84,10),P(14.72,-.82,14.7),P(14.72,-.82,0),P(14.8,-.84,0))
  // Ledge inside the windscreen follows the prow, no square corners through the armour.
  plate(carbon,P(0,8.52,11.9),P(0,10.46,15.35),P(9.16,10.46,11.58),P(9,8.52,10.2))
  plate(carbon,P(9,8.5,10.2),P(9.16,10.46,11.58),P(11.37,10.45,6),P(9,8.56,5.84))
  plate(steel,P(9,8.56,5.84),P(11.37,10.45,6),P(11.37,10.45,-6),P(9,8.56,-6))
  for(let z of [-30,-18,-6]){
   b(steel,s*13,0,z,3.1,3.29,6.43,.17);b(black,s*11.41,.25,z,.14,2.73,6.1)
   for(let j=0;j<11;j++){b(edge,s*11.29,.44+j*.206,z,.14,.09,5.84);b(j%3?cold:warm,s*11.19,.44+j*.206,z-2.6,.08,.07,.18)}
  }
  for(let z of [-43,-31,-18,-5]){b(black,s*6.8,.016,z,.14,.021,9);for(let j=0;j<8;j++)b(brass,s*6.8,.042,z+j-3.5,.15,.012,.44)}
  // Short service landing towards the bridge; the long incline leads to this deck.
  // Stepped-down flight deck, monochrome markings and mooring fittings.
  for(let j=0;j<6;j++){let z=-53-2.9*j;b(black,s*12.3,.02,z,.5,.055,.64);b(cold,s*12.3,.071,z,.12,.03,.34)}
  b(chalk,s*1.59,.025,-59,.57,.016,5.93);b(steel,s*11,-.22,-69,1.23,.51,1.13,.14)
 }
 // Cable runs, inspection hatches and hazard-edged service bays.
 for(let s of side){
  for(let k=0;k<3;k++)pipe(k===2?'#824438':edge,[s*(3.7+k*.38),10.07,-38],[s*(3.7+k*.38),10.07,-10],.134)
  for(let z of [-38,-26,-14,-2]){b(carbon,s*10,.012,z,2.36,.014,4.7);for(let k=0;k<16;k++)b(edge,10*s,.028,z-2.15+k*.29,1.96,.012,.124)}
  for(let k=0;k<4;k++){let z=2-k*2;pipe(black,[s*13.46,0,z],[s*13.46,4.1,z],.73,.73,12);for(let y of [.46,3.6])pipe(brass,[s*13.46,y,z],[s*13.46,y+.16,z],.77,.77,12)}
 }
 // The hangar and platform roof over a navigable sea tunnel.
 b('#303b44',0,-.89,-20,30,.89,65.2);b('#303b44',0,-.86,-60,26,.86,20)
 set('#c1b08f').torus([0,.029,-59],[0,1,0],8.05,.059,56);b(chalk,0,.025,-59,3.24,.022,.65)
 // Observation platform: from the arrival point walk straight ahead up to its head,
 // turn right or left and double back through the raised wheelhouse.
 let angle=Math.atan(7/26)
 g.save().translate(0,3.5,-17).rotate(angle,0,0);b(edge,0,-.34,0,5,.34,Math.hypot(7,26));for(let k=-16;k<=16;k++)b(carbon,0,0,k*.806,4.8,.018,.088);g.restore()
 for(let s of side){rail(s*2.4,-4,-30,0,7);b(steel,s*6.52,6.74,-21.95,4.13,.26,15.9);rail(s*4.53,-28,-14,7);rail(s*8.47,-32,-14,7)
  g.save().translate(s*6.5,7.85,-10.5).rotate(-Math.atan(1.7/7),0,0);b(edge,0,-.26,0,4,.26,Math.hypot(1.7,7));g.restore()
  for(let a of [-2,2])rail(s*6.5+a,-14,-7,7,8.7)
  for(let j=0;j<4;j++){let z=-30+5*j;pipe(black,[s*8,0,z],[s*8,6.8,z],.18);b(cold,s*6.5,6.62,z,3.72,.09,.23)}
 }
 b(steel,0,6.66,-31.65,16.98,.34,3.3);b(chalk,0,8,-33.24,16.9,.08,.08);for(let k=-4;k<=4;k++)b(edge,k*2,7,-33.23,.096,1,.096)
 b(steel,0,8.34,2.5,18,.36,19);b(carbon,0,8.36,-6.55,7.8,1.32,.36)
 for(let k=-2;k<=2;k++){
  let x=k*3.29,z=9.8-Math.abs(k)*.82
  b(black,x,8.7,z,2.98,1.1,1.5,.094);b(steel,x,9.8,z,3.18,.14,1.63,.05);b(black,x,9.87,z+.55,2.51,1.02,.15,.05);b('#154450',x,9.93,z+.455,2.26,.87,.038)
  for(let j=0;j<9;j++){b(j%4?cold:warm,x-.89+j*.22,10,z+.428,.087,.32+.24*Math.sin(j*k+1),.02);b(j%2?brass:chalk,x-1.2+j*.29,9.94,z-.21,.18,.05,.25)}
  if(k%2===0){pipe(steel,[x,8.7,z-1.73],[x,9.3,z-1.73],.13);b(black,x,9.22,z-1.73,1,.19,.89,.08);b(black,x,9.36,z-2.12,.95,.91,.18,.08)}
 }
 // Low radar cap and paired black intake hoods, with recessed roof hatches.
 pipe(steel,[0,12.82,.26],[0,13.48,.26],2.1,1.72,16);pipe(black,[0,13.48,.26],[0,13.57,.26],1.72,1.64,16)
 for(let s of side){let x=s*6;b(carbon,x,10.43,-26,6,.12,13);b(steel,x,10.53,-26,5.63,.09,12.65)
  let p=(u,y,z)=>[x+u,y,z];plate(black,p(-3,10.45,-16),p(3,10.45,-16),p(2.32,11.69,-16),p(-2.32,11.69,-16));plate(steel,p(-2.32,11.69,-16),p(2.32,11.69,-16),p(3,10.45,-21),p(-3,10.45,-21));for(let a of side)set(carbon).tri(p(a*3,10.45,-21),p(a*3,10.45,-16),p(a*2.32,11.69,-16));for(let i=-4;i<=4;i++)pipe(edge,p(i*.49,10.45,-15.97),p(i*.49,11.69,-15.97),.052)
  b(s<0?'+#e53327':'+#46c299',s*11.32,10.26,5.8,.27,.18,.63)
 }
 // Stern fold-out gangway and low-profile tender float.
 b(carbon,0,-5.22,-91,16,.82,10,.16);b(edge,0,-4.41,-91,15.84,.04,9.82)
 g.save().translate(0,-2.19,-78).rotate(-Math.atan(4.38/16),0,0);b(steel,0,-.4,0,5,.4,Math.hypot(16,4.38));for(let k=-9;k<=9;k++)b(chalk,0,.001,k*.83,4.65,.018,.06);g.restore()
 for(let s of side){rail(s*2.41,-70,-86,0,-4.38);for(let j=0;j<5;j++)b(black,s*8,-5.06,-87-2*j,.33,.81,1.31,.15);for(let x of [4,7])pipe(black,[x*s,-4.4,-91],[x*s,-3.84,-91],.19)}
},surfaces,{},l)}
