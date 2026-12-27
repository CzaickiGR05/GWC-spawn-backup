// Coachbuilder's sections run fore to aft. The two coupes share the tub and the turbine aft of the bulkhead.
export function coach(g,deco){
 const {sin,cos,PI}=Math,tau=2*PI
 const mat=(c,r=.27,m=.36,s=null)=>g.surface(s,.48).color(c).metalness(m).roughness(r).emissive(null).smooth(.69)
 const black=()=>mat('#070910',.68,.03),paint=()=>deco?mat('#172749',.31,.28):mat('#171921',.145,.52), steel=()=>mat('#768191',.27,.78,deco?null:'batAlloy')
 const mix=(a,b,t)=>a+(b-a)*t,curve=(A,t)=>{
  let k=t*(A.length-1),i=Math.min(A.length-2,Math.floor(k)),v=k-i
  return A[i].map((b,j)=>{let a=A[Math.max(0,i-1)][j],c=A[i+1][j],d=A[Math.min(i+2,A.length-1)][j];return b+.5*v*((c-a)+v*((2*a-5*b+4*c-d)+v*(3*(b-c)+d-a)))})
 }
 const skin=(f,n,m)=>g.parametric(f,n,m), path=(f,n)=>Array.from({length:n+1},(_,i)=>f(i/n))
 const sides=f=>{for(let s of [-1,1]){g.save().scale(s,1,1);f();g.restore()}}
 const arch=(z,w)=>{let front=z<0,d=z-(front?-2.12:2.1),r=front?.535:.564,h=front?.43:.49;return [w,h+Math.sqrt(Math.max(0,r*r-d*d)),z]}
 // Sample the lips in angle, not depth, to keep the nearly vertical edge at the ends of each arch.
 function fenders(section){
  const stations=[-3.27,-3.25,-3.22,-3.17,-3.10,-3,-2.89,-2.77,-2.68]
  for(let front of [true,false]){
   const z=front?-2.12:2.1,r=front?.535:.564,h=front?.43:.49
   for(let i=0;i<=32;i++)stations.push(z-r*cos(i*PI/32))
   if(front)for(let i=0;i<37;i++)stations.push(-1.56+i*.085)
   else stations.push(2.7,2.78,2.87,2.95,3.02,3.09,3.14,3.18,3.20)
  }
  let last
  for(let z of stations){let dz=Math.abs(z-(z<0?-2.12:2.1)),cut=dz<(z<0?.53501:.56401),bottom=cut?arch(z,0)[1]:.155
   let row=section(z,bottom),points=path(u=>{let [x,y]=curve(row,u);return [x,y,z]},26)
   if(last){paint();for(let j=0;j<26;j++)g.quad(last[j],points[j],points[j+1],last[j+1]);black();let [x,y]=points[26],a=last[26];g.quad(a,points[26],[.776,y,z],[.776,a[1],a[2]])}
   if(!last||z===3.2){paint();for(let i=0;i<26;i++)g.tri([.79,bottom,z],points[i],points[i+1])}last=points
  }
  for(let front of [true,false]){let z=front?-2.12:2.1,r=front?.535:.564,h=front?.43:.49
   let lip=path(u=>{let Z=z-r*cos(PI*u),y=h+r*sin(PI*u);return [...section(Z,y).slice(-1)[0],Z]},32)
   lip.unshift([lip[0][0],.16,z-r-.018]);lip.push([lip[33][0],.16,z+r+.026]);mat(deco?'#040817':'#282a31',.19,.57).tube(lip,.011,6)
   black();skin((u,v)=>[.787,h+v*.56,z+(u-.5)*1.15],1,1)
  }
 }
 function cabin(){
  // Fixed returns under the sliding seal and bulkheads below the bonnet and rear deck.
  black().box([-.754,.22,-.691],[.754,.951,-.54],.021)
  sides(()=>{
   paint().quad([0,.956,-.557],[.807,.956,-.557],[.807,.956,.064],[.642,.956,-.414])
   g.quad([0,.963,.943],[.806,.963,.943],[.806,.963,.338],[.596,.963,.811])
   g.quad([0,.942,.884],[.776,.942,.884],[.776,deco?1.175:.957,.856],[0,deco?1.388:1.027,.856])
   g.tube([[.77,.933,-.56],[.77,.933,.938]],.033,8)
   black().quad([0,.958,-.616],[.776,.958,-.616],[.776,.259,-.616],[0,.259,-.616])
  })
  black().box([-.794,.145,-2.86],[.794,.26,3.13],.03)
  sides(()=>{
   mat('#191f2a',.64,.04,'batSeat').box([.736,.19,-.62],[.81,.957,1.02],.021)
   for(let i=0;i<4;i++)g.tube([[.731,.45+i*.061,-.4],[.731,.51+i*.061,.74]],.013,6)
   mat('#171a20',.55,.05,'batSeat').box([.107,.259,-.04],[.643,.374,.59],.047)
   g.save().translate(.37,.36,.57).rotate(.202,0,0)
   g.box([-.246,0,-.034],[.246,.55,.113],.052).box([-.166,.49,-.012],[.166,.746,.114],.05)
   for(let i=0;i<6;i++)g.box([-.154,.05+i*.067,-.05],[.154,.117+i*.067,.012],.021)
   for(let s of [-1,1])g.tube([[s*.194,.01,-.025],[s*.218,.26,-.039],[s*.196,.45,-.03],[s*.136,.545,0]],[.054,.061,.07,.033],10)
   g.restore()
  })
  black().box([-.751,.23,.858],[.751,1.01,1.02],.025).box([-.75,.63,-.638],[.75,.915,-.29],.048)
  mat('#343941').box([-.692,.656,-.298],[.692,.837,-.28],.008)
  for(let x of [-.583,-.444,-.284,-.15,.17,.305,.445,.58]){
   steel().cylinder([x,.748,-.28],[x,.748,-.267],.065,.062,18);black().cylinder([x,.748,-.268],[x,.748,-.26],.054,.054,18)
   mat('#cba675').emissive('#ffc884',1);for(let i=0;i<10;i++){let a=i*.48-.61;g.tube([[x+.039*cos(a),.748+.039*sin(a),-.257],[x+.047*cos(a),.748+.047*sin(a),-.257]],.0026,4)}
   mat('#ee2810').tube([[x,.748,-.255],[x+.038*sin(x*14),.78,-.255]],.004,5)
  }
  black().box([-.11,.245,-.386],[.11,.624,-.145],.021)
  for(let i=0;i<18;i++){let x=(i%6-2.5)*.03,y=.595-Math.floor(i/6)*.035;mat(i%4?'#556378':'#d18636').box([x-.009,y,-.151],[x+.009,y+.02,-.132])}
 }
 function canopy(){
  const power=(x,p)=>Math.sign(x)*Math.pow(Math.abs(x),p)
  let edge=(u,t)=>{let a=u*tau,p=deco?.24:.54;return [( .783-t*(deco?.086:.145))*power(sin(a),p),.95+t*.393+.024*cos(a)*cos(a),.193+.146*t-(.73-t*.209)*power(cos(a),p)]}
  mat(deco?'#376399':'#233241',.105,.53);skin(edge,64,8)
  for(let t of [0,1]){black().tube(path(u=>edge(u,t),64),.029,8);paint().tube(path(u=>edge(u,t+.049),64),.023,8)}
  for(let u of (deco?[0,.18,.82,.34,.66,.5]:[.157,.843,.31,.69,.42,.58]))paint().tube(path(t=>edge(u,t),8),u===0?.013:.026,7)
  paint();skin((u,v)=>{let [x,y,z]=edge(u,1);return [x*v,mix(1.43,y,v**4),mix(.339,z,v)]},64,10)
  if(!deco){
   paint();skin((u,v)=>{let a=PI*u;return [.31*cos(a)*(1-v*.49),1.34+.17*sin(a)*(1-v*.56),.21+v*.78]},22,8)
   black().sphere([0,1.42,.203],[.274,.075,.026],20)
   paint().tube(path(u=>[.31*cos(u*PI),1.34+.17*sin(u*PI),.21],22),.018,8)
  }
 }
 function nozzle(){
  g.save().translate(0,.65,0).rotate(PI/2,0,0)
  black().lathe([[0,3.218],[.348,3.218],[.39,3.126]],48)
  steel().lathe([[.394,3.1],[.391,3.185],[.366,3.2],[.334,3.352],[.319,3.37],[.294,3.37],[.261,3.213]],48)
  for(let i=0;i<24;i++){
   g.rotate(0,tau/24,0);mat(i%2?'#464450':'#575b66',.31,.75).quad([-.043,3.199,.367],[.043,3.199,.367],[.036,3.35,.337],[-.036,3.35,.337]);mat('#322822').tri([0,3.248,0],[0,3.25,.276],[.078,3.224,.276])
  }
  mat('#ff7d27').emissive('#ef4b0f',1.5).torus([0,3.254,0],[0,1,0],.202,.011,32)
  black().lathe([[.121,3.23],[.104,3.291],[0,3.325]],28);g.restore()
 }
 return {black,paint,steel,mat,sides,skin,path,mix,curve,fenders,cabin,canopy,nozzle}
}

export function sculpt(g,part){
 const {black,paint,steel,mat,sides,skin,path,mix,curve,fenders,cabin,canopy,nozzle}=coach(g,false)
 const {sin,cos,PI,exp}=Math,bump=(z,c,r)=>exp(-(((z-c)/r)**2))
 if(part===1){canopy();return}
 function fog(on){g.save().translate(.821,.307,on?-3.29:-3.28).rotate(0,-.21,.062);if(on)mat('#ffe355').emissive('#ffd222',6);else mat('#d29c14',.16,.43);g.scale(1,1,.37).box([-.204,-.048,-.072],[.204,.048,.072],.044);g.restore()}
 if(part===3){sides(()=>fog(true));return}if(part)return
 cabin();nozzle()
 // turbine bell, deep tunnel, impeller and polished spinner
 g.save().translate(0,.635,0).rotate(-PI/2,0,0)
 paint().lathe([[.47,1.74],[.485,2.49],[.465,2.69],[.447,2.769],[.428,2.787],[.402,2.776],[.388,2.732]],56)
 black().lathe([[.388,2.733],[.355,2.52],[0,2.52]],56)
 for(let j=0;j<32;j++){g.rotate(0,PI/16,0);mat('#383a40',.34,.67).quad([0,2.56,.123],[.044,2.535,.139],[.085,2.54,.369],[0,2.6,.37])}
 mat('#292b31',.16,.67).lathe([[.202,2.53],[.21,2.657],[.118,2.69],[.119,2.957],[.109,3.003],[.077,3.04],[.032,3.058],[0,3.06]],40)
 steel().torus([0,2.694,0],[0,1,0],.187,.009,32);g.restore()
 paint().sphere([0,.2,-2.93],[.47,.089,.388],24)
 // bonnet and tapered dorsal engine casing
 sides(()=>{
  function panel(rows){paint();skin((u,v)=>{let [z,w,h,e]=curve(rows,v);return [u*w,mix(h,e,u**2),z]},16,32)}
  panel([[-2.688,.43,1.103,.735],[-2.4,.57,1.112,.939],[-1.97,.78,1.074,.964],[-1.18,.784,1.006,.925],[-.502,.782,.981,.968]])
  panel([[.86,.792,1.023,.962],[1.18,.806,1.211,.976],[1.67,.809,1.2,.998],[2.58,.801,1.11,.94],[3.161,.811,1.039,.892]])
  black().quad([0,.235,-2.374],[.691,.235,-2.374],[.691,.952,-2.374],[0,1.007,-2.374])
  paint();skin((u,v)=>{let x=.816*u;return [x,.17+v*(.87-.149*u*u),3.157-.055*u**2]},16,6)
  paint().tube([[.638,.98,.72],[.55,1.205,.837],[.409,1.32,.891],[.205,1.277,1.45],[.119,1.174,2.04]],[.126,.109,.146,.117,.013],14)
  fenders((z,b)=>{
   let f=bump(z,-2.134,.75),r=bump(z,2.112,.982),tail=bump(z,3.33,.41),w=1.115+.164*f+.173*r-.088*tail-.112*bump(z,-3.36,.298),h=Math.max(b+.092,.971+.133*f+.204*r-.578*bump(z,-3.43,.55)-.298*tail),x=.763-.369*bump(z,-2.849,.628)
   return [[x,.156],[x-.017,h*.62],[x,h-.106],[mix(x,w,.21),h-.049],[mix(x,w,.503),h+.012],[mix(x,w,.751),h],[w-.031,h-.036],[w,h-.081],[w+.009,mix(h-.081,b,.54)],[w,b]]
  })
  black().sphere([.806,.277,-3.236],[.295,.103,.085],18);fog(false)
  paint().sphere([.788,.157,-3.018],[.388,.064,.351],20)
  for(let j=0;j<3;j++)black().tube([[1.084+j*.044,.32,-3.087+j*.113],[1.095+j*.051,.363,-3.031+j*.113],[1.132+j*.042,.516,-2.912+j*.109]],[.008,.016,.007],7)
  // ram air trumpets pointing forward and outboard
  g.save().translate(1.14,.515,.446).rotate(0,-.86,0).rotate(-PI/2,0,0).scale(1.14,1,.88)
  paint().lathe([[.038,-.78],[.162,-.534],[.269,-.262],[.325,.024],[.322,.059],[.301,.065],[.284,.034]],36)
  black().lathe([[.285,.036],[.263,.012],[0,.014]],36);g.restore()
  for(let j=0;j<6;j++){
   let y=.269+j*.108,x=1.16+.007*j
   black().sphere([x,y,1.073],[.088,.048,.369-j*.014],16)
   paint().tube([[x+.013,y-.047,.724],[x+.087,y-.043,.966],[x+.107,y-.036,1.292],[x+.072,y-.027,1.479]],[.006,.018,.019,.01],7)
  }
  // service panels, side piping and filler caps
  for(let j=0;j<3;j++){
   steel().tube([[1.103,.287+j*.074,-.483],[1.16,.287+j*.074,-.314],[1.165,.266+j*.067,.035],[1.11,.19+j*.061,.379]],.025,8)
   mat('#292e39',.31,.76).cylinder([1.165,.267+j*.067,-.12],[1.165,.267+j*.067,-.048],.035,.035,10)
  }
  black().tube([[1.17,.701,-1.217],[1.141,.714,-.579],[1.14,.57,-.578],[1.17,.55,-1.219]],.008,6,true)
  mat('#303139').box([1.114,.588,-.757],[1.151,.694,-.68],.007)
  steel().cylinder([.956,.935,-1.035],[.956,1.017,-1.035],.117,.11,24);black().cylinder([.956,1.017,-1.035],[.956,1.024,-1.035],.085,.082,24)
  steel().box([.94,1.019,-1.11],[.975,1.04,-.958],.007)
  // swept fin; radial webs run out from the spine to a triple-scalloped trailing edge
  const top=[[.88,.934,.42],[.927,1.003,.949],[.994,1.159,1.645],[1.124,1.407,2.45],[1.268,1.563,3.055],[1.326,1.572,3.35]]
  const low=[[.944,.864,.42],[1.038,.866,.965],[1.13,.932,1.758],[1.138,.927,2.477],[1.094,.829,2.95],[1.042,.779,3.17]]
  const fin=(u,v,s)=>{let A=curve(low,u),B=curve(top,u),sc=Math.sqrt(Math.max(0,1-((v*3%1)*2-1)**2));return [mix(A[0],B[0],v)+s*(.007+.092*(1-v)*sin(u*PI)),mix(A[1],B[1],v),mix(A[2],B[2],v)-.104*sc*u**7]}
  for(let s of [-1,1]){paint();skin((u,v)=>fin(u,v,s),24,24)}
  for(let i of [0,1]){skin((u,v)=>fin(i,u,v*2-1),24,1);skin((u,v)=>fin(u,i,v*2-1),24,1)}
  paint().tube(path(t=>fin(t,1,0),30),.014,8)
  black().box([.456,.516,3.113],[1.05,.696,3.215],.047)
  for(let j=0;j<3;j++)mat('#ad141a').emissive('#ff1209',.66).box([.494+.178*j,.544,3.189],[.646+.178*j,.664,3.228],.018)
  for(let j=0;j<7;j++){let z=1.85+.142*j;black().tube([[.08,1.189-j*.014,z],[.32,1.166-j*.015,z],[.667,1.07-j*.011,z]],.028,7)}
 })
}
