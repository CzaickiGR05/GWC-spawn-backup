import {interiorPBR} from './materialPool'
import {toniPrint,rects} from './toniArt'
import {material,build} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,bounds=38
export const textures={toniAtlas:toniPrint,toniLogo:{source:'cdn/value.97cf4984bdd0241c57a5d86b80319a2f89c22eeeb7bea5a9c88f4bb28ce9383c.png'}}
export const surfaces={toniOak:interiorPBR.walnut,toniMortar:interiorPBR.brick}
export const shader=material(surfaces,textures,.48,{fragment:`
 if(c.material.z>.38){s.emissive*=s.color;}
 if(c.local.y<.07 && c.local.y>.047 && c.local.z<0.){s.roughness=.17;}
 if(c.local.y>.68 && c.local.y<2.72 && s.emissive.r>.17){let h=hash(u32((c.at.x+c.at.z+52.)*287.),u32(c.at.y*267.)).x;s.emissive*=.81+.38*h;}
`})
export function mesh(m,lod,t){build(m,g=>{
const pi=Math.PI,sides=[-1,1],wood='#48291e',gold='#bc8a4c',coal='#241e1b',milk='#ffdf9e',tin='#eadbc2',black='#181619',red='#b62229',wall='#403e3d',green='#38454a',oak='#835231'
let seed=798;function rand(){return(seed=seed*16807%2147483647)/2147483647}
function paint(c,e=0){g.roughness(c===gold?.3:.68).metalness(c===gold?.68:0).color(c).emissive(c,e)}
function b(x,y,z,w,h,d,c,r=0,e=0){paint(c,e);g.box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2],r)}
function pipe(p,q,R,c,e=0,r=R,n=10){paint(c,e);g.cylinder(p,q,R,r,n)}
function at(x,y,z,a,f){g.save();g.translate(x,y,z);g.rotate(0,a,0);f();g.restore()}
function image(k,x,y,z,w,h,e=0,c='#ffffff'){
 g.save();g.surface(null);g.texture(k<0?'toniLogo':'toniAtlas');let [a,d,l,r]=k<0?[0,0,2048,2048]:rects[k];let u=(a+2)/2048,v=(d+2)/2048,U=(a+l-2)/2048,V=(d+r-2)/2048
 paint(c,e);g.quad([x-w/2,y,z,u,V],[x+w/2,y,z,U,V],[x+w/2,y+h,z,U,v],[x-w/2,y+h,z,u,v]);g.restore()
}
function floor(k,x,y,z,w,d,a=0){at(x,y,z,a,()=>{g.rotate(-pi/2,0,0);image(k,0,-d/2,0,w,d)})}
function masonry(x,y,z,w,h){let n=Math.ceil(w/3.3),r=Math.ceil(h/3.1);for(let j=0;j<r;j++)for(let i=0;i<n;i++)image(0,x+(i+.5-n/2)*w/n,y+j*h/r,z,w/n,h/r,0,'#d8c1aa')}
function frame(x,z,w=1.62,grape=false,inside=false){let h=1.84,y=.735;b(x,y-.1,z,w+.19,h+.2,.098,coal,.02);b(x,y-.05,z+.053,w+.08,h+.1,.06,wood,.01);image(grape?8:7,x,y,z+.088,w,h,inside?.53:grape?.22:.39);b(x,y-.11,z+.035,w+.23,.087,.195,black,.009);for(let s of [-1,1])b(x+s*(w*.5+.019),y,z+.102,.034,h,.065,coal);if(!inside)for(let i of [-1,0,1])b(x+i*w/4,y,z+.11,.023,h,.026,black);if(!inside)for(let u of [.47,1.4])b(x,y+u,z+.11,w,.023,.027,black)}
function goose(x,y,z){at(x,y,z,0,()=>{paint(coal);g.tube([[0,.16,0],[0,.29,.12],[0,.33,.31],[0,.29,.52],[0,.19,.61],[0,.045,.61]],.024,9);pipe([0,.128,0],[0,.128,.058],.102,black);pipe([0,-.07,.61],[0,.075,.61],.211,coal,0,.064,18);pipe([0,-.09,.61],[0,-.069,.61],.181,'#ffebc4',3.85,.195,18)})}
function shrub(x,z){b(x,0,z,1.28,.49,.77,coal,.018);for(let j=0;j<9;j++)b(x-.565+j*.142,.02,z+.385,.136,.45,.021,wood,.003);b(x,.487,z,1.31,.045,.814,'#8c6955',.01);pipe([x,.49,z],[x,1.27,z],.038,wood);for(let i=0;i<30;i++){let a=i*2.4,r=.32*rand();paint(['#556037','#677441','#38492a'][i%3]);g.sphere([x+Math.sin(a)*r,.77+rand()*.51,z+Math.cos(a)*r],[.16,.195,.143],6)}}
if(t.toniRoom===0){
 // Road marquee: porcelain pans with cream returns and exposed bulbs.
 pipe([0,0,0],[0,7.28,0],.17,'#6d6a62',0,.14,18);pipe([0,0,0],[0,.62,0],.292,coal);pipe([0,.6,0],[0,.72,0],.292,gold,0,.185)
 for(let i=0;i<4;i++){let y=[6.77,5.7,4.74,3.78][i],w=i?4.31:4.71,h=i?.833:1.32;b(0,y,0,w,h,.445,red,.045,.17);for(let a of [0,pi])at(0,y,0,a,()=>{image(i||-1,0,i?.055:.17,.229,w-.143,h-(i?.111:.34),i%2?.59:1.12);if(!i){for(let sign of sides){for(let j=-13;j<=13;j++){paint(milk,j%7?2.4:.5);g.sphere([j*.164,sign>0?1.246:.082,.256],.028,6)}for(let j=0;j<8;j++){paint(milk,1.69);g.sphere([sign*2.261,.112+.156*j,.256],.029,6)}}b(0,-.112,.262,1.07,.33,.102,coal,.049);image(5,0,-.085,.316,1.01,.279,1)}})}return
}
if(t.toniRoom===1){
 b(.797,.058,0,1.594,2.52,.108,wood,.014);for(let a of [0,pi])at(.797,0,0,a,()=>{
 g.surface('toniOak',1.15);b(0,.126,.045,1.48,2.4,.046,oak,.015);for(let s of sides){b(s*.321,.207,.074,.589,.612,.069,wood,.031);b(s*.321,.236,.103,.498,.552,.044,gold,.01);b(s*.321,.271,.122,.449,.481,.044,wood,.022);b(s*.646,.181,.075,.091,2.234,.098,wood,.019)}g.surface(null)
 paint('#817564',.21);g.sphere([0,1.715,.077],[.411,.681,.049],32);for(let j=0;j<3;j++){paint([gold,wood,gold][j]);g.tube(Array.from({length:49},(_,k)=>[Math.cos(k*pi/24)*(.408+.048*j),1.715+Math.sin(k*pi/24)*(.671+.048*j),.133]),[.019,.041,.014][j],8)}
 for(let s of sides){paint(coal);g.tube([[0,1.068,.138],[s*.18,1.578,.138],[0,2.352,.138]],.009,6);paint(gold);g.tube([[0,.88,.139],[s*.21,1.011,.139],[s*.494,.91,.139],[s*.611,1.016,.139]],.025,7)}let x=a?-.619:.619;pipe([x,.94,.123],[x,.94,.206],.046,gold);pipe([x,.936,.21],[x,1.25,.21],.026,gold);pipe([x,1.25,.126],[x,1.25,.215],.043,gold)
 });return
}
if(t.toniRoom===2){
 g.surface('toniMortar',2.8);for(let s of sides){b(5.65*s,0,-.05,9.69,4.97,.27,'#b07856');b(10.38*s,0,-7,.25,4.97,14,'#996448')}b(0,2.605,-.05,1.625,2.365,.27,'#aa684c');b(0,0,-13.99,21,4.97,.26,'#a26343');g.surface(null)
 b(0,3.61,-7,20.93,.37,14,wall);b(0,4.91,-7,21.15,.117,14.29,coal);b(0,4,-7,20.5,.925,13.46,wall)
 for(let s of sides){masonry(5.66*s,0,.09,9.69,4.92);for(let x of [2.162,4.771,6.78,8.79])frame(x*s,.102,1.61,x<3);shrub(1.985*s,.63);shrub(9.721*s,.649);b(.858*s,.05,.123,.114,2.64,.141,wood,.014)
 at(s*10.511,0,-7,s*pi/2,()=>{masonry(0,0,0,14,4.91);b(0,3.52,.132,14,.11,.422,black);for(let i of [-4.6,-.6,3.4]){frame(i,.021);goose(i,4.08,.05);shrub(i,.58);pipe([i-1.12,0,1.25],[i-1.12,1.04,1.25],.076,'#948a74')}})
 }
 masonry(0,2.6,.092,1.62,2.32);b(0,2.593,.12,1.84,.14,.15,wood,.025);b(0,.014,.034,1.72,.053,.46,gold);b(0,2.84,.656,21.43,.144,1.72,coal)
 for(let j=-58;j<=58;j++){let x=j*.183;for(let i=0;i<4;i++){let z=1.51-i*.39,y=2.973+i*.16;pipe([x,y,z],[x,y+.166,z-.404],.11,['#955432','#6c3428','#814430','#844735'][(Math.abs(j)+i)%4],0,.084,8)}}
 b(0,2.807,1.502,21.56,.108,.112,wood);for(let x of [-9,-5,-1.58,1.58,5,9])goose(x,4.173,.115)
 for(let x of [-9,-6.76,-4.56,-2,0,2,4.56,6.76,9])pipe([x,2.81,.92],[x,2.869,.92],.081,milk,3)
 b(0,3.185,1.069,3.38,.617,.244,'#381320',.021);image(4,0,3.221,1.194,3.285,.54,1.21)
 for(let y of [.32,.77,1.22,1.67,2.12,2.57,3.02,3.47,3.92,4.37,4.82])b(9,y,-14.4,1,.079,.64,coal);for(let s of sides)b(9+s*.471,0,-14.4,.072,4.834,.072,black)
 for(let s of sides){for(let i=0;i<4;i++)b(s*(1.37+i*2.92),.007,4.215,.078,.011,5.88,i?'#e2decd':'#608bb8');for(let j=0;j<6;j++)at(s*.674,.012,1.83+j*.931,s*.49,()=>b(0,0,0,1.423,.013,.079,creamColor()))}
 function creamColor(){return '#ebe4d3'}for(let i=0;i<4;i++)b(11.83+i*2.64,.009,-6,.083,.012,5.89,tin);return
}
if(t.toniRoom===3){
 // Pressed tin, each inset catching a second rim of warm light.
 b(0,3.55,-7,20.6,.063,13.94,'#8e7965');for(let i=-11;i<=11;i++)for(let j=0;j<15;j++){
 let x=i*.892,z=-.56-j*.917;b(x,3.514,z,.883,.051,.909,tin,.012);b(x,3.486,z,.753,.054,.788,'#b3a28b',.021);b(x,3.467,z,.703,.049,.729,tin,.016);b(x,3.451,z,.604,.04,.631,'#e0d2b9',.012)}
 g.surface('toniOak',1.7);for(let z of [-.33,-4.97,-8.65,-13.52]){b(0,3.224,z,20.61,.315,.262,wood,.012);b(0,3.212,z,20.59,.028,.294,oak)}g.surface(null)
 b(0,0,-7,20.77,.05,14,black);for(let i=0;i<4;i++)for(let j=0;j<7;j++)floor(11,(i-1.5)*5.16,.053,-1-j*2,5.16,2)
 for(let x of [-8.19,-3.54,-1.356,1.403,5.412,7.86]){for(let j=0;j<13;j++){if(j<6&&x>2||j<1&&x>-4&&x<0)continue;floor(12,x,.058,-.72-j,.999,.224,pi/2)}}for(let x of [-7.5,-6.5,-5.5,-4.5,2.02,3.02,4.02,5.02,6.02,7.02])floor(12,x,.058,x<0?-6.03:-2.81,1,.224)
 // Three wainscot walls with leaded lights and small Venetian prints.
 function panel(len){b(0,0,0,len,3.54,.105,green);for(let j=0;j<Math.floor(len/.292);j++)b(-len/2+.144+.292*j,.112,.055,.28,3.39,.047,'#495556',.008);b(0,.042,.089,len,.164,.089,wood);b(0,.951,.098,len,.09,.12,wood);b(0,3.067,.072,len,.11,.16,wood)}
 function print(x,y,z,w){b(x,y,z,w,1.19*w,.062,wood,.012);b(x,y+.044,z+.033,w-.088,1.19*w-.088,.022,tin);image(10,x,y+.12,z+.047,w-.213,1.19*w-.24,.05)}
 for(let s of sides){at(s*10.208,0,-7,-s*pi/2,()=>{panel(13.65);for(let j of [-4.6,-.6,3.4])frame(j,.14,2.21,false,true);for(let x of [-2.59,1.36,5.51])print(x,1.36,.143,1.074)})
 at(s*5.58,0,-.263,pi,()=>{panel(9.48);for(let x of [2.162,4.771,6.78,8.79])frame((5.58-x)*s,.134,1.61,x<3,true)})}
 b(0,2.598,-.262,1.775,.975,.148,green);image(6,0,2.741,-.35,.59,.221,2.25);at(0,2.738,-.351,pi,()=>image(6,0,0,0,.59,.222,1.29))
 at(0,0,-13.732,0,()=>{panel(20.51);for(let x of [-8.91,-6.37,-3.88,3.88,6.37,8.91])frame(x,.14,2.18,false,true);masonry(0,0,.17,3.14,3.235);image(9,0,.444,.193,2.15,2.563,.28);for(let x of [-2.079,2.079]){print(x,1.21,.142,.813);print(x,2.227,.142,.61)}})
 for(let [x,z] of [[-3.588,-5.962],[-3.588,-8.651],[1.864,-5.408],[7.652,-5.408]]){b(x,.04,z,.193,3.42,.202,wood,.012);b(x,.051,z,.273,1.1,.28,oak,.014);b(x,3.018,z,.332,.211,.34,wood)}
 for(let z of [-2.38,-6.64,-10.96])for(let x of [-5.85,0,6.43]){if(z>-4&&x>1)continue;pipe([x,2.884,z],[x,3.48,z],.012,coal);pipe([x,2.79,z],[x,2.946,z],.185,coal,0,.058,16);paint('#fff0c5',4);g.sphere([x,2.751,z],[.184,.158,.184],14);pipe([x,2.762,z],[x,2.786,z],.19,gold)}
 for(let x of [2.528,4.909,7.05]){pipe([x,2.78,-3.52],[x,3.483,-3.52],.019,coal);pipe([x,2.753,-3.52],[x,2.795,-3.52],.107,milk,3)}return
}
if(t.toniRoom===4){pipe([0,2.323,0],[0,3.5,0],.009,gold);pipe([0,2.122,0],[0,2.414,0],.118,coal,0,.118,18);pipe([0,2.12,0],[0,2.409,0],.121,gold,0,.121,18);b(.019,2.111,0,.191,.314,.229,black,.018);pipe([0,2.094,0],[0,2.112,0],.097,milk,3.4, .097,16)}
})}
