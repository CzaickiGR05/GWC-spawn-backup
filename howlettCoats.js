// All tailoring uses a meridian measured from the sternum. Rows of the
// pattern: height, inner angle, outer angle. Extra depth lifts a facing.
export function dress(g,cut,k,kit){
 if(k!==0||cut<1||cut>10)return
 const {s,both,paint,loft,ball,line,box,shard,range,Y,D,B,N,S,F,H,R,G,M,A,W,I}=kit
 const {sin,cos,abs,PI,exp}=Math
 const cocoa=[.34,.086,44],hide=[.355,.067,50],tan=[.784,.146,67],gold=[.8,.169,84],navy=[.264,.069,252],slate=[.32,.026,256],ink=[.205,.019,274],black=[.147,.01,283],silver=[.803,.029,243],brass=[.71,.115,75],violet=[.44,.13,305],ice=[.864,.039,231],cream=[.87,.042,88],teal=[.66,.133,207],ash=[.716,.025,268],gray=[.49,.025,280],linen=[.833,.034,91]
 const base=[null,tan,gold,black,ink,linen,S,W,hide,W,ash][cut],bare=cut===6||cut===10,formal=cut===7||cut===8
 function color(c){paint(c);if(c===silver||c===brass){g.metalness(.74);g.roughness(.29)}else if(c===ink||c===hide||c===black)g.roughness(.372)}
 function stud(c,x,y,z,r){color(c);g.sphere([x,y,z],[r,r,r*.68],8)}
 function plate(c,x,y,z,w,h,d,r=.003){color(c);g.box([x-w,y-h,z-d],[x+w,y+h,z+d],r)}
 // Superellipse flanks, separated pecs, scapula and rectus under cloth.
 const rows=[[-.11,.213,.145],[-.04,.199,.136],[.06,.167,.117],[.116,.165,.12],[.19,.184,.126],[.26,.218,.139],[.305,.236,.149],[.355,.247,.153],[.41,.244,.14],[.451,.232,.119],[.475,.207,.102],[.494,.154,.093],[.513,.113,.086],[.537,.089,.08],[.586,.079,.073]]
 const relief=bare||cut===1?1:cut===2?.76:formal?.15:.43
 const bell=t=>exp(-t*t)
 function point(a,y,h=0){let j=1;while(j<rows.length-1&&rows[j][0]<y)j++
  let [l,w,d]=rows[j-1],[u,v,e]=rows[j],t=(y-l)/(u-l),sx=sin(a),cz=cos(a),r=abs(sx),f=abs(cz)
  let x=(w+(v-w)*t)*sx*(1+.105*cz*cz),z=(d+(e-d)*t)*cz*(1+.17*sx*sx)
  if(cz>0){let m=abs(x),pec=bell((m-.103)/.096)*bell((y-.357)/.078),cleft=bell(m/.016)*bell((y-.347)/.072)
   z+=f*(.036*pec-.018*relief*cleft+.017*relief*bell((m-.049)/.044)*(bell((y-.242)/.034)+bell((y-.179)/.032)+bell((y-.116)/.03))+.009*bell((y-.442-.065*m)/.021))
  }else z-=f*.02*bell((abs(x)-.107)/.069)*bell((y-.38)/.09)
  return [x+h*sx,y,-z-h*cz]}
 function band(c,i,L,h=.005,n=8){color(c);let prev,pattern=[]
  for(let j=0;j<L.length;j++){
   if(j&&h>0){let [y,a,b]=L[j-1],[u,v,w]=L[j];let steps=Math.ceil((u-y)/.037)
    for(let m=1;m<steps;m++){let t=m/steps;pattern.push([y+(u-y)*t,a+(v-a)*t,b+(w-b)*t])}}
   pattern.push(L[j])}
  for(let [y,a,b,r=h] of pattern){let ring=range(n,t=>point(i*(a+(b-a)*t),y,r));if(prev)for(let j=0;j<n;j++)g.quad(prev[j],prev[j+1],ring[j+1],ring[j]);prev=ring}}
 function seam(c,i,L,w=.003,h=.008){color(c);g.tube(L.map(([y,a,r=h])=>point(i*a,y,r)),w,6)}
 function button(c,i,y,a,r=.006,h=.013){stud(c,...point(i*a,y,h),r)}
 const levels=[-.04,.06,.093,.116,.146,.179,.208,.242,.26,.275,.305,.344,.38,.41,.435,.451,.475,.494,.513,.537,.586]
 const neck=cut===10?ash:cut===1?cocoa:cut===2?navy:S
 for(let i of both){band(base,i,levels.slice(0,-2).map(y=>[y,0,PI]),0,18);band(neck,i,levels.slice(-3).map(y=>[y,0,PI]),0,18)}
 loft(neck,[[.578,.079,.072],[.585,.079,.073],[.589,0,0]])
 function belt(c,lo=.006,hi=.083){color(c);loft(c,[[lo,.181,.128],[lo+.006,.204,.148],[hi-.009,.187,.143],[hi,.165,.125]],36,.835)}
 function buckle(c,bg,w=.055,h=.034){plate(c,0,.044,-.154,w,h,.009,.005);plate(bg,0,.044,-.162,w-.01,h-.009,.005);plate(c,.018,.044,-.169,w*.52,.003,.003,.001)}
 function xbadge(c,bg,r){for(let [mat,scale,z] of [[c,1,-.164],[bg,.84,-.168]]){color(mat);g.cylinder([0,.046,-.137],[0,.046,z],r*scale,r*scale,24)}for(let i of both){let a=r*.56,b=r*.17;shard(c,[[-a-b,.046-i*(a-b),-.172],[-a+b,.046-i*(a+b),-.172],[a+b,.046+i*(a-b),-.172],[a-b,.046+i*(a+b),-.172]],.006)}}
 function collar(c,top,r){loft(c,[[.471,.105,.1],[.498,r+.009,.108],[top-.004,r,.095],[top,r-.008,.088],[top-.008,.077,.074]],28,.94,(x,y,z,h)=>[x,y-.024*Math.max(0,cos(h))**5,z])}
 function hair(i,count,y0,y1,a0,a1,c){paint(c);for(let j=0;j<count;j++){let y=y0+(y1-y0)*(j*.618%1),a=a0+(a1-a0)*(.5+.5*sin(173*j));g.tri(point(i*a,y,.004),point(i*(a+.017),y,.005),point(i*(a+.03*sin(j*7)-.046),y-.009-.009*(j%3),.005))}}
 if(cut===1){
  for(let i of both){band(cocoa,i,[[.112,0,.004],[.165,0,.32],[.216,0,.69],[.26,0,1.04],[.287,0,1.43],[.305,0,1.78],[.344,0,1.88],[.38,0,1.95],[.41,0,2],[.44,0,2.15],[.475,0,2.3],[.494,0,2.5],[.513,0,2.7],[.537,0,PI]],.005,16)
   band(cocoa,i,[[.147,3.137,PI],[.24,2.51,PI],[.305,1.57,PI],[.38,1.32,PI],[.451,1.24,PI],[.494,1.05,PI],[.537,.91,PI]],.008,10)
   for(let n=0;n<3;n++){let y=.244-.048*n;band(cocoa,i,[[y-.05,.52,.53],[y-.012,1.1,1.7],[y,1.32,1.74]],.006)}
  }belt(R);buckle(silver,[.413,.167,26],.067,.043)
 }else if(cut===2){
  collar(navy,.546,.098);belt(gold);xbadge(R,I,.047)
  for(let i of both){
   band(navy,i,[[.081,1.17,1.97],[.145,1.07,2.07],[.242,.98,2.16],[.305,1.19,1.95],[.38,1.31,1.83],[.451,1.14,2]],.006)
   for(let side of [0,1]){
    let edge=a=>side?PI-a:a
    for(let n=0;n<3;n++){let y=.105+n*.077;band(navy,i,[[y,edge(.19),edge(.2)],[y+.024,edge(.52),edge(1.31)],[y+.07,edge(.9),edge(1.47)],[y+.081,edge(1.35),edge(1.48)]],.011)
     seam(slate,i,[[y+.008,edge(.32)],[y+.032,edge(.62)],[y+.07,edge(1.13)]],.002,.014)}
    band(navy,i,[[.332,edge(.48),edge(.49)],[.41,edge(.58),edge(.8)],[.451,edge(.66),edge(.99)],[.493,edge(.94),edge(1.32)]],.01)
    seam(navy,i,[[.298,edge(.03)],[.33,edge(.37)],[.373,edge(.79)],[.41,edge(1.13)]],.003)
   }
   for(let y of [.135,.201,.268])band([.861,.164,86],i,[[y-.042,.02,.43],[y-.029,.023,.56],[y,.021,.57],[y+.012,.02,.14]],.009,5)
   seam(navy,i,[[.403,0],[.43,.26],[.465,.46],[.493,.6],[.518,.77]],.011,.013)
   seam(gold,i,[[.419,0],[.438,.23],[.465,.38],[.493,.49],[.525,.59]],.005,.02)
   plate(brass,i*.088,.044,-.131,.025,.031,.014);plate(gold,i*.088,.044,-.143,.021,.025,.006)
  }seam(brass,1,[[.083,0],[.24,0],[.289,0],[.341,0],[.405,0]],.003,.012)
 }else if(cut===3){
  collar(black,.523,.1)
  for(let i of both){band(W,i,[[.327,0,PI],[.344,0,PI],[.38,0,PI],[.41,0,PI],[.451,0,PI],[.475,0,PI],[.494,0,PI],[.513,0,PI]],.006,20)
   for(let n=0;n<4;n++){let y=.09+n*.047;seam(ink,i,[[y-.018,.12],[y,.68],[y+.008,1.32],[y+.033,2.21]],[.001,.009,.007,.001])}}
  // Raised two-tone athletic lettering. From the front, +X is screen left.
  const type=['1000101110011100100010111101000','1101101001010010100010100001000','1010101001010010100010100001000','1000101111011100100010111001000','1000101001010100010100100001000','1000101001010010010100100001000','1000101001010010001000111101111']
  for(let j=0;j<7;j++)for(let n=0;n<31;n++)if(type[j][n]==='1'){let a=(15-n)*.043,y=.407-j*.013;band(n<5?W:black,1,[[y-.013,a-.022,a+.022],[y,a-.022,a+.022]],.014,1)}
  band(black,1,[[.309,.444,.698],[.355,.444,.698],[.41,.444,.698]],.01,4)
  loft(ink,[[.012,.202,.144],[.079,.19,.137],[.087,.17,.124]])
 }else if(cut===4){
  collar(black,.56,.101);belt(black);xbadge(brass,I,.049)
  for(let i of both){for(let side of [0,1]){let a=x=>side?PI-x:x
   let upper=[[.369,0],[.396,.29],[.418,.68],[.428,1.01],[.471,1.28]],lower=[[.294,0],[.274,.22],[.253,.43],[.221,.71],[.205,.95],[.129,1.03],[.075,.78]]
   for(let list of [upper,lower,[[.254,.46],[.305,.78],[.326,1.04],[.414,1.07],[.471,1.28]],[[.369,0],[.42,.19],[.453,.45],[.494,.87]]]){let L=list.map(([y,b])=>[y,a(b)]);seam(black,i,L,.009,.01);seam(brass,i,L,.0024,.019)}
   band(black,i,[[.293,a(0),a(.04)],[.326,a(0),a(.34)],[.366,a(.06),a(.73)],[.39,a(.4),a(.94)],[.399,a(.84),a(.92)]],.01)
  }for(let n=0;n<6;n++){let y=.15+n*.025;seam(slate,i,[[y,1],[y+.02,1.39],[y+.03,1.79],[y+.016,2.13]],.006)}
  }seam(black,1,levels.slice(2,-1).map(y=>[y,0]),.005,.012)
 }else if(cut===5){
  belt(black,.004,.066);buckle(silver,black,.043,.03)
  for(let i of both){let scoop=[[.36,0,.01],[.372,0,.18],[.41,0,.32],[.451,0,.39],[.475,0,.46],[.494,0,.58],[.513,0,.88],[.537,0,PI]]
   band(S,i,scoop,.006);seam(cream,i,scoop.slice(0,-1).map(([y,a,b])=>[y,b]),.005,.012)
   let arm=[[.28,1.56,1.58],[.305,1.14,2],[.35,.89,2.25],[.41,.77,2.37],[.451,.754,2.39],[.475,.827,2.34],[.494,.984,2.25],[.513,1.19,2.21],[.537,.85,PI]]
   band(S,i,arm,.009);for(let n of [1,2])seam(cream,i,arm.map(r=>[r[0],r[n]]),.004,.012)
   hair(i,42,.407,.481,.01,.27,H)
   for(let j=0;j<8;j++)seam(cream,i,levels.slice(2,12).map(y=>[y,.052+j*.101]),.0012,.003)
   for(let j=0;j<4;j++){let y=.073+j*.032;seam(linen,i,[[y,.02],[y+.009,.56],[y+.03,1.35],[y+.022,2.1]],[.001,.008,.012,.001])}
   seam(F,i,[[.427,.91],[.445,1.22],[.474,1.55]],[.001,.004,.001],.012)
  }
 }else if(cut===6||cut===10){
  let monster=cut===10;belt(black);buckle(silver,ink)
  for(let i of both){hair(i,142,.174,.456,.015,monster?.28:.78,monster?ink:H)
   for(let j=0;j<3;j++){let y=.261+j*.052;seam(monster?gray:F,i,[[y,.025],[y+.024,.18],[y+.037,.33]],[.0005,.003,.001],.006)}
   if(monster){let edge=[[.065,.018],[.14,.03],[.227,.07],[.275,.139],[.305,.195],[.344,.252],[.38,.31],[.41,.393],[.451,.457],[.475,.524],[.494,.646],[.513,.78]]
    band(black,i,edge.map(([y,a])=>[y,a,PI]),.011,18)
    band(ink,i,edge.map(([y,a])=>[y,a,a+.178]),.018,4);seam(slate,i,edge,.004,.022)
    for(let [y,a] of edge.slice(1,-1))button(silver,i,y,a+.084,.009,.025)
    for(let n=0;n<3;n++)seam(slate,i,[[.207+n*.033,.43],[.223+n*.033,.76],[.252+n*.033,1.3]],.005,.017)
    for(let j=0;j<4;j++)button(silver,i,.452,2.31+j*.204,.009,.022)
   }else{
    for(let side of [0,1])band(ink,i,levels.slice(1,-2).map(y=>{let a=.08+1.95*(y-.06);return [y,side?PI-a:a,side?PI-a-.14:a+.14]}),.009,4)
    for(let j=0;j<2;j++){let x=i*(.117+.095*j),z=j?-.027:-.143,y=.059-.047*j
     plate(black,x,y,z,.057,.094,.045,.012);plate(violet,x,y,z-.042,.049,.084,.012);plate(ink,x,y,z-.054,.041,.066,.007)
     for(let b=0;b<5;b++){paint(b%3?Y:R);g.emissive(...(b%3?Y:R),.64);g.box([x-.028,y+.034-b*.021,z-.066],[x-.009,y+.046-b*.021,z-.06],.001);g.emissive(0,0,0,0);box(violet,x+.019,y+.04-b*.021,z-.061,.011,.005,.003,.001)}
    }
    for(let j=0;j<2;j++){let c=[[.56,.16,142],R,Y,black][j+(i>0?2:0)],a=.36+j*.09
     line(c,[[i*.112,.576,-.059],point(i*(a+.19),.49,.03),point(i*a,.41,.024),point(i*(a-.07),.344,.022),point(i*a,.269,.025),point(i*(a+.21),.186,.03),[i*(.112+.029*j),.141,-.174]],.005)}
   }
  }
 }else if(formal){
  const patch=cut===7,shirt=patch?W:cream,trim=patch?ice:cocoa
  if(patch){belt(black,.001,.146);for(let j=0;j<4;j++){let y=.032+j*.027;loft(ink,[[y,.201,.147],[y+.017,.196,.145],[y+.02,.184,.131]],32,.84)}}else{belt(hide);color(brass);g.sphere([0,.044,-.15],[.066,.054,.018],24)}
  collar(shirt,.534,.095)
  for(let i of both){let L=levels.slice(3,-2).map(y=>[y,0,patch?.462:.029+Math.max(0,y-.279)*2.3]);band(shirt,i,L,.008)
   if(!patch){let skin=[[.375,0,.01],[.41,0,.086],[.451,0,.174],[.475,0,.254],[.494,0,.399],[.513,0,.62],[.537,0,1.1]];band(S,i,skin,.018);hair(i,15,.461,.495,.02,.12,H)}
   else for(let j=0;j<4;j++)seam(ice,i,levels.slice(5,14).map(y=>[y,.05+j*.051]),.002,.012)
   let lapel=patch?[[.142,.437,.44],[.275,.42,.54],[.345,.377,.652],[.41,.32,.76],[.437,.31,.801],[.444,.312,.611],[.479,.4,.813],[.506,.546,.718]]:[[.266,.015,.022],[.344,.127,.33],[.41,.226,.432],[.451,.308,.669],[.494,.554,.76]]
   band(trim,i,lapel,.023);seam(patch?W:H,i,lapel.map(([y,a,b])=>[y,b]),.003,.026)
   band(shirt,i,[[.404,.36,.362],[.448,.175,.43],[.494,.241,.563],[.526,.358,.621]],.031)
   if(patch){band(W,i,[[-.102,.42,1.61],[.005,.36,2.42],[.083,.361,2.38],[.161,.421,2.33],[.242,.448,2.1]],.029,12)
    shard(black,[[0,.461,-.163],[i*.062,.493,-.157],[i*.059,.431,-.164]],.028);ball(ink,0,.461,-.166,.019,.016,.012)}
  }
  for(let j=0;j<5;j++)button(patch?slate:brass,1,.161+j*.052,0,.006,.015)
  if(patch){band(R,-1,[[.345,.735,.999],[.362,.762,.989],[.407,.868,.877]],.021);seam(ice,-1,[[.346,.69],[.35,.85],[.353,1.06]],.006,.024)}
 }else if(cut===9){
  belt(teal);for(let i of both){let L=levels.slice(2,-2).map(y=>[y,1.75-2*y,2.01-2*y]);band(teal,i,L,.009)
   seam(teal,i,levels.slice(2,-2).map(y=>[y,(y-.242)*1.63]),.009,.012)}
  // Doubled, pinned folds and short torn tails rest against the back.
  for(let j=0;j<3;j++){let x=-.18+j*.113,y=.146+.036*j
   shard(hide,[[x,.453,.147],[x+.128,.478,.157],[x+.085,y+.002,.173],[x+.046,y+.057,.166],[x-.019,y-.024,.171]],.014)}
  for(let j=0;j<3;j++){let y=.382+j*.045,r=.241-.044*j
   loft(j===1?cocoa:hide,[[y,r-.026,.147],[y+.018,r,.181],[y+.047,r-.01,.166],[y+.08,r-.052,.118],[y+.084,.088,.079]],36,.88,(x,y,z,h)=>[x,y+.021*sin(h+j)+.04*abs(sin(h)),z])
   for(let n=0;n<16;n++){let a=PI*n/8;stud(silver,r*Math.sign(sin(a))*abs(sin(a))**.88,y+.018+.021*sin(a+j)+.04*abs(sin(a)),-.181*Math.sign(cos(a))*abs(cos(a))**.88,.007)}
  }
 }
}
