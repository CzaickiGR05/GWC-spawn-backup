// Outer patterns only. The palm's outward axis is sX, the thumb faces -Z.
export function dress(g,cut,k,kit){
 const {s,both,paint,loft,ball,line,box,shard,range,Y,D,B,N,S,F,H,R,G,M,A,W,I}=kit
 const brown=cut===18,dp=false,mar=false,film=false,old=[13,15,17,19].includes(cut),lab=false,tux=false,vintage=cut===16,manga=false,demon=false
 const black=[.185,.014,269],leather=[.233,.018,265],edge=[.325,.021,263],steel=[.788,.023,251],brass=[.747,.112,76],cream=[.858,.04,83],linen=[.947,.011,246],nut=[.35,.068,42],hide=[.405,.074,51],blue=[.306,.084,254],navy=[.218,.054,254],sun=[.848,.165,85],teal=[.724,.12,199]
 const rot=[.72,.046,99],wolf=[.274,.044,264],olive=[.355,.026,107],ivory=[.927,.022,88],rust=[.364,.115,37],skin=cut===11?rot:cut===12?wolf:cut===13?[.669,.038,82]:cut===14?ivory:S,scar=F,pants=[sun,nut,olive,ivory,[.728,.078,81],hide,[.538,.06,102],[.774,.13,68],edge,black][cut-11],glove=cut===11?navy:cut===18?rust:[14,20].includes(cut)?black:skin
 if(cut===12&&k>=2&&k<=7){for(let j=0;j<58;j++){let a=j*2.4,y=-.21*(j*.618%1),r=k<4?.109:.077;if(k<6)line(j%3?wolf:edge,[[r*.5*Math.sin(a),y,r*.5*Math.cos(a)],[r*Math.sin(a),y,r*Math.cos(a)],[r*1.38*Math.sin(a),y-.067,r*1.38*Math.cos(a)]],[.018,.019,.001],5);else if(j<4)line(D,[[0,-.13,(j-1.5)*.03],[-s*.071,-.15,(j-1.5)*.032],[-s*.084,-.088,(j-1.5)*.031]],[.018,.011,.0001])}}
 if(cut===13&&(k===6||k===7))for(let j=-1;j<=1;j++)line([.689,.081,77],[[s*.044,-.023,j*.03],[s*.064,-.082,j*.04],[s*.059,-.115,j*.04]],[.01,.019,.008])
 const {sin,cos,abs}=Math
 function metal(){paint(steel);g.metalness(.79);g.roughness(.239)}
 function stud(x,y,z,r=.006){metal();g.sphere([x,y,z],r,7)}
 function plate(x,y,z,a,b,c){metal();g.box([x-a,y-b,z-c],[x+a,y+b,z+c],.002)}
 // Evaluate an angular pattern against the garment's elliptical sections.
 function shell(c,rows,power=1){
  loft(c,rows,24,power)
  const warp=t=>Math.sign(t)*abs(t)**power
  return (h,y,d=0)=>{
   let i=1;while(i<rows.length-1&&rows[i][0]<y)i++
   const a=rows[i-1],b=rows[i],u=Math.min(1,Math.max(0,(y-a[0])/(b[0]-a[0])))
   const r=j=>(a[j]||0)*(1-u)+(b[j]||0)*u
   return [s*(r(4)+(r(1)+d)*warp(sin(h))),y,r(3)-(r(2)+d)*warp(cos(h))]
  }
 }
 function panel(at,c,rows,d=.002){
  paint(c);let prev
  for(let [y,h,w] of rows){let p=range(8,t=>at(h+(2*t-1)*w,y,d));if(prev)for(let i=0;i<8;i++)g.quad(prev[i],prev[i+1],p[i+1],p[i]);prev=p}
 }
 function rib(at,c,y,h,w,r=.003,slant=0){line(c,range(9,t=>at(h+(2*t-1)*w,y+(t-.5)*slant,.001)),r,6)}
 let seed=785+k*993
 function rand(){seed=seed*16807%2147483647;return seed/2147483647}
 function hair(at,top,len){
  paint(demon?I:old?[.34,.02,61]:H)
  for(let j=0;j<(lab||demon?420:240);j++){
   let a=rand()*6.28,y=top-len*rand(),b=a+.06+.075*rand(),t=y-.006-rand()*.015
   g.tri(at(a-.014,y),at(a+.014,y,.0016),at(b,t,.0045))
  }
  if(old||demon){for(let i=0;i<(demon?5:2);i++){
   let a=.22+i*.53+rand()*.45,y=top-rand()*len*.5,dy=len*.32*(i%2?-1:1)
   let path=range(8,u=>at(a+u*.76,y-len*.2+dy*(u-.5)+.003*sin(u*9),.001))
   line(scar,path,[.0002,.001,.002,.0024,.002,.002,.0015,.001,.0001],5)
   if(demon)for(let j of [2,4,6])line(scar,[at(a+.095*j,path[j][1]-.005,.001),at(a+.095*j,path[j][1]+.005,.001)],.001,4)
  }}
 }
 function spike(p,n){metal();let q=p.map((x,i)=>x+n[i]);g.cylinder(p,q,.014,.0003,8);g.cylinder(p,p.map((x,i)=>x+n[i]*.16),.019,.016,9)}
 if(k===2||k===3){
  if(cut===11||cut===18)for(let j=0;j<8;j++){let y=-j*.028;ball(j%3===0?R:cut===11?[.356,.118,26]:rust,s*(.108-j*.006),y,-.053,.018,.033,.029)}
  if(cut===11||cut===17){let c=cut===11?blue:R;loft(c,[[-.102,.109,.117],[-.083,.147,.142],[.016,.147,.14],[.075,.106,.103],[.092,0,0]]);if(cut===17){for(let y of [-.078,.03])line(G,range(22,t=>[.148*sin(t*6.284),y,.143*cos(t*6.284)]),.007);for(let i of both)line(G,[[s*.148,.012,i*.05],[s*.15,-.021,0],[s*.148,-.043,i*.044]],.009)}}
  if(cut===13||cut===19||cut===17||vintage){
   let at=shell(cut===13?olive:vintage?cream:black,[[-.35,0,0],[-.322,.061,.063],[-.291,.079,.079],[-.26,.076,.082],[-.236,.094,.099],[-.206,.091,.098],[-.156,.099,.116],[-.107,.106,.111],[-.061,.12,.117],[0,.12,.114],[.046,.099,.098],[.075,.056,.058],[.083,0,0]])
   if(mar)loft(W,[[-.114,.103,.11],[-.096,.114,.119],[-.055,.125,.122],[0,.126,.12],[.05,.103,.101],[.082,.061,.062],[.09,0,0]],24,1,(x,y,z)=>[x,y-.12*x*s,z])
   if(film){panel(at,leather,[[-.17,1.57,.32],[-.107,1.57,.7],[-.061,1.57,.77],[0,1.57,.86],[.046,1.57,.68],[.075,1.57,.33]])
    for(let j=0;j<8;j++)rib(at,edge,.01-j*.021,1.57,.69-j*.03,.005,.018)
    for(let h of [.77,2.37])line(brass,range(10,t=>at(h,.066-t*.17,.005)),.002)
   }
   if(vintage){for(let j=0;j<3;j++){let y=-.302+j*.03,r=.088+j*.006;loft(j===1?[.776,.041,78]:cream,[[y,r-.008,r-.006],[y+.006,r,r+.007],[y+.03,r+.002,r+.009],[y+.039,r-.009,r-.005]],18,1,(x,y,z)=>[x,y+s*x*.112,z])}}
   if(tux){line(W,range(12,t=>at(1.92,.074-.336*t)),.002);for(let j=0;j<3;j++)rib(at,[.856,.025,250],-.217-j*.023,1.6,1,.004,j===1?.058:-.03)}
   return
  }
  let at=shell(skin,[[-.34,0,0],[-.317,.05,.051],[-.261,.064,.069],[-.204,.079,.103],[-.157,.09,.112],[-.109,.096,.105],[-.072,.109,.105],[-.012,.111,.106],[.037,.091,.09],[.062,.057,.055],[.074,0,0]])
  ball(skin,s*.034,-.046,-.002,.085,.109,.106);ball(skin,s*.008,-.169,-.06,.065,.098,.06)
  hair(at,-.061,.185)
  if(dp||demon){
   const cap=shell(dp?blue:leather,[[-.098,.097,.105],[-.092,.123,.127],[-.076,.134,.131],[-.031,.145,.139],[.016,.141,.133],[.054,.121,.115],[.081,.079,.081],[.095,0,0]],.88)
   rib(cap,dp?sun:black,-.077,1.57,2.3,.007)
   if(dp){panel(cap,navy,[[-.076,1.57,.97],[-.031,1.57,.67],[.016,1.57,.45],[.054,1.57,.07]])
    for(let i of both){line(sun,range(10,t=>cap(1.57+i*(.97-.88*t),-.076+.129*t,.003)),.0035);stud(...cap(1.57+i*1.17,-.052,.003))}}
   else{for(let j=0;j<8;j++)stud(...cap(.17+j*.4,-.057,.001),.009)
    for(let h of [.57,1.57,2.57])spike(cap(h,.033,-.009),[s*sin(h)*.073,.071,-cos(h)*.072])
    spike(cap(1.57,-.027,-.009),[s*.096,.024,0])}
  }
  if(lab){for(let i=0;i<3;i++)line([R,[.55,.147,146],Y][i],range(14,t=>at(2.48-.99*t+.15*i,.03-.308*t,.005)),.004,6)
   loft(black,[[-.206,.078,.102],[-.201,.085,.112],[-.183,.09,.118],[-.18,.082,.105]])}
  return
 }
 if(k===4||k===5){
  let sleeve=cut===13||cut===19
  let at=shell(cut===13?olive:sleeve?black:skin,[[-.287,0,0],[-.265,.048,.054],[-.24,.05,.057],[-.194,.056,.064],[-.145,.071,.077],[-.103,.082,.087],[-.066,.085,.089],[-.027,.079,.082],[.014,.062,.068],[.047,0,0]])
  if(!sleeve)hair(at,-.014,brown||dp?.083:manga?.114:.201)
  if(brown||[11,14,20].includes(cut)){let c=tux?linen:dp?blue:glove
   let cuff=shell(c,[[-.279,.047,.051],[-.272,.057,.061],[-.229,.057,.064],[-.18,.066,.072],[-.144,.076,.083],[-.11,.088,.094],[-.096,.091,.095],[-.093,.08,.083]],dp?.76:.96)
   if(dp||film){panel(cuff,dp?navy:leather,[[-.272,1.57,.3],[-.229,1.57,.74],[-.18,1.57,.91],[-.144,1.57,.87],[-.11,1.57,.66]])
    for(let j=0;j<(dp?3:8);j++)rib(cuff,dp?blue:edge,-.13-j*.015,1.57,.69,.004,.02)
    for(let i of both)line(dp?sun:brass,range(12,t=>cuff(1.57+i*(.64+.15*sin(3.14*t)),-.11-t*.134,.003)),.0026)
   }
   if(tux){for(let i=0;i<4;i++)stud(...cuff(2.1,-.254+i*.014,.003));loft(W,[[-.289,.049,.055],[-.286,.053,.057],[-.267,.053,.057]])}
  }
  if(manga){for(let i=0;i<5;i++){let y=-.278+i*.029,r=.058+i*.005;loft(i%2?nut:hide,[[y,r-.006,r],[y+.005,r+.004,r+.01],[y+.031,r+.007,r+.013],[y+.037,r,r+.006]],18,1,(x,y,z)=>[x,y+x*s*(i%2?.21:-.16),z])}}
  if(lab){for(let i=0;i<3;i++)line([R,[.55,.147,146],Y][i],range(10,t=>at(1.49+.15*i+.48*sin(t*3),-.2*t,.005)),.004,6)
   metal();g.cylinder([0,-.26,0],[0,-.202,0],.062,.071,22);box(D,s*.065,-.231,0,.013,.022,.039);box(R,s*.079,-.231,0,.002,.006,.027,.001)}
  return
 }
 if(k===6||k===7){
  box(glove,0,-.066,0,.047,.075,.064,.032);ball(glove,0,-.01,0,.052,.049,.055)
  for(let j=0;j<4;j++){let z=(j-1.5)*.032
   line(glove,[[s*.022,-.081,z],[s*.018,-.126,z],[-s*.036,-.129,z],[-s*.051,-.091,z]],[.019,.021,.021,.016],9)
   ball(glove,s*.029,-.111,z,.019,.026,.018)
   if(dp)line(skin,[[-s*.015,-.131,z],[-s*.04,-.129,z],[-s*.052,-.091,z]],[.022,.022,.017],9)
  }
  line(glove,[[-s*.023,-.032,-.034],[-s*.061,-.056,-.05],[-s*.068,-.104,-.018]],[.024,.023,.019],10)
  for(let j=-1;j<=1;j++){let z=j*.04
   line(glove,[[s*.04,-.012,z*.76],[s*.05,-.107,z]],[.01,.017])
   if(glove===skin&&!manga){line(scar,[[s*.054,-.062,z*.86],[s*.065,-.105,z],[s*.058,-.119,z]],[.0008,.0036,.002]);continue}
   if(dp||film||manga)box(dp?blue:manga?nut:leather,s*.05,-.067,z*.935,.011,.042,.016,.006)
   plate(s*.056,-.099,z,.013,.017,.012);box(I,s*.057,-.116,z,.009,.001,.006,.0005)
  }
  return
 }
 if(k===8||k===9){
  let bag=mar||manga,at=shell(pants,[[-.438,0,0],[-.396,bag?.104:.073,bag?.109:.073],[-.35,bag?.113:.084,bag?.118:.096],[-.279,bag?.122:.097,bag?.126:.112],[-.164,bag?.133:.119,.131],[-.088,.118,.127],[-.014,.104,.103],[.057,0,0]])
  if(cut===17)for(let j=0;j<31;j++){let h=j*2.4,y=-.31*(j*.618%1);panel(at,j%2?olive:nut,[[y-.043,h,.04],[y,h+.08,.34],[y+.021,h,.11]],.004)}
  if(cut===15||cut===17){box(pants,s*.116,-.206,0,.032,.076,.083,.014);box(pants,s*.135,-.154,0,.022,.023,.09);stud(s*.16,-.16,0)}
  if(lab||brown){ball(pants,s*.039,-.163,-.044,.082,.157,.087);ball(pants,-s*.03,-.24,-.049,.065,.1,.071);ball(pants,0,-.36,-.047,.059,.059,.05)
   if(lab)hair(at,-.108,.236)
   loft(lab?D:nut,[[-.156,.069,.094],[-.117,.123,.139],[-.052,.121,.124],[.013,.092,.093],[.028,0,0]],24,1,(x,y,z)=>[x,y+s*x*.29,z]);return}
  if(dp||film){panel(at,dp?blue:leather,[[-.342,1.57,.045],[-.279,1.57,.32],[-.164,1.57,.53],[-.088,1.57,.68],[-.014,1.57,.62]])
   if(dp)panel(at,sun,[[-.279,1.57,.075],[-.164,1.57,.11],[-.088,1.57,.16],[-.014,1.57,.04]])
   else for(let i=0;i<9;i++)rib(at,edge,-.106-i*.017,1.57,.46-i*.012,.003,.028)
   for(let i of both)line(dp?navy:brass,range(14,t=>at(1.57+i*(.74-.66*t),-.037-t*.3,.002)),.002)
  }else{
   line(tux?edge:old?[.525,.044,75]:leather,range(15,t=>at(1.57,-.034-.349*t,.001)),tux?.006:.002)
   if(tux||vintage)line(pants,range(12,t=>at(0,-.083-.301*t)),.004)
   if(old){rib(at,edge,-.075,1,.43,.004,.066);stud(...at(.57,-.106,.002),.004)}
   if(demon)for(let j=0;j<10;j++)stud(...at(1.57,-.054-.027*j,.002))
   if(!tux)for(let i=0;i<3;i++)rib(at,pants,-.283-.031*i,2.98,.94,bag?.009:.005,i===1?.043:-.032)
  }
  return
 }
 if(k===12){let c=cut===11?navy:brown?rust:lab?D:pants
  loft(c,[[-.157,0,0],[-.146,.068,.086],[-.102,.167,.129],[-.059,.208,.134],[.006,.193,.122],[.056,.161,.114],[.065,0,0]])
  for(let i of both)ball(c,i*.089,-.052,.066,.102,.092,.083)
  if(old||vintage||tux)line(c,[[.017,0,-.121],[.017,-.059,-.134],[.017,-.099,-.128],[0,-.134,-.095]],.004)
  return
 }
 if(k!==10&&k!==11)return
 if(cut===12){loft(wolf,[[-.403,.069,.107,-.054],[-.36,.069,.119,-.045],[-.255,.054,.064],[-.095,.096,.112],[.04,.093,.087]]);for(let j=0;j<4;j++){let x=.039*(j-1.5);ball(wolf,x,-.377,-.154,.025,.029,.057);line(I,[[x,-.37,-.191],[x,-.401,-.24]],[.014,.001])}for(let j=0;j<20;j++)line(nut,[[.098*sin(j),0,.105*cos(j)],[.12*sin(j),-.128-.052*sin(j*9),.13*cos(j)]],[.041,.002]);return}
 let shoe=brown?rust:cut===11?navy:vintage?hide:leather
 let low=mar||old||vintage||tux||film
 let at=shell(low||lab?pants:shoe,[[-.368,.06,.076],[-.287,low?.086:.056,low?.089:.066],[-.244,mar?.104:low?.081:.06,mar?.107:low?.086:.071],[-.201,mar?.098:.073,mar?.106:.081,.011],[-.116,mar?.114:.092,.099,.018],[-.066,mar?.106:.088,.092,.007],[-.02,mar?.106:.082,.087],[.028,.076,.077],[.068,0,0]])
 if(lab){hair(at,-.043,.202);loft(skin,[[-.407,0,0,-.043],[-.404,.057,.107,-.046],[-.376,.066,.12,-.044],[-.335,.055,.084,-.014],[-.302,.05,.058]],20,.79)
  for(let i=0;i<5;i++)ball(skin,s*(-.049+i*.026),-.387,-.171+i*.009,.019-i*.0014,.019-i*.001,.041-i*.003);return}
 if(brown)loft([.235,.048,39],[[-.167,.084,.096,.016],[-.106,.099,.111,.012],[-.033,.12,.101,.01],[.022,.143,.096,.01],[.026,.135,.091,.01],[.023,.108,.073]],28,1,(x,y,z,h)=>[x,y+abs(sin(h))**5*(y+.16)*.92-.082,z])
 if(dp){box(sun,0,.001,-.079,.073,.082,.032,.02);box([.756,.143,77],0,.009,-.109,.051,.047,.01,.009)
  for(let i=0;i<3;i++)box(sun,0,.032-i*.024,-.12,.045,.009,.004)
  for(let i of both)line(blue,[[i*.078,-.083,-.04],[i*.064,-.159,-.05],[i*.04,-.254,-.047]],.012)
 }
 if(manga){rib(at,teal,-.058,1.57,3.14,.009);rib(at,W,-.075,1.57,3.14,.009)}
 if(demon||dp){for(let j=0;j<3;j++){let y=-.108-j*.071;rib(at,black,y,1.57,3.14,.012);plate(...at(1.57,y,.012),.007,.015,.023);box(I,...at(1.57,y,.019),.002,.01,.017,.001)}}
 if(film)for(let j=0;j<7;j++)rib(at,leather,.017-j*.016,0,1.12,.006)
 if(low){let r=mar?.105:tux?.085:.091
  loft(pants,[[-.337,.062,.076],[-.329,r,r+.012],[-.301,r-.004,r+.005],[-.274,r-.014,r-.008],[-.245,r,r+.007],[-.207,r-.022,r-.017]],20,1,(x,y,z)=>[x,y+z*.178+s*x*.096,z]);line(tux?edge:pants,range(10,t=>at(1.57,-.03-.216*t)),.004)}
 const sole=mar?W:brown?[.206,.044,39]:manga?teal:black
 let foot=shell(shoe,[[-.394,.076,.141,-.063],[-.372,.078,.145,-.065],[-.341,.073,.134,-.059],[-.329,.069,.104,-.029],[-.294,.059,.073],[-.268,.054,.061]],.75)
 loft(sole,[[-.408,0,0,-.062],[-.407,.079,.145,-.062],[-.389,.081,.147,-.062],[-.382,.076,.142,-.062]],24,.72)
 if(mar){rib(foot,black,-.386,0,3.14,.002);panel(foot,W,[[-.385,0,.94],[-.372,0,.94],[-.341,0,.81],[-.331,0,.56]],.004)}
 if(mar||old||vintage||demon||tux){for(let i=0;i<4;i++)rib(foot,mar?W:tux?edge:black,-.338+i*.01,0,.37,mar?.0035:.002,i%2?.008:-.008)}
 if(dp||demon||old||vintage){for(let j=0;j<6;j++)box(black,0,-.402,.046-j*.043,.072,.007,.014,.002);rib(foot,edge,-.356,0,1.23,.003)}
}
