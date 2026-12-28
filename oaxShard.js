// Oaxaca in the orrery. The tags are local to this opaque miniature:
// .1 eagle, .2 dust, .3 picado, .4 panga, .5 swell, .6 bulbs, .7 sea, .8 stone.
export const breeze=`if(miniature(k)==10.||miniature(k)==1010.){
 var p=v.at;let t=camera.time;let id=v.color.a;
 if(id<.15){let a=t*.84;let q=p.xz-vec2f(.66,-.56);let bank=sin(a)*.18;let wing=abs(q.x)*sin(a*8.)*.36;
  p=vec3f(.66+cos(a)*(.49+q.x)-sin(a)*q.y,p.y+sin(a*2.)*.062+bank*q.x+wing,-.56+sin(a)*(.49+q.x)+cos(a)*q.y);
 }else if(id<.25){p.y+=.13*sin(1.3*t+13.*p.x);p.x+=.24*sin(.6*t+4.*p.z);}
 else if(id<.35){p.z+=.036*sin(p.x*11.+t*3.3)*smoothstep(.69,.85,p.z+1.2);p.y+=.012*sin(p.x*7.+t*3.3);}
 else if(id<.45){p.y+=.019*sin(t*2.1+4.*p.x);p.x+=.063*sin(t*.99);}
 else if(id<.55){p.x+=.04*sin(t*1.5+17.*p.z);p.y+=.004*sin(t*3.1+11.*p.x);}
 c.at=toWorld(p+vec3f(0.,.028*sin(t*1.33),0.),k);
}`
export const glaze=`if(miniature(c.thing)==10.||miniature(c.thing)==1010.){
 let id=c.color.a;let p=c.local/max(size_y(c.thing),.001);let t=camera.time;
 let key=saturate(dot(c.normal,normalize(vec3f(-.54,.84,.57))));let rim=1.-saturate(abs(dot(c.normal,normalize(camera.at-c.at))));
 var bleed=0.;if(ringBleeds_count()>0u){let a=ringBleeds_k(0u);bleed=astral_power(a)*select(0.,1.,astral_bleed(a)==10.);}
 if(id>.65&&id<.75){
  let w=sin(86.*p.z+2.3*sin(p.x*15.+t*2.)+t*2.4)*.5+sin(149.*p.z-t*3.1+p.x*12.)*.5;
  let foam=pow(saturate(w),6.);let reef=1.-smoothstep(1.,1.51,length(p.xz));
  s.emissive+=vec3f(.006,.43,.51)*(.29+.85*reef+.16*w)+vec3f(.61,1.,1.1)*foam*saturate(c.normal.y);
 }else if(id>.55&&id<.65){s.emissive*=.86+.42*sin(6.*t+p.x*33.);}
 else if(id>.75&&id<.85){let l=sin(84.*p.y+sin(p.z*14.+p.x*5.)*1.59);s.color*=.98+.065*l;s.emissive+=s.color*vec3f(.64,.38,.095)*key;}
 else if(id>.15&&id<.25){s.emissive*=.48+.48*sin(t*2.6+p.x*42.);}
 let bounce=exp(-6.*distance(p,vec3f(.452,.52,.41)));
 s.emissive+=s.color*(vec3f(.68,.46,.22)*key+vec3f(.17,.42,.56)*rim*rim+vec3f(1.05,.56,.16)*bleed+vec3f(1.25,.86,.41)*bounce);
}`
export function shard(g,far,r){
 const {PI,sin,cos,sqrt,abs}=Math,T=PI*2,jet='#261c2f',oak='#672f1a',tile='#bd3925',sangre='#9a2720',bright='#ed2c26',gold='#ffb326',light='#fff6cf',cream='#f9e1ad',och='#dd8b42',sea='#00849a',aqua='#53f2e5',jade='#08736c',cobalt='#14468b',navy='#122741',fern='#2b603c',green='#62a051',slate='#53685f',sand='#f6c374'
 const colors=[bright,gold,'#f8127d','#039eab','#702ba1','#6fc342']
 function c(t,e=.21,m=0){g.color(t).emissive(t,e).metalness(m).roughness(m?.36:.69)}
 function b(x,y,z,w,h,d,k=0){g.box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2],far?0:k)}
 function p(x,y,z,u,h,v=u,n=10){g.cylinder([x,y,z],[x,y+h,z],u,v,far?Math.min(8,n):n)}
 function line(a,b,w,v=w){g.cylinder(a,b,w,v,far?4:6)}
 function ball(x,y,z,u,v=u,w=u,n=9){g.sphere([x,y,z],[u,v,w],far?5:n)}
 function set(x,y,z,a,fn){g.save().translate(x,y,z).rotate(0,a,0);fn();g.restore()}
 function arch(x,y,z,w,h){b(x,y,z,w,h-w*.5,.021);g.cylinder([x,y+h-w*.5,z-.011],[x,y+h-w*.5,z+.011],w*.5,w*.5,far?7:14)}
 function ridge(x,z,y,w,d,col){c(col);for(let s of [-1,1]){g.save().translate(x,y,z).rotate(s*.38,0,0);b(0,0,s*d*.25,w,.033,d*.56);g.restore()}c('#e47b43');line([x-w*.5,y+.025,z],[x+w*.5,y+.025,z],.017)}
 function cross(x,y,z,v){c(jet);b(x,y,z,.013,v,.013);b(x,y+.64*v,z,v*.54,.013,.013);c(gold,.48);ball(x,y+v,z,.011)}
 // A broken slice of volcanic glass, light blue fractures in its shadow.
 g.flat();for(let i=0;i<(far?22:51);i++){
  let d=sqrt(i/(far?22:51))*1.26,a=i*2.39996,x=d*sin(a),z=d*cos(a),l=.26+(1.48-d)*(.29+.68*r())
  c(['#193653','#102643','#22516c','#204165','#183459','#116675'][i%6],.22);p(x,-l,z,.021+r()*.062,l-.075,.27+r()*.15,5)
  if(i%3===1){c('#287690');line([x,-.23,z],[x*.95,-.9*l,z*.95],.15,.017)}
 }
 c('#063654');p(0,-.264,0,1.19,.181,1.525,39);c('#08617d');p(0,-.104,0,1.512,.095,1.537,40)
 g.opacity(.7);c(sea,.19,.15);p(0,-.015,0,1.538,.032,1.538,56);g.opacity(1)
 // Beach and shoal follow a scalloped asymmetric loop, not the water rim.
 const outline=[[-1.38,-.23],[-1.21,-.61],[-.87,-.99],[-.47,-.97],[-.12,-1.21],[.41,-1.09],[.76,-1.12],[1.1,-.76],[1.32,-.55],[1.4,-.14],[1.26,.23],[1.31,.51],[.98,.85],[.76,.87],[.57,1.06],[.13,1.095],[-.07,1.017],[-.37,.96],[-.485,.713],[-.698,.699],[-.922,.81],[-1.15,.61],[-1.14,.431],[-1.32,.397],[-1.38,.17]]
 function terra(s,t,y,Y,col,cap=false){for(let i=0;i<outline.length;i++){
  let [x,z]=outline[i],[u,v]=outline[(i+1)%outline.length],A=[x*s,y,z*s],B=[u*s,y,v*s],C=[u*t,Y,v*t],D=[x*t,Y,z*t];c(col);g.quad(A,B,C,D);if(cap)g.tri([0,Y,0],D,C)
 }}
 terra(1.057,1.029,.018,.023,'#37cabb');terra(1.022,1.012,.023,.024,'#d7ffff');terra(1.014,.97,.021,.075,'#ffdb94');terra(.97,.946,.074,.128,'#be6236');terra(.946,.935,.127,.149,sand,true)
 if(!far){g.opacity(.49);for(let i=0;i<130;i++){let a=r()*T,d=1.23+.25*r(),x=sin(a)*d,z=cos(a)*d;if(z<.41&&d<1.36)continue;c(i%4?aqua:light,i%4?.31:.98);b(x,.024,z,.032+r()*.065,.005,.006+r()*.007)}g.opacity(1)}
 // The cliff uses a bundle of stratified flutes, full-height core, ledges and nest.
 g.opacity(.8)
 for(let i=0;i<11;i++){let x=-1.03+i*.198,z=-.67+r()*.23,y=.28+r()*.39;c(i%2?'#ad4031':'#ad4c26');p(x,.11,z,.248,y-.11,.151,6);c('#f0873d');p(x,y,z,.165,.038,.142,6)}
 function spire(x,z,h,u){let y=.08;let bands=['#87201c','#a63819','#802321','#ba472c','#d77837','#9f462c','#e59448','#ffd991'];for(let i=0;i<8;i++){let end=.08+(h-.08)*[.18,.35,.39,.54,.67,.715,.9,1][i],v=u*(i%2?.89:.98);c(bands[i],.123);p(x,y,z,u,end-y+.003,v,7);u=i===2||i===5?v*1.12:v;y=end}}
 spire(.66,-.56,1.565,.311)
 for(let i=0;i<(far?5:13);i++){let a=T*i/(far?5:13),d=.216+r()*.174;spire(.66+d*sin(a),-.56+d*cos(a),.79+r()*.62,.094+r()*.086)}
 g.opacity(1)
 if(!far){for(let k=0;k<5;k++){let a=k%2?1:-1,y=.728+k*.157,w=.308-k*.022,z=-.094-k*.037;let A=[.66-a*w,y,z],D=[.66+a*w,y+.15,z-.018];c('#955130');line(A,D,.038);c('#ffd680');line([A[0],y+.029,A[2]],[D[0],D[1]+.029,D[2]],.026);c(jet);p(A[0],y+.038,A[2],.006,.113);c(bright,.49);g.tri([A[0],y+.156,A[2]],[A[0],y+.103,A[2]],[A[0]+.081,y+.131,A[2]])}}
 c(oak);p(.66,1.566,-.56,.083,.057,.135);for(let k=0;k<2;k++){c(k?och:oak);g.torus([.66,1.607+.027*k,-.56],[0,1,0],.128,.019,14)}c(light,.56);ball(.66,1.679,-.56,.053,.072,.053)
 // Hillside monastery; a garden wall and stepped path descend to the shore.
 const churchX=-.671,churchY=.372
 c('#a35536');p(churchX,.136,.033,.649,.162,.572,12);c('#e89649');p(churchX,.298,.033,.59,.051,.553,12);c('#f8ca7c');p(churchX,.349,.033,.552,.024,.535,12)
 set(churchX,churchY,.154,.112,()=>{
  c(och);b(0,0,-.187,.801,.431,.719,.012);ridge(0,-.228,.543,.58,.65,tile)
  c('#dbb686');b(0,0,.132,.503,.558,.162,.013);c(cream);g.tri([-.27,.546,.215],[.27,.546,.215],[0,.71,.215]);c(oak);for(let j of [-1,1])line([j*.28,.543,.225],[0,.699,.225],.017)
  c(cream);arch(0,0,.229,.221,.327);c('#402320');arch(0,.003,.246,.151,.294);c('#fff6d2');b(0,.325,.233,.204,.185,.055);c(oak);arch(0,.349,.265,.106,.141);c('#b57839');b(0,.29,.231,.256,.027,.093);b(0,.508,.225,.243,.023,.091);cross(0,.691,.236,.15)
  for(let x of [-.328,.328]){
   c('#f0d49c');b(x,0,.164,.216,.528,.247,.009);c(sangre);b(x,.528,.164,.222,.28,.245,.008);c(cream);b(x,.502,.164,.247,.029,.266);b(x,.779,.164,.253,.031,.28)
   c('#4b2022');arch(x,.544,.291,.118,.188);c(gold,.53,.4);p(x,.596,.31,.04,.072,.021);c(och,.41);ball(x,.584,.31,.014)
   c('#85764a',.34,.39);ball(x,.809,.164,.116,.114,.115,13);c(gold,.46,.35);p(x,.894,.164,.051,.064,.03);cross(x,.949,.164,.145)
   if(!far){for(let j of [-1,1]){c(light);p(x+.092*j,.52,.295,.017,.277,.011,6);p(x+.092*j,.81,.274,.022,.053,.003);b(x+j*.095,.472,.293,.021,.035,.016)}c('#c99b65');for(let k=0;k<6;k++)b(x,.08*k+.041,.289,.209,.007,.009)}
  }
  for(let k=0;k<6;k++){c(k%2?cream:'#d6a771');b(0,k*.036-.214,.605-k*.061,.3+.028*(6-k),.041,.078)}
 })
 function cypress(x,z,h){c('#123d2e');ball(x,h*.48+.16,z,.079,h*.46,.088);c(fern);p(x,.16+.53*h,z,.079,h*.52,.007,7)}
 cypress(-1.12,.247,.715);cypress(-1.196,.124,.63);cypress(-.191,.24,.62)
 // Tiered arena with the roof cut away: ropes, four corners, gold luchador
 // crest, two banks of lit lamps and a letter-by-letter porcelain marquee.
 set(.423,.147,.403,-.118,()=>{
  c(sangre);p(0,0,0,.557,.294,.55,14);c(cream);p(0,.293,0,.56,.029,.559,14);c('#213454');p(0,.32,0,.512,.023,.513,14)
  for(let k=0;k<3;k++){let d=.39+k*.07;for(let i=0;i<12;i++){let a=1.32+i*.331;set(sin(a)*d,.326+k*.053,cos(a)*d,a,()=>{c(k%2?cobalt:bright);b(0,0,0,d*.351,.076,.084);if(!far)for(let j of [-.051,0,.051]){c(r()>.55?gold:cream);ball(j,.086,0,.017,.022,.017,5)}})}}
  c(jet);b(0,.341,.016,.563,.073,.53);c('#31a6d4',.34);b(0,.41,.016,.564,.028,.54);c(light,.52);g.torus([0,.44,.015],[0,1,0],.117,.009,22)
  for(let i=0;i<4;i++)set(0,.437,.016,PI*i/2,()=>{c(i%2?bright:cobalt);b(.255,0,.255,.041,.197,.041);for(let k=0;k<3;k++){c([bright,light,'#133ebb'][k],.43);b(0,.041+.055*k,.255,.524,.013,.012)}c(gold,.92);ball(.255,.193,.255,.022)})
  for(let u of [-1,1]){
   c(och);b(u*.393,.014,.328,.164,.28,.173);c(cream);b(u*.397,.29,.336,.19,.036,.2);c(jet);b(u*.394,.08,.421,.103,.118,.02);c(jade);b(u*.393,.204,.448,.178,.039,.095)
   c(navy);line([u*.483,.263,-.147],[u*.445,.746,-.113],.017);b(u*.445,.728,-.11,.201,.096,.039)
   g.opacity(.6);c('#fff2bb',1.83);for(let j of [-1,0,1])for(let k=0;k<2;k++)b(u*.445+.057*j,.739+k*.04,-.085,.043,.031,.022);g.opacity(1)
  }
  c('#e4a346');b(0,0,.463,.687,.294,.175,.009);for(let u=-1;u<=1;u++){c(jet);arch(.203*u,0,.561,.136,.18);c(cream);b(.203*u,.112,.574,.154,.016,.021)}
  c(gold,.59,.31);b(0,.18,.561,.71,.177,.06,.014);c('#962038');b(0,.197,.588,.676,.145,.034)
  if(!far){let letters=['44447','55557','74447','55755','25755'];c('#fff4b9',.97);for(let j=0;j<5;j++)for(let k=0;k<5;k++)for(let u=0;u<3;u++)if(letters[j][k]&(1<<u))b((j-2)*.087+(1-u)*.021,.218+(4-k)*.0205,.61,.02,.021,.012)}
  for(let u of [-1,1])for(let j=0;j<3;j++){g.opacity(.6);c('#ffe87e',1.17);ball(u*.286,.219+.046*j,.62,.012);g.opacity(1)}
 })
 // Mandarins and cerulean houses stack over the bluffs. Slender cactus arms
 // separate the little roofs from the mountains behind them.
 function cactus(x,y,z,h){c('#147153');p(x,y,z,.035,h,.03,7);ball(x,y+h,z,.03);for(let u of [-1,1]){let Y=y+h*(u<0?.34:.52);line([x,Y,z],[x+u*.073,Y+.03,z],.02);p(x+u*.073,Y+.024,z,.022,h*.29,.017,6)}}
 for(let [x,z,h,col] of [[-1.01,.526,.17,jade],[-.863,.567,.211,'#ee8750'],[-.386,.707,.14,'#fbb52b'],[-.23,.727,.199,jade],[.979,.437,.231,tile],[1.108,.297,.18,'#e7a43d'],[1.014,.088,.29,jade],[-.064,-.15,.403,bright],[.081,-.226,.499,gold]]){
  c(col);b(x,.139,z,.16,h,.133,.005);c(cream);b(x,.14+h,z,.175,.022,.159);c('#28344a');b(x,.147,z+.068,.046,.088,.01);if(!far){for(let s of [-1,1]){c(gold,.85);b(x+s*.046,.132+h-.046,z+.069,.026,.031,.012)}ridge(x,z,.192+h,.19,.168,tile)}
 }
 cactus(-1.27,.129,-.08,.322);cactus(1.164,.135,-.102,.46);cactus(-.109,.149,.498,.237)
 if(far)return
 // Fishing cove: timber jetty and red panga with yellow gunwale.
 c(oak);for(let i=0;i<13;i++){b(-.598,.079,.718+i*.044,.149,.021,.04);if(i%4===0)for(let u of [-1,1])p(-.598+u*.061,.02,.718+i*.044,.013,.104)}
 for(let i=0;i<3;i++){c('#996a37');b(-.668+i*.061,.087,.71,.057,.081,.098)}
 g.opacity(.4);set(-.286,.057,1.197,-.194,()=>{c(tile);ball(0,0,0,.209,.069,.082);c(cream);ball(0,.037,0,.207,.055,.083);c(jade);ball(0,.068,0,.179,.027,.056);c(oak);p(.032,.08,0,.007,.244);c(light,.35);g.tri([.024,.104,0],[.024,.309,0],[-.129,.118,0]);c(bright);g.tri([.033,.278,0],[.141,.283,0],[.033,.321,0])});g.opacity(1)
 for(let i=0;i<12;i++){let a=i*2.4;let x=-.689+.295*sin(a),z=.775+.073*cos(a);if(abs(x+.59)<.073)continue;c(i%2?'#427456':'#217657');for(let u=0;u<6;u++){let j=1.04*u;g.tri([x-.02,.095,z],[x+.02,.095,z],[x+.065*sin(j),.188+.045*r(),z+.071*cos(j)])}}
 // Bunting is suspended behind both main silhouettes, never over the doors.
 for(let s of [-1,1]){c(oak);p(.29+s*.535,.214,-.304,.012,1.013,.009);c(gold,.92);ball(.29+s*.535,1.235,-.304,.025)}
 g.opacity(.3);for(let i=0;i<13;i++){let x=-.245+i*.0823,y=1.21-.212*sin(i*PI/13),Y=1.21-.212*sin((i+1)*PI/13);c(oak);line([x,y,-.304],[x+.083,Y,-.304],.006);c(colors[i%6],.53);let v=.5*(y+Y);b(x+.041,v-.081,-.3,.074,.079,.009);for(let k=0;k<3;k++)b(x+.017+.024*k,v-.094,-.3,.016,.019,.01);c(light,.7);b(x+.04,v-.054,-.293,.018,.025,.009)}g.opacity(1)
 // A banking golden eagle: hooked beak, splayed dark primaries, fan tail.
 g.opacity(.1);set(.66,1.866,-.56,0,()=>{g.scale(1.15,1.35,1.35);
  c('#65331b');ball(0,0,0,.048,.049,.121);c('#cd7d19',.56);ball(0,.022,.084,.045,.045,.061);c('#ffc834',1.12);line([0,.022,.131],[0,.006,.172],.023,.003)
  for(let j of [-1,1]){c('#351a10');g.quad([0,0,.058],[.267*j,.089,.046],[.246*j,.064,-.062],[.024*j,0,-.079]);c('#ffc649',1.65);g.quad([0,.01,.07],[j*.26,.097,.063],[j*.239,.078,-.014],[0,.013,-.014]);for(let k=0;k<5;k++){c(k%2?'#301710':'#5d280e');g.tri([j*.194,.069,.056-.022*k],[j*.236,.066,.02-.024*k],[j*(.341-.011*k),.092,.081-.045*k])}}
  c('#905026');g.quad([-.03,0,-.062],[.03,0,-.062],[.078,.015,-.191],[-.078,.015,-.191])
 });g.opacity(.2);for(let i=0;i<39;i++){c('#ffcd5e',1.78);ball(r()*2.63-1.315,.25+r()*1.39,r()*1.92-.94,.006+r()*.006,.009,.008,5)}g.opacity(1)
}
