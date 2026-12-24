import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,bounds=4
// Shellac, bookmatched spruce and walnut. Grain stays with each instrument.
export const shader=material({}, {},0,{fragment:`
 let p=c.local;
 if (s.roughness>.31 && s.roughness<.35) {
   let u=abs(p.x)+.003*sin(p.y*18.+p.x*11.)+.001*sin(56.*p.y+p.x*71.);
   let grain=sin(u*368.+1.7*sin(u*94.))*.07+.045*sin(u*1123.);
   s.color*=1.+grain+.09*sin(78.*u+sin(7.*p.y));
   if(s.roughness>.332){
     let d=min(length(vec2f(p.x/.217,(p.y-.175)/.19)),length(vec2f(p.x/.17,(p.y-.41)/.15)));
     s.color*=mix(vec3f(1.),vec3f(.48,.115,.062),smoothstep(.39,.89,d));
     s.color*=mix(vec3f(1.),vec3f(.16,.14,.22),smoothstep(.74,1.02,d));
   }
 }
`})
export function mesh(m,lod,t){build(m,g=>{
 const type=t.storeGear,fine=lod<=2,mid=lod<=4,S=[-1,1],pi=Math.PI,sin=Math.sin,cos=Math.cos
 const chrome='#dbe3ec',brass='#eab364',gold='#ffcf74',black='#17151b',ivory='#f7e8c6',ebony='#291918',wood='#603425',edge='#915538',shade='#381d18',maple='#d6985d'
 function paint(c,r=.26){const metal=c===chrome||c===gold||c===brass;g.color(c).roughness(metal?.21:r).metalness(metal?.78:0)}
 function B(x,y,z,w,h,d,c,e=0,r=.26){paint(c,r);g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],mid?e:0)}
 function R(a,b,r,c,n=8,R=r){paint(c);g.cylinder(a,b,r,R,n)}
 function D(x,y,z,r,h,c,n=12){R([x,y,z],[x,y,z+h],r,c,n)}
 function T(path,r,c,n=5){paint(c);g.tube(path,r,n)}
 function E(points,z,d,c,b=0,r=.26,holes=[]){g.save();g.translate(0,0,z);paint(c,r);g.extrude(points,d,mid?b:0,holes);g.restore()}
 function circle(x,y,r,n=36){return Array.from({length:n},(_,i)=>[x+r*cos(i*2*pi/n),y+r*sin(i*2*pi/n)])}
 function soft(path){for(let k=0;k<(mid?2:1);k++)path=path.flatMap(([x,y],i)=>{let [u,v]=path[(i+1)%path.length];return [[.75*x+.25*u,.75*y+.25*v],[.25*x+.75*u,.25*y+.75*v]]});return path}
 if(type===3){
 // Upright: plinth, inset kick panel, mouldings, turned legs and brass shoes
 B(0,.72,-.157,1.59,1.31,.425,wood,.012,.32)
 B(0,.34,.054,1.44,.5,.023,shade,.01)
 B(0,.34,.067,1.404,.464,.025,edge,.009,.32)
 B(0,.34,.079,1.376,.434,.024,wood,.011,.32)
 B(0,.065,-.131,1.62,.116,.48,shade,.012)
 B(0,.119,-.13,1.626,.023,.484,edge,.005)
 for(let s of S){let x=.756*s
  B(x,.069,.17,.114,.098,.415,wood,.015,.32)
  for(let z of [-.28,.302])R([x,.028,z-.025],[x,.028,z+.025],.028,brass,10)
  B(x,.735,.044,.088,1.235,.099,wood,.01,.32)
  B(x,.724,.233,.097,.166,.29,wood,.018,.32)
  g.save();g.translate(x,0,.314);paint(wood,.32);g.lathe([[.041,.108],[.04,.15],[.03,.163],[.041,.18],[.026,.215],[.035,.432],[.044,.462],[.036,.48],[.049,.528],[.048,.584],[.036,.611],[.05,.633]],12);g.restore()
  for(let y of [.179,.457,.603])R([x,y,.314],[x,y+.008,.314],.044,brass,12)
  B(x,.64,.293,.111,.065,.168,shade,.009)
  for(let j=-1;j<=1;j++)B(x+.02*j,1.094,.098,.009,.404,.012,edge,.003)
 }
 B(0,.136,.11,.285,.078,.021,shade,.01)
 for(let i=-1;i<=1;i++){let x=.084*i;B(x,.121,.122,.046,.036,.012,black);R([x,.12,.119],[x,.069,.229],.012,brass);paint(gold);g.sphere([x,.066,.235],[.024,.012,.055],12)}
 B(0,.667,.207,1.605,.083,.342,wood,.01,.32);B(0,.644,.371,1.59,.009,.016,edge)
 B(0,.725,.24,1.425,.048,.264,black)
 B(0,.761,.166,1.414,.009,.018,'#921522')
 const k=.027
 for(let i=0;i<52;i++){
  let x=(i-25.5)*k
  B(x,.744,.274,k-.0013,.032,.202,i%5?'#fff4d9':'#f2dfbb',fine?.001:0)
  if(i<51&&![1,4].includes(i%7))B(x+k*.5,.77,.232,.015,.034,.117,black,fine?.002:0)
 }
 B(0,.812,.109,1.433,.102,.108,shade,.009,.32)
 B(0,.854,.162,1.425,.016,.017,edge,.004)
 for(let [y,w,h,d,c] of [[.885,1.48,.04,.124,wood],[1.258,1.46,.026,.1,edge],[1.342,1.61,.04,.129,shade],[1.366,1.635,.019,.147,edge],[1.394,1.68,.052,.166,wood]])B(0,y,(d-.38)/2,w,h,.38+d,c,.006,.32)
 // Pierced trellis and lobed rail beneath the vertical slots
 B(0,1.087,.06,1.423,.308,.014,'#201519')
 if(mid)for(let s of S){
  for(let i=0;i<18;i++)for(let dir of S){let x=.03+i*.033;R([s*x,.938,.072],[s*(x+.096),1.143,.072+dir*.003],.007,wood,4)}
  for(let j=0;j<3;j++){
   const x=s*(.116+j*.232)
   T(Array.from({length:17},(_,i)=>[x+.115*cos(i*pi/16),1.054+.119*sin(i*pi/16),.094]),.021,wood,7)
   for(let a of S)B(x+a*.111,.996,.094,.023,.115,.036,wood,.005)
   if(fine)for(let a of S){let path=[];for(let i=0;i<=15;i++){let r=.049-i*.0028,u=i*.41;path.push([x+a*(.044+r*cos(u)),1.05+r*sin(u),.096])}T(path,.006,edge)}
  }
 }
 B(0,1.208,.085,1.416,.083,.045,wood,.006,.32)
 B(0,1.298,.058,1.435,.075,.036,edge,.004)
 for(let j=-31;j<=31;j++)B(j*.022,1.296,.077,.008,.047,.005,shade)
 B(0,.929,.094,1.42,.046,.066,wood,.005,.32)
 B(0,.943,.131,1.417,.006,.008,brass)
 B(0,.912,.166,.706,.021,.128,shade,.006);B(0,.923,.222,.707,.018,.018,edge,.004)
 g.save();g.translate(0,.922,.204);g.rotate(-.213,0,0)
 for(let s of S){g.save();g.rotate(0,-.09*s,0);B(.111*s,.145,0,.222,.29,.009,'#ffedcc',.002)
 for(let j=0;j<6;j++){
  let y=.025+j*.042;for(let i=0;i<5;i++)B(.111*s,y+.004*i,.005,.186,.001,.001,shade)
  if(fine)for(let i=0;i<10;i++){let x=.111*s-.083+i*.018,v=y+.002*((j*5+i*i+3*i)%11);B(x,v,.006,.007,.004,.001,black);B(x+.003,v+.007,.006,.001,.016,.001,black)}
 } B(.111*s,.27,.005,.086,.005,.001,shade);g.restore()}
 g.restore();return
 }
 if(type===4){
 // Local drum axis Y. The kick rotates forward; paired toms tilt back toward the drummer.
 function shell(x,y,z,r,h,angle,kick=false,snare=false){g.save();g.translate(x,y,z);g.rotate(angle,0,0)
  let a=h/2,n=mid?36:18
  R([0,-a,0],[0,a,0],r,snare?chrome:'#831732',n)
  for(let s of S){let y=s*a
   R([0,y-.011,0],[0,y+.011,0],r+.012,kick?ebony:chrome,n)
   R([0,y,0],[0,y+s*.014,0],r-.005,kick&&s>0?black:'#e7ded1',n)
   if(mid)R([0,y-s*.03,0],[0,y-s*.022,0],r+.006,chrome,n)
  }
  if(mid)for(let i=0;i<(kick?10:8);i++){
   let u=i*2*pi/(kick?10:8),x=(r+.011)*sin(u),z=(r+.011)*cos(u)
   R([x,-a, z],[x,a,z],.0045,chrome,5)
   for(let s of S)R([x,s*a*.51,z],[x,s*a*.81,z],.012,chrome,6)
  }
  if(kick){R([.142,a+.014,.102],[.142,a+.017,.102],.064,chrome,20);R([.142,a+.017,.102],[.142,a+.02,.102],.057,'#070507',20)
   for(let i=-3;i<=3;i++)B(.021*i,a+.016,-.136,.012,.003,.075-.016*Math.abs(i),ivory)
  }
  g.restore()
 }
 function stand(x,z,y,l=.236){R([x,.061,z],[x,y*.67,z],.016,chrome);R([x,y*.61,z],[x,y,z],.01,chrome)
  for(let h of [.19,y*.63])R([x,h,z],[x,h+.03,z],.023,black)
  for(let i=0;i<3;i++){let u=i*2*pi/3,a=l*sin(u),b=l*cos(u);R([x,.209,z],[x+a,.016,z+b],.011,chrome,6);R([x+a,.002,z+b],[x+a,.043,z+b],.017,black);if(mid)R([x,.07,z],[x+.54*a,.112,z+.54*b],.005,chrome,5)}
 }
 shell(0,.33,.32,.3,.49,pi/2,true)
 for(let s of S){R([s*.268,.26,.46],[s*.409,.013,.562],.013,chrome);R([s*.409,0,.562],[s*.409,.038,.562],.022,black)
 shell(.21*s,.859,.149,.161+.009*s,.237,-.31)
 R([0,.697,.248],[.124*s,.811,.17],.016,chrome)}
 R([0,.61,.249],[0,.787,.249],.02,chrome)
 B(0,.02,-.042,.085,.032,.276,black,.012);R([0,.04,-.076],[0,.316,.017],.006,chrome);D(0,.316,.011,.034,.052,ivory)
 shell(-.559,.466,-.09,.214,.407,0)
 for(let i=0;i<3;i++){let u=i*2*pi/3;R([-.559+.222*cos(u),.497,-.09+.222*sin(u)],[-.559+.285*cos(u),.008,-.09+.285*sin(u)],.01,chrome)}
 shell(.323,.627,-.287,.185,.166,-.08,false,true);stand(.323,-.287,.56)
 for(let [x,z,y,r,tilt,hat] of [[-.809,.267,1.098,.31,-.176,0],[-.456,.591,1.395,.239,-.19,0],[.644,.39,1.315,.278,-.26,0],[.73,-.321,.944,.213,0,1]]){
  stand(x,z,y);g.save();g.translate(x,y,z);g.rotate(tilt,0,0)
  paint(gold);g.lathe([[.006,.049],[.033,.047],[.061,.024],[r*.66,.01],[r,0],[r,-.004],[.061,.018],[.006,.041]],mid?40:20)
  if(hat)g.lathe([[.008,-.059],[.05,-.037],[r,-.016],[r,-.012],[.008,-.053]],32)
  R([0,.041,0],[0,.066,0],.018,black);R([0,0,0],[0,hat?.18:.086,0],.005,chrome);B(0,.077,0,.042,.009,.009,chrome);g.restore()
 }return
 }
 const ac=type===0||type===5,bass=type===2,burst=type===0,finish=bass?'#168889':type===1?'#b81a27':'#15151a',z=ac?.061:.029,bridge=ac?.188:bass?.103:.151,nut=ac?.957:bass?1.047:.933,n=bass?4:6
 if(ac){
  let half=[[.104,0],[.194,.05],[.228,.143],[.214,.222],[.143,.31],[.143,.344],[.177,.403],[.169,.476],[.129,.533],[.054,.551]]
  let outline=soft([...half,...half.slice().reverse().map(([x,y])=>[-x,y])])
  E(outline,-z,.113,wood,.003,.32);E(outline,.052,.009,burst?'#ffbc54':'#ffeac4',.001,burst?.342:.29,[circle(0,.332,.056)])
  D(0,.332,.042,.066,.002,'#130c0c',36)
  if(mid)for(let a of [-.056,.058]){paint(ivory);g.tube(outline.map(([x,y])=>[x,y,a]),.0027,5,true)}
  for(let [r,w,c] of [[.059,.002,ebony],[.066,.004,ebony],[.066,.0015,ivory],[.074,.0013,wood]]){paint(c);g.torus([0,.332,z+.001],[0,0,1],r,w,40,5)}
  E(soft([[.056,.399],[.133,.328],[.15,.239],[.086,.214],[.024,.253],[.066,.275],[.08,.344]]),z,.003,burst?'#321411':'#65261a')
  B(0,bridge-.009,z+.006,.18,.036,.012,ebony,.005);B(0,bridge,z+.014,.084,.005,.008,ivory)
 }else{
  let outline=soft([[-.073,0],[-.188,.043],[-.222,.143],[-.195,.223],[-.129,.291],[-.137,.363],[-.184,.478],[-.159,bass?.577:.525],[-.106,.513],[-.095,.433],[-.056,.412],[.013,.423],[.052,.349],[.109,.363],[.106,.435],[.154,.442],[.172,.359],[.135,.288],[.194,.221],[.219,.129],[.185,.043],[.076,0]])
  E(outline,-z,z*2,finish,.005)
  E(soft([[-.07,.084],[-.083,.2],[-.116,.319],[-.161,.463],[-.135,.48],[-.101,.386],[-.04,.367],[.031,.36],[.106,.329],[.162,.198],[.135,.073],[.056,.06],[.076,.135],[.016,.148]]),z,.004,ivory)
  B(0,bridge,z+.009,.111,.044,.015,chrome,.003)
  for(let j=0;j<(bass?2:3);j++){let y=.191+j*(bass?.08:.058)
   B(0,y,z+.009,.116,.032,.009,black,.003);if(mid)for(let i=0;i<n;i++)D((i/(n-1)-.5)*.077,y,z+.013,.004,.002,chrome,6)
  }
  for(let i=0;i<3;i++){let x=.095+i*.018,y=.188-i*.046;D(x,y,z+.004,.017,.006,chrome);D(x,y,z+.01,.014,.015,bass?black:ivory);B(x,y+.009,z+.026,.002,.007,.002,black)}
  D(.069,.045,z,.017,.003,chrome);D(.069,.045,z+.003,.008,.002,black)
 }
 let start=ac?.417:.342,w=bass?.043:.038
 E([[-w,start],[w,start],[.026,nut],[-.026,nut]],z-.041,.045,maple,.003,.32)
 E([[-w,start],[w,start],[.026,nut],[-.026,nut]],z+.004,.008,ebony,.001,.32)
 let head=ac?[[-.027,0],[-.044,.158],[0,.173],[.044,.158],[.027,0]]:[[ -.026,0],[-.047,.152],[-.049,.189],[-.022,.206],[.039,.183],[.029,.133],[.006,.095],[.026,0]]
 E(head.map(([x,y])=>[x,nut+y]),z-.024,.032,ac?shade:maple,.003,.32)
 B(0,nut,z+.013,.054,.007,.01,ivory)
 let prev=nut
 for(let i=1;i<=24;i++){
  let y=bridge+(nut-bridge)*Math.pow(2,-i/12);if(y<start)break
  if(mid)B(0,y,z+.013,.051+2*(w-.026)*(nut-y)/(nut-start),.002,.002,chrome)
  if([3,5,7,9,12,15,17,19,21].includes(i))for(let s of i===12?S:[0])D(s*.014,(prev+y)/2,z+.012,.004,.001,ivory,8)
  prev=y
 }
 for(let i=0;i<n;i++){
  let a=i/(n-1)-.5,x=a*(bass?.072:.059),u=a*.042,s=ac&&i>=3?1:-1,ty=nut+.032+(ac?Math.min(i,5-i)*.044:i*(bass?.047:.026)),tx=s*(ac?.021:.017+(ty-nut)*.071)
  D(tx,ty,z+.008,.008,.013,chrome);R([tx,ty,z-.008],[s*.058,ty,z-.008],.004,chrome,6);B(s*.061,ty,z-.008,.014,bass?.032:.017,.018,ac?ivory:chrome,.004)
  if(ac)D(x,bridge-.016,z+.012,.004,.004,ivory,8);else B(x,bridge,z+.017,bass?.016:.01,.02,.005,chrome)
  if(mid)T([[x,bridge-.016,z+.016],[x,bridge,z+.021],[u,nut,z+.018],[tx,ty,z+.016]],(bass?.00145:.00095)-i*.000079,i<2?gold:chrome,4)
 }
})}
