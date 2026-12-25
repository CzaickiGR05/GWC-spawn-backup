import {interiorPBR} from './materialPool'
import {build,material} from 'lib/mesh'
import {handbill,signs} from './greenInk'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,bounds=37
export const surfaces={plaster824:interiorPBR.stone,grain824:interiorPBR.oak}
export const textures={ink824:handbill,greenHead:{source:'cdn/value.84efd3df749be2a6b0e0edb9a474ca05e7e60b7fba72c887c0fb74a7718e902b.png'},greenName:{source:'cdn/value.c94f619d3a64a54fc62561826c3eebcb91791b6ff23c83ad53ab7070734c4ee6.png'}}
export const shader=material(surfaces,textures,.44,{fragment:`
 if (c.material.z>.38) {s.emissive=s.color*(select(.164,.0,c.local.y<.075)+s.emissive.r);if(raw_==130&&c.local.y>3.86){s.emissive+=vec3f(.016,.124,.077);}}
 if(c.local.y>.054 && c.local.y<.069){let h=hash(u32((c.local.x+16.)*110.),u32((c.local.z+16.)*110.)).x;s.color*=.92+.16*h;}
`})
export function mesh(m,lod,t){build(m,g=>{
 let seed=7865;const rand=()=>((seed=seed*16807%2147483647)/2147483647),pi=Math.PI,cos=Math.cos,sin=Math.sin,side=[-1,1]
 const iron='#241f22',seal='#383539',mint='#79a68a',dark='#172424',cream='#ebd3a6',walnut='#512e21',glow='#ffcb7f',gilt='#a97b41',oak='#a97346',brick=['#813b2b','#994d37','#8a4637','#9e5344','#793632']
 function paint(c,e=0){g.color(c).metalness(c===gilt?.65:0).roughness(c===gilt?.27:.74).emissive(c,e)}
 function box(x,y,z,w,h,d,c,r=0,e=0){paint(c,e);g.box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2],r)}
 function rod(p,q,r,c,e=0,R=r,n=9){paint(c,e);g.cylinder(p,q,r,R,n)}
 function at(x,y,z,r,f){g.save();g.translate(x,y,z);g.rotate(0,r,0);f();g.restore()}
 function art(i,x,y,z,w,h,c='#ffffff',e=0){let u=0,v=0,X=1,Y=1;g.save();g.surface(null);g.texture(typeof i==='string'?i:'ink824');if(typeof i==='number'){let [a,b,l,d]=signs[i];u=(a+1)/2048;v=(b+1)/2048;X=(a+l-1)/2048;Y=(b+d-1)/2048}paint(c,e);g.quad([x-w/2,y,z,u,Y],[x+w/2,y,z,X,Y],[x+w/2,y+h,z,X,v],[x-w/2,y+h,z,u,v]);g.restore()}
 if(t.groveHouse===1){
  box(.745,.055,0,1.49,2.47,.104,iron,.013);g.surface('grain824',.86);for(let j=0;j<6;j++)box(.221+j*.21,.341,.058,.209,2.043,.024,'#ca9654',.004,.09);box(.746,.34,-.066,1.263,2.042,.036,oak);g.surface(null)
  for(let s of side){at(.745,0,s*.081,s===1?0:pi,()=>{box(0,1.43,0,.946,.841,.021,walnut,.008);box(0,1.448,.015,.906,.805,.015,'#c79a66');art('greenHead',0,1.686,.029,.535,.53);art('greenName',0,1.488,.03,.823,.19);rod([-.622,1.169,.067],[.622,1.169,.067],.021,iron);for(let x of [-.612,.612])rod([x,1.169,0],[x,1.169,.067],.019,iron)})}
  box(1.426,1.21,.068,.062,.264,.015,gilt,.004);rod([1.425,.995,.031],[1.425,.995,.11],.03,gilt);return
 }
 function tiles(x,y,z,w,h){box(x,y,z,w,h,.235,'#aa8974');for(let i=0;i<h/.092-.2;i++){let a=x-w/2,limit=x+w/2;while(a<limit-.014){let d=Math.min(limit-a,(i%2&&a===x-w/2)?.129:.261);box(a+d*.5,y+i*.092+.003,z+.114,d-.006,.086,.026,brick[Math.floor(rand()*5)],.002);a+=d}}}
 if(t.groveHouse===0){
  g.surface('plaster824',1.8);box(0,0,-14,21,5.55,.28,'#7c8777');for(let s of side)box(s*10.39,0,-7,.22,5.55,14,'#758775');box(0,3.06,-.08,21,2.68,.28,'#536956');g.surface(null)
  box(0,4.04,-7,20.85,.283,14,seal);box(0,5.707,0,21.12,.092,.44,seal,.013);box(0,3.014,.66,21.2,.305,1.97,cream,.018,.22);box(0,3.075,1.62,21.33,.405,.161,'#211d21',.011)
  // Scored green roughcast under metal coping. Narrow service wings frame the shopfront.
  for(let k=-6;k<=6;k++){g.surface('plaster824',1.6);for(let j=0;j<3;j++)box(k*1.614,3.338+j*.783,.097,1.602,.771,.137,mint,.009,.27);g.surface(null)}
  box(0,3.709,.207,4.62,1.621,.161,iron,.019);art(8,0,3.781,.302,4.49,1.482,'#fffaf5',.56);art('greenName',0,4.091,.318,3.81,.791,'#ffffff',0)
  for(let s of side){let x=s*8.32;box(x,0,-.101,4.16,3.11,.3,'#465e50');tiles(s*6.481,0,.056,.47,3.04);tiles(s*10.151,0,.056,.56,3.04);g.surface('plaster824',1.6);box(x,.025,.031,3.06,3.01,.125,'#536e5a',0,.16);g.surface(null);box(x,0,.174,3.17,.39,.246,seal);box(x,2.63,.15,2.47,.044,.116,gilt);for(let j=-8;j<=8;j++)box(x+j*.141,.513,.118,.045,2.114,.07,'#384d41');box(x,.42,.347,2.53,.35,.59,'#66442f',.013);for(let j=0;j<46;j++){let a=x+rand()*2.48,z=.19+rand()*.32;rod([a,.71,z],[a+.38*(rand()-.5),.93+rand()*.55,z+.29*(rand()-.5)],.115,['#536a34','#364832','#829356'][j%3],.045,.003,6)}}
  for(let [x,w] of [[-2.94,6.56],[4.51,3.42]]){tiles(x,0,-.052,w,.37);for(let y of [.364,2.738,2.984])box(x,y,-.01,w,.079,.18,iron,.006);for(let y of [2.795])box(x,y,-.057,w,.198,.03,seal)}
  for(let x of [-6.22,-4.04,-1.86,.34,2.8,4.51,6.22])box(x,.32,-.017,.06,2.69,.114,iron)
  for(let s of side)at(1.57+s*.997,0,-.407,-s*.52,()=>{tiles(0,0,0,.926,.37);box(0,.358,0,.927,.066,.151,iron);box(0,2.746,0,.927,.281,.12,iron);art('greenHead',0,1.581,.082,.469,.471);box(0,1.067,.085,.358,.419,.009,cream);art(7,0,1.229,.092,.341,.116,'#667654')})
  for(let x of [.785,2.355])box(x,.01,-.816,.086,3,.141,iron);box(1.57,2.523,-.813,1.56,.498,.189,iron);box(1.57,0,-.806,1.59,.073,.206,gilt);art(6,1.57,2.601,-.701,.899,.301,'#ffffff',.3)
  for(let j=0;j<3;j++){art(j,-5.14,2.161-j*.554,.097,1.484,.343,'#f5ffcc',.27);art(3+j,-.756,2.161-j*.554,.097,j===2?2.113:1.911,.346,'#f5ffcc',.27)}
  art('greenHead',-2.942,1.423,.089,1.151,1.155,'#ffffff',0);art('greenName',-2.942,1.048,.094,2.059,.438,'#f4ffbb',.19);art('greenHead',5.362,1.26,.071,.835,.857,'#ffffff',0)
  for(let x of [-8,-5.45,-2.69,1.57,4.83,8]){rod([x,2.976,.814],[x,3.019,.814],.111,seal);rod([x,2.973,.814],[x,2.98,.814],.096,glow,2.2)}
  for(let j=0;j<16;j++)box(9,j*.29,-14.4,1,.13,.76,seal);for(let s of side)box(9+s*.51,0,-14.4,.09,4.84,.09,seal);box(4,4.324,-6,3,1.25,3,seal,.037);for(let j=0;j<11;j++)box(4,4.437+j*.089,-4.469,2.65,.04,.071,dark)
  return
 }
 if(t.groveHouse===2){
  box(0,0,-7.04,20.75,.054,13.94,iron);at(0,.059,-7,0,()=>{g.rotate(-pi/2,0,0);for(let j=0;j<3;j++)art(10,(j-1)*6.923,-6.984,0,6.923,13.968,'#b7bbac')})
  box(0,3.977,-7,20.6,.065,14,'#635957');box(0,0,-13.772,20.57,4,.12,'#514037');for(let s of side)box(s*10.253,0,-7,.085,4,13.79,'#423228')
  art(9,7.39,.065,-13.69,5.52,3.901);for(let x of [-9.93,-6.53,-3.14,.24,3.62]){box(x+1.57,2.48,-13.619,3.297,1.401,.104,'#48443f');box(x,2.41,-13.532,.127,1.544,.19,walnut)}
  // Warm track light and dangling brass-ring chandelier.
  for(let x of [-8,-4,0,4,8]){box(x,3.879,-7,.055,.08,12.72,iron);for(let j=0;j<7;j++){
   let z=-1.18-j*1.88,s=(j%2?1:-1)*.105;rod([x,3.94,z],[x,3.781,z],.017,iron);rod([x,3.82,z],[x+s,3.612,z],.078,iron,0,.103);rod([x+s,3.612,z],[x+s*1.06,3.599,z],.086,j%3?glow:'#ffefe3',3.1)
  }}
  for(let [x,z,r] of [[-4.33,-5,.627],[6.15,-8.66,.541]]){rod([x,2.498,z],[x,4.04,z],.018,gilt);paint(gilt);g.torus([x,2.841,z],[0,1,0],r,.024,26);for(let i=0;i<10;i++){let a=i*pi/5,u=x+r*cos(a),v=z+r*sin(a);rod([x,3.54,z],[u,2.84,v],.007,gilt);rod([u,2.776,v],[u,2.981,v],.035,gilt);paint('#ffce6d',4);g.sphere([u,3.027,v],[.033,.085,.033],8);rod([u,2.8,v],[u,2.65,v],.006,gilt);paint('#98aca0',.32);g.sphere([u,2.612,v],[.026,.066,.026],6)}}
  // Freestanding black ladder easels full of charms and wrapped bundles.
  for(let [x,z,a] of [[-7.05,-8.53,.48],[6.75,-4.021,-.24],[-2.92,-9.38,.17]])at(x,.06,z,a,()=>{for(let s of side)for(let q of side)rod([s*.522,0,q*.473],[s*.489,2.037,q*.022],.035,walnut);for(let j=0;j<5;j++){let y=.261+j*.359,d=.868-.151*j;box(0,y,0,1.17,.06,d,walnut,.009);for(let k=-3;k<=3;k++){let u=k*.147,h=.098+rand()*.14;rod([u,y+.064,.018],[u,y+.064+h,.018],.047,['#735b80','#e2c4a0','#b58c4f','#49463b'][(k+3+j)%4],0,.061);rod([u,y+.067+h,.018],[u,y+.088+h,.018],.063,gilt);box(u,y+.071+h*.2,.075,.069,h*.387,.009,cream)}}})
  // Moon mirror beside the jar wall and candlelit window displays.
  rod([3.49,1.944,-13.48],[3.49,1.944,-13.28],.977,gilt,0,.977,40);rod([3.49,1.944,-13.27],[3.49,1.944,-13.255],.888,'#394342',0,.888,40)
  for(let i=0;i<26;i++){let a=pi*i/13;paint(glow,3);g.sphere([3.49+.92*sin(a),1.944+.92*cos(a),-13.216],.023,6)}
  for(let [x,w] of [[-3.18,5.31],[4.64,2.66]]){box(x,.059,-.571,w,.53,.767,walnut,.024);for(let i=0;i<20;i++){let u=x+(rand()-.5)*(w-.3),v=-.732+rand()*.45,h=.164+rand()*.255;rod([u,.59,v],[u,.59+h,v],.06,i%3?cream:'#79463a');paint(glow,2.2);g.sphere([u,.618+h,v],[.017,.037,.017],6)}}
  return
 }
 // Ivy festooned along bookcase crowns, climbing the plaster over each bay.
 function spray(x,y,z,n,h){let pts=[];for(let i=0;i<=n;i++)pts.push([x+.069*sin(i*1.73),y-h*i/n,z+.082*cos(i*2.32)]);paint('#444528');g.tube(pts,.011,4);for(let i=0;i<n;i++){let [a,b,c]=pts[i];for(let s of side){let L=.097+rand()*.086,u=a+L*s,v=b-L*.641;paint(['#314429','#405633','#698348','#556a38','#415f42'][Math.floor(rand()*5)]);g.quad([a,b,c],[u,b+.034,c+.061],[u+.04*s,v-.035,c+.015],[a+.022*s,v,c+.034])}}}
 for(let j=0;j<=20;j++){let x=-9.9+j*.954;spray(x,3.954,-13.34,11,1.52+rand()*.391);spray(x+.3,3.961,-13.39,8,.72+rand()*.66)}
 for(let s of side)for(let i=0;i<18;i++){let z=-.94-i*.708;at(s*9.84,0,z,-s*pi*.5,()=>{spray(0,3.961,.019,12,1.76+rand()*.554);spray(.249,3.96,-.017,8,rand()+.67)})}
 for(let j=0;j<15;j++){let x=-5.86+j*.86;if(x>.14&&x<3.07)continue;spray(x,3.019,-.29,9,.39+rand()*.85);for(let i=0;i<8;i++){paint(i%3?'#ffb046':'#bf6542',2.71);g.sphere([x+.122*sin(i),2.95-i*.115,-.333],.019,6)}}
})}
