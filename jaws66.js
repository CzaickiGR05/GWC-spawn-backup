import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema={beat:'f32',bite:'f32',hit:'f32'},local=true,bounds=[6,4,9],pointerEvents='none'
export function makeJaws(){return {root:spawn({at:[66,0,0,0],rotation:[0,0,0],passable:true,jaws66:{}})}}
export function poseJaws({root:r},x,y,z,yaw,pitch,roll,t,bite,hit=0){
 r.at=[66,x,y,z];r.rotation=[pitch,yaw,roll];r.jaws66.beat=t;r.jaws66.bite=bite;r.jaws66.hit=hit
}
export function dropJaws(o){if(o?.root){destroy(o.root);o.root=null}}
// The mandible uses a reserved alloy channel. The leading skull stays locked
// on the target while a travelling wave builds into a hard caudal stroke.
export const shader=material({}, {},0,{vertex:`
 var p=v.at;
 var n=v.normal.xyz;
 let t=jaws66_beat(k);
 let bite66=jaws66_bite(k);
 if(p.z < -1.95){
  let lower=(c.material.y>.05 && c.material.y<.09) || (c.material.y>.13 && c.material.y<.16 && p.y<0.);
  let a=select(.21,-.72,lower)*bite66*smoothstep(0.,.46,-p.z-1.95);
  let b=mat2x2f(cos(a),sin(a),-sin(a),cos(a));
  let h=vec2f(0.,-2.03);
  p=vec3f(p.x,b*(p.yz-h)+h);
  n=vec3f(n.x,b*n.yz);
 }
 let d=max(p.z+2.,0.);
 let phase=t*7.4+.37*sin(t*3.1)-1.03*d;
 let f=.031*d*d;
 let a=atan(.062*d*sin(phase)-1.03*f*cos(phase));
 p=vec3f(p.x*cos(a)+f*sin(phase),p.y,p.z-p.x*sin(a)-.035*d*f);
 n=vec3f(n.x*cos(a)+n.z*sin(a),n.y,n.z*cos(a)-n.x*sin(a));
 c.normal=worldNormal(n,k);c.at=toWorld(p,k);
 if(c.emissive.r>.1){c.emissive*=.1+2.8*smoothstep(.25,.65,sin(t*11.+p.z*4.));}
 c.emissive+=vec3f(1.8,.29,.12)*jaws66_hit(k);
`,fragment:`
 if(s.metalness<.11 && s.roughness>.17){
 let q=c.local;
 let mottling=sin(13.*q.y+3.*sin(9.*q.z+q.x*18.))*sin(14.*q.x+6.*q.z+sin(22.*q.y));
 let pores=sin(227.*q.y+12.*sin(q.x*41.))*sin(157.*q.z+111.*q.x);
 s.color*=1.+.09*mottling+.04*pores;
 s.roughness+=.05*pores+.045*mottling;
 s.emissive+=vec3f(.07,.12,.16)*pow(1.-saturate(abs(dot(s.normal,normalize(camera.at-c.at)))),3.);
 }
`})
const {sin,cos,PI,sqrt}=Math
// z, half-beam, back, belly. Split the forebody at the gumline.
const body=[[-3.5,.008,.016,0],[-3.46,.21,.116,0],[-3.36,.345,.198,0],[-3.21,.438,.287,-.15],[-3,.53,.38,-.27],[-2.76,.599,.47,-.36],[-2.52,.668,.557,-.443],[-2.27,.72,.625,-.51],[-2,.76,.689,-.58],[-1.66,.79,.753,-.667],[-1.3,.82,.815,-.743],[-.91,.847,.87,-.801],[-.52,.851,.887,-.82],[-.2,.84,.87,-.795],[.2,.798,.827,-.74],[.62,.72,.73,-.666],[1,.63,.62,-.574],[1.5,.48,.488,-.43],[2,.33,.345,-.304],[2.42,.214,.234,-.205],[2.74,.151,.177,-.152],[3,.139,.16,-.134],[3.25,.118,.117,-.086],[3.42,0,0,0]]
export function mesh(m){build(m,g=>{
 const fine=m.lod<=2, N=fine?28:16
 const paint=(c,r=.27,metal=0)=>g.color(c).roughness(r).metalness(metal)
 const slate='#576470',pale='#e7e4d9',steel='#abb8bf',tar='#18202b'
 function skin(i,j,low){
  let [z,w,h,b]=body[i],a=PI*j/N
  if(low && i===2){w=.018; b=-.014}
  if(low && i<8)w*=1-.15*(8-i)/6
  let y=sin(a)*(low?b:h)
  return [w*cos(a),y,z]
 }
 g.smooth(.8)
 for(let low of [false,true])for(let i=low?2:0;i<body.length-1;i++){
  for(let j=0;j<N;j++){
   const band=Math.min(j,N-1-j)/N
   const col=low?(band<.03 && i>=8?slate:band<.07+.029*sin(i*2.7)&&i>=8?'#a7b0b1':pale):band<.08?'#78848c':band<.23?slate:'#485665'
   paint(col,.275,low?.07:0)
   const p=(a,b)=>skin(a,b,low)
   if(low)g.quad(p(i,j),p(i,j+1),p(i+1,j+1),p(i+1,j))
   else g.quad(p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1))
  }
  if(i<8){
   paint(i<2?pale:i<4?'#b26867':i<6?'#783237':'#381d28',.28,low?.07:0)
   g.quad(skin(i,0,low),skin(i,N,low),skin(i+1,N,low),skin(i+1,0,low))
  }
 }
 // Elastic cheek folds follow opposite jaw bones at their upper/lower rims
 for(let side of [-1,1]){
  const fold=(i,l)=>[side*(body[i][1]-.035-(l?.026:0)),l?-.026:.026,body[i][0]]
  for(let i=6;i<8;i++) paint(i===6?'#913f43':'#672e35',.32,.145).quad(fold(i,0),fold(i,1),fold(i+1,1),fold(i+1,0))
 }
 paint('#471926',.34).sphere([0,0,-2.1],[.712,.276,.24],24)
 paint('#260f1b',.4).sphere([0,0,-2.221],[.47,.159,.162],18)
 // Palatal ridges and muscular tongue
 paint('#974349',.23,.07).sphere([0,-.007,-2.61],[.385,.088,.48],18)
 for(let i=0;i<6;i++){
  let z=-2.35-i*.101
  paint('#8b4043',.26).tube([[-.385,0,z],[0,-.013,z-.132],[.385,0,z]],.024,7)
 }
 for(let lower of [false,true]){
  let mat=lower?.07:0,dir=lower?1:-1
  for(let side of [-1,1]){
   let rim=[]
   function gum(u,r=0){let a=u*1.41;return [side*((lower?.593:.638)-r)*sin(a),dir*.009,-2.18-(lower?1.112:1.18)*cos(a)+r*cos(a)]}
   for(let i=0;i<=16;i++)rim.push(gum(i/16))
   paint('#c77b75',.235,mat).tube(rim,.051,9)
   for(let row=0;row<(fine?2:1);row++)for(let i=0;i<12;i++){
    const u=(i+.5+.34*row)/12,[x,y,z]=gum(u,.092*row),w=.039+.018*u, ht=(.18-.068*u+.013*sin(i*17+side))*(row?.71:1)
    g.save().translate(x,y,z).rotate(0,-side*1.46*u,0)
    paint('#fff6db',.21,mat)
    const tip=[side*.015,dir*ht,.038],mid=[side*.006,dir*ht*.57,.009]
    const ring=(s,p)=>[p[0]+s[0]*w*(p===mid?.51:1),p[1],p[2]+s[1]*.033*(p===mid?.7:1)]
    const r=[[1,0],[.34,1],[-.34,1],[-1,0],[0,-1]],base=[0,.012*dir,0]
    for(let j=0;j<5;j++){
     let a=r[j],b=r[(j+1)%5];g.quad(ring(a,base),ring(b,base),ring(b,mid),ring(a,mid));g.tri(ring(a,mid),ring(b,mid),tip)
    }
    g.restore()
   }
  }
 }
 // Hydrofoil sections lofted along the fin; leading and trailing edges are independent.
 function fin(rows,side=0){
  let point=([h,z0,z1,w,off=0],i)=>{
   const a=i*PI/8, t=(1-cos(a))*.5,z=z0+t*(z1-z0),b=w*sin(a)*(1.25-.6*t)
   return side?[side*h,off+b,z]:[b,h,z]
  }
  for(let i=1;i<rows.length;i++)for(let j=0;j<16;j++){
   let p=(n,k)=>point(rows[n],k)
   paint(side&&j>=8?'#c2c8c6':j===7||j===8?'#343f49':'#495765',.31).quad(p(i-1,j),p(i,j),p(i,j+1),p(i-1,j+1))
  }
 }
 fin([[.69,-.84,.83,.22],[.93,-.54,.52,.14],[1.21,-.253,.436,.091],[1.47,.018,.44,.061],[1.69,.276,.472,.031],[1.739,.43,.446,.004]])
 for(let s of [-1,1]){
  fin([[0,2.73,3.42,.145],[s*.21,2.956,3.54,.093],[s*.52,3.2,3.53,.069],[s*.96,3.51,3.8,.05],[s*1.24,3.77,3.96,.027],[s*1.38,3.98,4.1,.009],[s*1.402,4.077,4.091,0]])
  fin([[.58,-1.42,-.11,.21,-.265],[.93,-1.17,-.203,.125,-.29],[1.32,-.769,-.073,.088,-.319],[1.72,-.216,.227,.06,-.395],[2.01,.235,.448,.034,-.446],[2.105,.448,.459,0,-.44]],s)
  fin([[.31,1,1.71,.09,-.321],[.54,1.28,1.61,.079,-.416],[.79,1.716,1.74,0,-.461]],s)
  fin([[s*.19,1.79,2.61,.094],[s*.377,2.057,2.419,.056],[s*.55,2.35,2.37,0]])
  // Socket, glass eye, nickel catchlight and nostril
  g.save().translate(.55*s,.194,-2.65).rotate(0,-.32*s,.35*s)
  paint('#394451',.24).sphere([0,0,0],[.074,.143,.177],16)
  paint('#8c9187',.26).sphere([s*.038,0,-.014],[.055,.099,.112],16)
  paint('#090e16',.106).sphere([s*.057,0,-.017],[.067,.089,.097],18)
  paint('#ebffff',.09).sphere([s*.115,.031,-.044],.012,7)
  g.restore()
  paint('#232831').sphere([s*.305,.058,-3.369],[.059,.025,.03],12)
  for(let i=0;i<5;i++){
   const z=-1.91+i*.149,w=.766+.015*i
   const flap=(d,r)=>Array.from({length:11},(_,k)=>{
    let u=k/10,y=(u-.47)*(.736-.044*i)
    return [s*(w*sqrt(1-(y/(y<0?.61+.034*i:.7+.027*i))**2)+r),y,z+d+.079*sin(u*PI)]
   })
   paint('#30212a',.35).tube(flap(0,.007),[.006,.014,.023,.031,.032,.033,.034,.029,.025,.017,.007],7)
   paint('#727d86',.31).tube(flap(-.041,.016),[.006,.022,.037,.045,.045,.046,.043,.041,.035,.024,.006],8)
  }
 }
 // Twin quick-release webbing belts with gold piping and red pressure canisters.
 for(let [z,w,h] of [[-.11,.845,.84],[.523,.75,.728]]){
  for(let i=0;i<48;i++){
   const p=(j,d,s)=>[(w+s-.17*d)*sin(j*PI/24),.038+(h+s-.17*d)*cos(j*PI/24),z+d]
   for(let [a,b,s,col] of [[-.082,.082,.005,tar],[-.064,-.052,.009,'#eac067'],[.052,.064,.009,'#eac067']])
    paint(col,.53,.13).quad(p(i,a,s),p(i+1,a,s),p(i+1,b,s),p(i,b,s))
  }
 }
 for(let side of [-1,1]){
  g.save().translate(.802*side,.225,.197).rotate(0,-.153*side,.286*side)
  paint(tar,.38,.65).box([-.061,-.261,-.48],[.061,.261,.48],.034)
  for(let y of [-.133,.133]){
   const pipe=(a,b,r)=>g.cylinder([side*.128,y,a],[side*.128,y,b],r,r,16)
   paint('#cf2617',.234,.315);pipe(-.435,.435,.115)
   for(let d of [-1,1]){
    paint(steel,.203,.85);pipe(d*.41,d*.452,.112);pipe(d*.276,d*.32,.122)
    paint(tar,.36,.5);pipe(d*.45,d*.483,.065)
   }
  }
  paint('#26313b',.32,.6).box([side*.196-.085,-.21,-.155],[side*.196+.085,.21,.155],.026)
  for(let y of [-.083,.083]){
   paint('#d8ac57',.26,.69).cylinder([side*.271,y,0],[side*.312,y,0],.076,.073,14)
   g.save().emissive('#ff2808',2.2);paint('#fb341a',.15,.18).sphere([side*.312,y,0],[.044,.058,.058],12);g.restore()
  }
  g.restore()
 }
})}
