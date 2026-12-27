import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
import {tools,surfaces} from './marineKit'
export {surfaces}
export const schema='u8',local=true,shader=material(surfaces,{},0,{recolor:Object.keys(surfaces),normalScale:.57})
const {sin:S,cos:C,PI,abs,min,max,hypot,atan2,acos,sqrt}=Math,clamp=x=>max(-1,min(1,x))
const ink='#121521',pearl='#fff5e5',gold='#f8be4b',ox='#bc2332',navy='#17263e',serge='#171925'
// A second casting of a role gets a different head, cut and complexion. Body codes
// stay 10 * role; the second ten are additional portraits and cafe wardrobes.
const dye=['', '#595953',serge,navy,'#f0e6d6','#172c4a','#207778','#e1d7ba','#684034','', '',serge,navy,navy,'#afc7ce','#81332b','#f3c265','#b6a28a','#984b35']
const skin=['','#f1b38d','#e5a481','#dc9064','#efae83','#a66649','#efb184','#cf875f','#e5a77e','','','#f3c19e','#9b5d42','#ebae87','#b67253','#eeb78a','#e7a77c','#f0ad7f','#d18c5c']
const hair=['','#a75429','#674733','#4c281b','#34251e','#231d20','#3f251f','#38241c','#837565','','','#988272','#241d1f','#b26031','#251c1b','#a26536','#c07738','#6d6052','#4e3227']
const pants=['','',serge,'#1a253a','#728eaa','#8897ab','','#8a7860','#c1ab88','','',serge,navy,navy,'#495d68','#424952','','#574235','#826446']
function role(i){return i===11?2:i===12||i===13?3:i>13?i-10:i}
export function mesh(m,l,t){build(m,g=>{
 const portrait=Math.floor(t.parade/10),i=portrait===19?6:portrait===20?4:portrait,k=t.parade%10,n=role(i),mom=n===1,nun=n===2,band=n===3,girl=n===6,f=mom||nun||girl,F=skin[i],coat=dye[i],locks=hair[i],slack=pants[i],fine=m.lod<=3
 const {box:B,ball:O,tube:T,rod:L,ring:H,both,iron,cloth,leather}=tools(g)
 // The same two parts are used by Robin in the two bay chapters.
 if(i===0){if(k===6||k===7){L('#e7aa78',[0,0,0],[0,-.405,0],.082,.057);if(k===6)L('#155439',[0,.032,0],[0,-.125,0],.093,.086,cloth);else{L('#154639',[0,-.28,0],[0,-.4,0],.066,.054);O('#10482e',0,-.407,-.047,.064,.055,.147,leather)}}return}
 const paint=(c,s)=>g.surface(s||null,s===cloth?(nun?.34:band?.28:mom?.22:.38):.6).color(c).metalness(s===iron?.72:0).roughness(s===leather?.31:s===iron?.235:s===cloth?(nun?.9:mom?.82:band?.69:.78):.56)
 // Section loft: y, half width, half depth, centre z, pleat depth.
 function form(c,rows,s,folds=0,sides=16){
  paint(c,s);let prev
  for(let [y,x,z,cz=0,w=0] of rows){let ring=[]
   for(let j=0;j<sides;j++){let q=2*PI*j/sides,d=w*(C(q*folds)+.42*S(q*folds*.5));ring.push([(x+d)*S(q),y,cz-(z+d)*C(q)])}
   if(prev)for(let j=0;j<sides;j++){let a=(j+1)%sides;g.quad(prev[j],prev[a],ring[a],ring[j])}
   prev=ring
  }
 }
 const patch=(c,p,s)=>{paint(c,s);for(let j=2;j<p.length;j++)g.tri(p[0],p[j-1],p[j])}
 const trim=(c,path,r=.004)=>T(c,path,r,undefined,6)
 const pip=(x,y,z,r=.01)=>O(gold,x,y,z,r,r,r*.58,iron,8)
 if(k===5){
  // Cornet: turned mouthpiece, three key pistons, crooks and wrapped leadpipe.
  const brass='#efab38',light='#ffe193',nickel='#ece1c6'
  g.save().rotate(-PI/2,0,0)
  paint(brass,iron).lathe([[.006,-.016],[.019,-.013],[.018,.001],[.011,.013],[.008,.047],[.008,.29],[.015,.36],[.02,.407],[.033,.468],[.052,.504],[.078,.53],[.105,.543],[.107,.549]],24)
  paint('#ad5c16',iron).lathe([[.105,.549],[.075,.532],[.042,.495],[.016,.439],[0,.436]],24);g.restore()
  H(light,[0,0,-.548],[0,0,1],.106,.004,iron,24)
  T(brass,[[0,0,-.334],[0,.021,-.393],[0,.01,-.421],[0,-.021,-.433],[0,-.123,-.43],[0,-.142,-.41],[0,-.146,-.384],[0,-.146,-.132],[0,-.129,-.102],[0,-.096,-.094],[0,-.078,-.108],[0,-.072,-.183]],.012,iron)
  T(light,[[-.022,-.02,-.246],[-.022,-.02,-.362],[-.022,-.044,-.383],[-.022,-.064,-.359],[-.022,-.064,-.233]],.009,iron)
  for(let j=0;j<3;j++){let z=-.178-j*.031;L(brass,[0,-.123,z],[0,.016,z],.013,.013,iron);L(nickel,[0,-.131,z],[0,.038,z],.006,.006,iron);L(pearl,[0,.036,z],[0,.043,z],.012,.012);for(let y of [-.117,.015])L(light,[0,y,z],[0,y+.007,z],.015,.015,iron)}
  return
 }
 if(k===1){
  // Jaw, zygoma, orbital recess and forehead change together; front is -z.
  const panic=portrait<19&&i>=4&&i!==11&&i!==12&&i!==13&&i!==18,older=i===8||i===11||i===17,wide=i===2||i===7||i===12||i===15,lip=girl||mom?'#b3423d':older?'#9e5950':'#a95949',brow=locks==='#a75429'?'#71371f':locks
  let jaw=wide?.075:f?.053:.067,cut=f?.94:wide?1.06:1,prev
  let slices=fine?32:20
  paint(F).smooth(.85)
  for(let [y,rx,front,back] of [[-.118,.012,-.073,-.05],[-.111,.032,-.094,-.023],[-.093,jaw*.8,-.101,.024],[-.071,jaw,-.103,.052],[-.052,.077,-.101,.083],[-.034,.085,-.098,.098],[-.016,.088,-.096,.103],[.003,.087,-.093,.106],[.019,.087,-.1,.107],[.031,.088,-.101,.103],[.065,.088,-.092,.09],[.097,.074,-.072,.072],[.119,.045,-.044,.046],[.126,.001,0,.004]]){
   let next=[]
   for(let j=0;j<slices;j++){let a=j*2*PI/slices,c=C(a),x=S(a)*rx*cut,z=(front+back)/2+(front-back)/2*(c>0?c**.63:c)
    if(c>0)z-=max(0,1-abs(y+.022)/.027)*.007*max(0,1-abs(abs(x)-.045)/.039)
    next.push([x,y,z])}
   if(prev)for(let j=0;j<slices;j++){let a=(j+1)%slices;g.quad(prev[j],prev[a],next[a],next[j])}
   prev=next
  }
  g.smooth(.52)
  form(F,[[-.048,.006,.01,-.098],[-.043,.015,.012,-.105],[-.035,.014,.017,-.108],[-.025,.011,.014,-.106],[.006,.01,.009,-.095],[.023,.015,.006,-.095]],null,0,10)
  both(a=>{
   O(F,.012*a,-.04,-.107,.008,.006,.008,null,8)
   if(fine)O('#733932',.009*a,-.044,-.114,.004,.002,.003,null,6)
   if(!nun){O(F,.086*a*cut,-.02,.003,.014,.028,.016,null,10);if(fine)O('#b86c50',.095*a*cut,-.019,.001,.006,.017,.01,null,8)}
   if(girl||mom)O(pearl,.089*a,-.047,-.003,.008,.009,.008,iron,8)
   let x=.034*a,h=panic?.009:band||nun?.005:.007
   // Almond eye whites tucked under curved upper lids; pinprick of sky in the pupil.
   O('#f8ebe0',x,.001,-.089,.018,h,.006,null,12);O(i%3?'#503528':'#375456',x,.001,-.095,.0063,h,.002,null,10);O('#18141a',x,0,-.096,.004,.004,.002,null,8)
   trim(girl||mom?'#402429':'#65362b',[[.016*a,.001,-.094],[.028*a,h+.001,-.095],[.041*a,h,-.091],[.056*a,.002,-.083]],girl||mom?.0027:.0018)
   if(fine){O('#fffef4',x+.002,.003,-.098,.0016,.0016,.001,null,6);trim('#b67158',[[.019*a,0,-.094],[x,-h,-.094],[.051*a,-.004,-.087]],.0012)}
   let y=panic?.031:.021
   T(brow,[[a*.014,y,-.1],[a*.03,y+.002+(a>0?.003:0),-.098],[a*.049,y+.002,-.092],[a*.064,.014,-.079]],[.0023,f?.0039:.0055,.003,.0011],undefined,6)
   if(older){H(i===11?'#b89460':'#472e21',[x,.001,-.108],[0,0,1],.025,i===11?.0016:.0034,iron,16);trim('#69462c',[[a*.059,.008,-.108],[a*.078,.007,-.078],[a*.093,-.002,.013]],.0022)}
  })
  if(older)trim('#9d7d51',[[-.011,.006,-.108],[0,.009,-.11],[.011,.006,-.108]],.0022)
  if(panic){let h=i%2?.012:.017;O('#4a1c1d',0,-.072,-.102,.021,h,.004,null,12);O('#fbe3c9',0,-.069+h*.49,-.105,.017,.003,.002,null,10);trim(lip,[[-.02,-.071,-.103],[-.011,-.072-h,-.104],[0,-.073-h,-.104],[.013,-.071-h,-.104],[.02,-.071,-.103]],.003)}
  else if(band)O(lip,0,-.062,-.104,.023,.008,.01,null,10)
  else{
   trim(lip,[[-.026,-.062,-.1],[-.008,-.062,-.105],[0,-.064,-.105],[.008,-.062,-.105],[.026,-.062,-.1]],f?.0036:.0027)
   T(lip,[[-.025,-.062,-.1],[0,-.07,-.105],[.025,-.062,-.1]],[.001,.005,.001],null,8)
   trim('#70312c',[[-.023,-.063,-.101],[0,-.066,-.108],[.023,-.063,-.101]],.0013)
  }
  if(i===7||i===12||i===17)both(a=>T(locks,[[a*.002,-.051,-.105],[a*.016,-.052,-.104],[a*.033,-.062,-.096]],[.005,.008,.003]))
  if(nun){
   form(pearl,[[.031,.093,.107,-.003],[.058,.101,.109],[.103,.088,.089],[.13,.049,.05],[.135,0,0]],cloth)
   // Coif, padded bandeau, ivory lining and long cloth veil fall away from the face.
   both(a=>{
    T(pearl,[[.086*a,.068,-.033],[.088*a,.01,-.034],[.084*a,-.053,-.028],[.083*a,-.119,0],[.11*a,-.168,.033]],[.029,.026,.029,.039,.057],cloth)
    trim('#efe3d9',[[a*.088,.049,-.054],[a*.089,-.028,-.061],[a*.061,-.101,-.068],[a*.018,-.126,-.075]],.012)
   })
   for(let layer=0;layer<2;layer++){
    paint(layer?serge:'#e3d9cc',cloth).parametric((u,v)=>{let q=(u-.5)*(4.64-.97*v),r=.11+.117*v+.008*C(q*9)*v+.005*layer;return [r*S(q),.074-v*(.52+.052*C(q)+.025*S(q*3)),.006+.135*v+r*C(q)]},30,5)
   }
   form(serge,[[.066,.113,.113],[.091,.111,.108],[.132,.086,.085],[.151,.037,.047],[.154,0,0]],cloth)
  }else{
   form(locks,[[-.081,.061,.042,.066],[-.024,.092,.064,.052],[.034,.094,.091,.027],[.071,.097,.107,.004],[.101,.081,.096,.006],[.136,.038,.048,.002],[.141,0,0]])
   both(a=>{T(locks,[[.073*a,.08,-.046],[.084*a,.043,-.049],[.085*a,.014,-.03],[.084*a,-.026,-.028]],[.027,.018,.012,.005])})
   if(mom||girl){
    const h=mom?.089:.063
    O(locks,0,.094,.026,.119,h,.119,null,20)
    form(locks,[[-.198,.103,.041,.076],[-.169,.139,.058,.073,.009],[-.135,.121,.063,.068,.009],[-.036,.11,.097,.044,.006],[.069,.112,.099,.026,.003]],null,8,28)
    both(a=>T(locks,[[a*.074,.101,-.023],[a*.092,.022,-.019],[a*.098,-.063,.009],[a*.102,-.146,.006],[a*.126,-.176,-.019]],[.031,.026,.027,.034,.019]))
    T(locks,[[.077,.031,-.059],[.061,.086,-.074],[.019,.098,-.086],[-.042,.077,-.087],[-.082,.018,-.055]],[.01,.025,.028,.027,.011],null,14)
    if(fine)for(let j=0;j<6;j++){let y=j*.006,z=-.104+.0012*j;T(mom?'#c16b38':i===6?'#5f3926':'#dd9351',[[.06,.084+y,-.088],[.021,.082+y,z-.007],[-.039,.063+y,z-.004],[-.081,.029+y,-.066]],[.001,.002,.002,.001],undefined,5)}
    if(mom){trim('#643526',[[-.11,.065,-.018],[-.101,.127,-.02],[-.083,.151,-.02],[-.048,.169,-.02],[0,.177,-.02],[.048,.169,-.02],[.083,.151,-.02],[.101,.127,-.02],[.11,.065,-.018]],.007);pip(.103,.105,-.04,.012)}
   }else if(!band&&n!==8){
    T(locks,[[.079,.063,-.041],[.048,.093,-.069],[-.024,.089,-.082],[-.067,.066,-.071],[-.087,.019,-.037]],[.015,.025,.031,.026,.01])
    if(fine)for(let j=0;j<4;j++)trim(older?'#aba297':i===4?'#553c29':'#563528',[[.035,.109,-.072],[-.018,.092+j*.006,-.111+.003*j],[-.055,.078+j*.007,-.094],[-.085,.034,-.048]],.002)
   }
   if(band){
    form(navy,[[.05,.104,.111],[.099,.118,.126],[.147,.139,.143,-.012],[.159,.13,.137,-.013],[.168,.002,.002]],cloth)
    form(ox,[[.056,.109,.118],[.104,.122,.134]],cloth)
    O('#171621',0,.046,-.108,.108,.011,.081,leather,18)
    trim(gold,[[-.11,.07,-.023],[-.079,.056,-.104],[0,.054,-.128],[.079,.056,-.104],[.11,.07,-.023]],.004)
    pip(0,.107,-.14,.022);B(ox,0,.106,-.154,.012,.023,.003,.001)
   }else if(n===8){
    O('#73553b',0,.054,0,.147,.012,.168,cloth)
    form('#957957',[[.055,.109,.118],[.124,.101,.115],[.161,.086,.099],[.143,.04,.07],[.141,.001,.001]],cloth)
    form('#462e25',[[.062,.111,.12],[.09,.108,.12]],leather)
   }
  }
  return
 }
 if(k===0){
  let sx=f?.173:.201,waist=f?.137:.164,hip=f?.18:.17
  L(nun?pearl:F,[0,.447,0],[0,.675,0],f?.059:.069,f?.049:.056)
  form(coat,[[-.084,hip,.118],[-.009,hip+.003,.129],[.087,waist+.009,.114],[.152,waist,.104],[.263,waist+.016,.12,-.004],[.345,sx-.003,.131,f?-.019:-.009],[.411,sx,.116],[.458,sx,.095,.006],[.49,sx-.031,.083],[.519,.089,.074],[.524,.053,.051]],cloth)
  if(nun){
   // Broad starched guimpe folds, contrasting with the matte black scapular.
   form(pearl,[[.391,.143,.15,-.009],[.451,.208,.131],[.479,.208,.121],[.52,.136,.106],[.548,.083,.086],[.622,.076,.07]],cloth)
   both(a=>{patch(pearl,[[0,.366,-.16],[.11*a,.394,-.135],[.184*a,.467,-.083],[.074*a,.5,-.117],[0,.503,-.128]],cloth)})
   form('#0e1119',[[.111,.155,.118],[.147,.152,.113]],cloth)
   return
  }
  if(band){
   form(ox,[[.48,.104,.095],[.531,.082,.078],[.552,.081,.077]],cloth)
   both(a=>{
    B(ox,a*.145,.493,.005,.116,.021,.102,.009,cloth);pip(a*.11,.502,-.041)
    trim(gold,[[a*.082,.48,-.081],[a*.092,.365,-.126],[a*.073,.167,-.102],[a*.074,.052,-.115]],.004)
    for(let j=0;j<5;j++){let y=.394-j*.071;pip(a*.055,y,[-.122,-.139,-.12,-.106,-.112][j],.011)}
   })
   B(ox,.096,.33,-.125,.046,.045,.009,.004);pip(.096,.331,-.131,.012)
   form('#121722',[[.032,.181,.131],[.075,.175,.124]],leather);B(gold,0,.055,-.131,.064,.039,.009,.004,iron)
   return
  }
  if(!f){
   form(slack,[[-.086,.164,.117],[-.032,.179,.134],[.065,.175,.132]],cloth)
   if(n!==8){form('#533b30',[[.044,.18,.138],[.08,.176,.132]],leather);B('#eabb71',0,.061,-.139,.046,.027,.01,.002,iron)}
   if(n===8){patch('#f7ecd8',[[-.079,.49,-.087],[0,.203,-.13],[.079,.49,-.087]],cloth);both(a=>{patch('#895d3d',[[a*.062,.5,-.08],[a*.139,.419,-.097],[a*.088,.396,-.129],[a*.12,.383,-.112],[0,.143,-.114]],cloth);trim('#ac7a54',[[.076*a,.498,-.08],[.043*a,.356,-.144],[0,.143,-.117]])});pip(0,.11,-.116)}
   if(n===5){trim('#d1ac76',[[0,.079,-.135],[0,.212,-.12],[0,.344,-.142],[0,.487,-.091]],.006);both(a=>trim('#e4d5bd',[[.083*a,.484,-.078],[.173*a,.475,-.061],[.208*a,.439,-.046]],.007))}
   if(n===4||n===7){
    for(let j=0;j<5;j++)O(pearl,0,.407-j*.063,[-.123,-.142,-.132,-.117,-.11][j],.006,.006,.004,null,6)
    patch(coat,[[.055,.362,-.14],[.139,.36,-.096],[.137,.279,-.081],[.094,.26,-.111],[.055,.28,-.129]],cloth)
    trim(n===4?'#ccbfa9':'#987453',[[.054,.364,-.142],[.098,.361,-.129],[.14,.36,-.097]],.003)
    if(n===4)B('#72472c',.148,.018,.081,.064,.094,.047,.009,leather)
   }
  }else{
   form(mom?'#4b4035':pearl,[[.09,.151,.116],[.113,.149,.115]],mom?leather:cloth)
   B(gold,0,.102,-.117,.042,.024,.008,.004,iron)
   if(mom)both(a=>trim('#766c5c',[[a*.112,.485,-.066],[a*.116,.39,-.101],[a*.122,.32,-.11],[a*.104,.199,-.083],[a*.112,.122,-.079]],.002))
   if(girl)for(let j=0;j<4;j++)O(pearl,0,.379-j*.06,[-.142,-.149,-.127,-.117][j],.008,.008,.005,null,8)
  }
  let cc=mom||girl||n===8?pearl:coat
  form(cc,[[.485,.107,.094],[.53,.072,.075],[.55,.069,.071]],cloth)
  both(a=>patch(cc,[[a*.003,.492,-.104],[a*.067,.432,-.114],[a*.106,.484,-.076],[a*.072,.536,-.064]],cloth))
  if(n===8){B('#952c2b',0,.473,-.107,.034,.036,.026,.006);T('#952c2b',[[0,.472,-.108],[0,.335,-.151],[0,.214,-.13]],[.012,.019,.023],cloth)}
  return
 }
 if(k===9){
  if(nun){
   form(serge,[[-.821,.284,.298,.017,.018],[-.762,.281,.285,.017,.018],[-.515,.244,.244,.012,.016],[-.19,.194,.17,.006,.009],[.034,.174,.139,0,.004],[.119,.154,.119]],cloth,10,42)
   patch('#11141f',[[-.113,.094,-.107],[.113,.094,-.107],[.123,-.275,-.181],[.146,-.747,-.288],[-.146,-.747,-.288],[-.123,-.275,-.181]],cloth)
   let beads=[[.127,.107,-.092],[.181,-.13,-.094],[.224,-.32,-.107]];trim('#6e5033',beads,.004)
   if(fine)for(let j=0;j<17;j++)O('#87613b',.13+j*.0058,.099-j*.025,-.098,.007,.008,.007,iron,6)
   B('#c5ac80',.224,-.38,-.107,.014,.121,.011,.002,iron);B('#e4c794',.224,-.363,-.107,.08,.013,.011,.002,iron)
  }else{
   if(mom){
    form(coat,[[-.435,.223,.282,-.017,.006],[-.404,.221,.273,-.016,.006],[-.225,.207,.211,-.018,.005],[-.084,.197,.156,.004,.003],[.023,.182,.136],[.092,.15,.115]],cloth,8,32)
   }else{
    // Box pleat waistband. The two flared panels below ride separate thighs.
    form(coat,[[-.073,.194,.152,0,.004],[-.013,.192,.14,0,.004],[.091,.151,.116]],cloth,8,28)
   }
  }
  return
 }
 if(k===2||k===7){
  const a=k===7?1:-1
  if(nun){
   // Hands tucked into opposite sleeves, elbows relaxed away from the ribs.
   T(serge,[[0,.046,0],[a*.034,-.071,0],[a*.05,-.229,-.056],[a*.027,-.254,-.116],[-a*.077,-.254,-.179],[-a*.165,-.232+a*.013,-.19]],[.053,.089,.084,.093,.105,.103],cloth,14)
   O(serge,-a*.16,-.232+a*.013,-.189,.052,.097,.096,cloth,12)
   L('#0c101b',[-a*.103,-.251,-.184],[-a*.127,-.246,-.187],.108,.108,cloth)
   return
  }
  if(band){
   T(navy,[[0,.039,0],[a*.036,-.015,-.038],[a*.069,-.081,-.144],[a*.059,-.122,-.244],[a*.032,-.103,-.27],[-a*.037,-.006,-.299],[-a*.129,.094,-.312]],[.044,.079,.064,.061,.063,.056,.044],cloth,12)
   L(ox,[-a*.089,.054,-.306],[-a*.132,.097,-.314],.056,.049,cloth)
   L(gold,[-a*.088,.052,-.306],[-a*.099,.063,-.308],.057,.055,iron)
   let y=a>0?.198:.135
   T(pearl,[[-a*.114,.083,-.312],[-a*.143,y-.039,-.322],[-a*.167,y,-.334]],[.04,.043,.042],cloth)
   for(let j=0;j<4;j++){let z=-.304-j*.023;T(pearl,[[-a*.159,y-.016,z],[-a*.175,y+.029,z],[-a*.208,y+.027,z],[-a*.216,y+.008,z]],[.012,.011,.01,.008],null,6)}
   return
  }
  let c=mom?pearl:coat
  if(girl){form(c,[[-.144,.066,.069],[-.016,.068,.068],[.035,.047,.054],[.057,.004,.004]],cloth);L(F,[0,-.118,0],[0,-.296,0],.048,.039);O(F,0,-.293,0,.04,.041,.044,null,10)}
  else form(c,[[-.325,.04,.04],[-.294,.055,.056],[-.272,.059,.062],[-.247,.053,.052],[-.206,.058,.059],[-.086,.064,.067],[-.009,.07,.075],[.029,.058,.058],[.054,.032,.036],[.059,.002,.002]],cloth)
  return
 }
 if(k===8){
  let c=mom?pearl:coat,short=mom||n===7,end=short?-.159:-.251
  if(!girl){
   form(c,[[end,.044,.046],[end+.038,.047,.05],[end+.05,.054,.056],[-.085,.061,.057],[-.034,.058,.057],[.016,.054,.054],[.04,.034,.034],[.047,0,0]],cloth)
   form(n===8?pearl:c,[[end-.014,.047,.049],[end+.024,.05,.052]],cloth)
  }
  if(short||girl)form(F,[[-.287,.026,.031],[-.227,.03,.036],[-.144,.038,.042],[-.069,.046,.047],[.01,.039,.041]])
  let y=mom?-.331:-.317
  O(F,0,-.278,0,.029,.041,.031,null,10)
  if(mom){
   O(F,0,y,-.024,.047,.045,.023,null,10)
   for(let j=0;j<4;j++){let x=(j-1.5)*.021;T(F,[[x,y,-.031],[x,y-.031,-.024],[x,y-.038,.007],[x,y-.021,.032]],[.011,.011,.01,.008],null,6)}
   O(F,.037,y+.024,.009,.016,.018,.032,null,8);H(gold,[-.01,y-.03,-.023],[0,1,-1],.011,.002,iron,8)
  }else{
   O(F,0,y,0,.033,.052,.043,null,10)
   O(F,0,y-.003,-.037,.025,.037,.015,null,8)
   for(let j=0;j<4;j++){let z=(j-1.5)*.019,h=j===3?.052:.069;T(F,[[0,y-.021,z],[0,y-h,z-.006],[0,y-h-.012,z-.02]],[.012,.011,.008],null,6)}
  }
  return
 }
 if(k===3||k===4){
  let bare=f&&!nun,c=bare?F:slack
  if(k===3){
   if(mom){form(F,[[-.451,.025,.03],[-.428,.052,.053],[-.406,.054,.056],[-.32,.046,.048]]);return}
   if(girl){
    form(coat,[[-.322,.133,.15,0,.006],[-.291,.131,.144,0,.006],[-.108,.107,.128,0,.004],[.017,.096,.124],[.065,.078,.078]],cloth,6,24)
    form(pearl,[[-.325,.141,.158],[-.306,.14,.157]],cloth,0,24)
    form(F,[[-.454,.025,.029],[-.427,.055,.059],[-.409,.062,.065],[-.361,.061,.068],[-.229,.074,.08]])
    return
   }
   form(c,[[-.454,.025,.029],[-.427,.055,.059],[-.409,.062,.065],[-.361,.061,.068],[-.237,.074,.08],[-.089,.088,.103],[.018,.086,.104],[.062,.051,.069]],bare?null:cloth)
   if(band)both(a=>trim(ox,[[a*.081,0,0],[a*.079,-.19,0],[a*.061,-.41,0]],.006))
  }else if(bare)form(F,[[-.414,.032,.037],[-.37,.031,.032],[-.301,.036,.038,.007],[-.169,.055,.059,.018],[-.106,.056,.056,.018],[-.049,.048,.052,.01],[.004,.052,.055]])
  else{
   form(c,[[-.397,.063,.072],[-.369,.069,.078],[-.334,.061,.065],[-.309,.067,.069],[-.211,.065,.069,.01],[-.123,.068,.073,.01],[-.051,.062,.068],[.006,.063,.065]],cloth)
   if(band)both(a=>trim(ox,[[a*.061,0,0],[a*.066,-.185,.01],[a*.067,-.38,0]],.005))
  }
  return
 }
 if(k===6){
  const c=mom?'#613c2d':girl?'#272f38':n===7||n===8?'#503327':ink
  if(f&&!nun)g.save().scale(.79,1,.87)
  O(c,0,-.032,-.064,.061,.039,.133,leather,12);O(c,0,-.013,-.009,.057,.061,.071,leather,12)
  O('#231b1a',0,-.069,-.083,.062,.011,.118,leather,12);B('#291f1b',0,-.064,.021,.092,.033,.077,.008,leather)
  if(f&&!nun)B(gold,0,.003,-.116,.052,.01,.02,.003,iron)
  if(f&&!nun)g.restore()
  else if(fine)for(let j=0;j<3;j++)trim('#675951',[[-.03,.018-j*.006,-.069-j*.013],[0,.032-j*.009,-.069-j*.013],[.03,.018-j*.006,-.069-j*.013]],.002)
 }
})}

export function patron(s,n){
 const cast=s.pierCasting??(s.pierCasting=new Uint8Array(9))
 const idx=cast[n]++,mom=n===1,nun=n===2,band=n===3,runner=n>=4,dress=mom||nun||n===6
 const look=nun?idx%2?11:2:band?[3,12,13,3,13,12][idx%6]:runner&&idx%2?n+10:n
 const part=(k,parent,x,y,z,id=n)=>s.add({at:[parent,x,y,z],parade:10*id+k,rotation:[0,0,0]})
 const b=part(0,68,0,-45,0,runner?look:n),head=part(1,b,0,band?.724:nun&&idx%2?.691:.707,0,look),skirt=dress?part(9,b,0,0,0,look):null
 const limbs=[-1,1].map(a=>{
  let thigh=part(3,b,.088*a,0,0,runner?look:n),shin=part(4,thigh,0,-.411,0,runner?look:n),foot=part(6,shin,0,-.411,0,runner?look:n)
  let arm=part((band||nun)&&a>0?7:2,b,a*(mom||nun||n===6?.18:.204),.456,0,runner?look:n)
  return {a,thigh,shin,foot,arm,elbow:nun||band?null:part(8,arm,0,-.29,0,look)}
 })
 // Travel drives a full left/right step. The route still owns world position and yaw.
 let px,pz,last=time.now,phase=idx*.91+n*.24,walk=0,glance=0,first=true
 return (x,y,z,r,t,w,sit=false)=>{
  // The pier supplies six world-space horns. Don't draw a second bell in each one.
  if(first&&band&&!s.horns?.[idx])part(5,b,0,.67,-.13)
  if(first&&sit)head.parade=n===6?191:201
  first=false
  const d=px===undefined?0:hypot(x-px,z-pz),dt=max(.001,min(.08,time.now-last));last=time.now;px=x;pz=z
  const stride=mom?.56:nun?.365:band?.637:.957
  if(d<1.5)phase+=d*PI/stride
  const effort=sit?0:min(1,abs(w)/(runner?.8:nun?.26:band?.55:.38))
  walk+=(min(1,d/(dt*.52))*effort-walk)*min(1,dt*11)
  const wave=S(phase)*walk,step=C(phase)*walk,beat=C(2*phase),breath=S(t*(sit?2.1:runner?.31:nun?.47:.38)+idx)
  const rise=band?.89:sit?.89:nun?.889-.011*walk*(1+beat):runner?.89-(.068+.027*C(2*phase-2.136))*walk:mom?.893-.022*walk*(1+beat):.89
  let lean=band||mom?0:sit?-.075+.039*breath:nun?-.021:-.06-.173*walk-.019*beat*walk
  b.at=[68,x,y+rise,z];b.rotation=[lean,r,band||mom?0:nun?.015*wave:.04*wave]
  if(!band&&!sit){
   let dx=mainCamera.at.x-x,dz=mainCamera.at.z-z,near=max(0,1-hypot(dx,dz)/10)
   let target=clamp(atan2(S(r)*dz-C(r)*dx,-C(r)*dz-S(r)*dx))
   glance+=(near*target-glance)*min(1,dt*4)
  }
  head.rotation=band?[.009*breath,.022*wave,.018*step]:mom?[-.22+.075*breath+.16*abs(glance),.17*S(.33*t)+1.26*glance,.046*breath]:nun?[-.096+.039*breath,(idx%2?-1:1)*(.21+.18*S(t*.34))+.52*glance,.025*breath]:sit?[.018+.055*breath,.134*S(t*1.5+idx),.06*breath]:[-lean+.043*beat+.033*breath,.32*S(t*.38+idx)+.91*glance,.055*wave]
  if(skirt)skirt.rotation.x=sit?1.435:nun?.052*step:mom?.075*walk:-lean*.28
  for(const {a,thigh,shin,foot,arm,elbow} of limbs){
   let u=((phase/PI+(a>0?1:0))%2),stance=runner?.68:1,progress=max(0,(u-stance)/(2-stance)),swing=S(PI*progress)
   let forward=(u<stance?.5*stance-u:stance*(progress*progress*(3-2*progress)-.5)-.19*S(2*PI*progress))*stride*walk
   let lift=swing*swing*(runner?.31:nun?.062:mom?.068:.11)*walk
   let down=rise-.08-lift,bend=acos(clamp(hypot(down,forward)/.822)),pitch=atan2(forward,down)+bend
   if(mom)skirt.rotation.x+=.31*pitch
   if(band)thigh.at.y=-.053*step*step
   thigh.rotation.x=sit?1.46:pitch-lean;shin.rotation.x=sit?-1.42:-2*bend;foot.rotation.x=sit?0:-pitch+2*bend-swing*(runner?.86:.41)*walk
   if(nun||band)continue
   if(mom){
    // Solve both grips against the pram's horizontal rail, 45 cm in front.
    let dy=rise+.456-1.03,l=hypot(dy,.45)
    arm.rotation.x=atan2(.45,dy)-acos(clamp((l*l+.29*.29-.331*.331)/(.58*l)))
    elbow.rotation.x=acos(clamp((l*l-.29*.29-.331*.331)/(.58*.331)))
   }else{
    let drive=a*step,flail=.5+.5*S(t*.42+n+a)
    arm.rotation=sit?[.23+.04*breath,0,.12*a]:[-.1+.77*drive+.12*flail,-a*(.17+.22*walk),a*(.14+walk*(.15+.31*flail))]
    elbow.rotation.x=sit?.84+.05*breath:.37+walk*(.84+.53*flail)+.18*drive
   }
  }
 }
}
