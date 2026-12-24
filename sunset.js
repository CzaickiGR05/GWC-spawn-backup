let song
import {coast,stops,stores,homes} from './magnolia'
import {sound} from 'lib/sound'
import {smokedPanel} from './colliderUI'
export const schema='bool',local=true
let list=[],lamps=[],traffic=[],loops=[],hint=spawn({style:'display:none',press:{}}),until=0,pulse=spawn({style:'display:none'}),last=0
function add(x,y,z,o){let t=spawn({at:[13,x,y+4,z],sunset:true,passable:true,...o});list.push(t);return t}
function b(x,y,z,w,h,d,c=0,solid=true,r=0){return add(x,y+h/2,z,{size:[w,h,d],sunsetKit:c,passable:!solid,rotation:[0,r,0]})}
function prop(x,z,i){add(x,0,z,{boulevards:i});if(i<4)b(x,0,z,.32,7,.32,i===3?1:2)}
function sign(x,y,z,w,text,col='#fff6c9',extra=''){add(x,y,z,{rotation:[0,0,0],text,style:`width:${100*w}px;text-align:center;font:900 ${Math.min(130,143*w/text.length)}px Arial;color:${col};text-shadow:0 0 9px ${col};${extra}`})}
function lamp(x,y,z,p=28,h=64){lamps.push(add(x,y,z,{color:[.87,.145,h],'light/lamp':{range:17,intensity:p,castShadow:false}}))}
function shop(x,z,i){let c=[0,4,5,7][i],k=[3,4,2,2][i];b(x,0,z-7,21,.04,14,2);b(x,0,z-14,21,5,.3,c);b(x,4,z-7,21,.3,14,c);b(x,3,z,21,2.3,.38,c);b(x,3,z+.38,21.6,.35,1.4,k);b(x+4,4.3,z-6,3,1.25,3,8)
for(let s of [-1,1]){b(x+s*10.4,0,z-7,.24,5,14,c);b(x+s*6,0,z,9,.59,.3,i?7:0);for(let j=0;j<4;j++)b(x+s*(1.6+j*2.9),0,z,.18,3,.26,1);b(x+s*10,0,z+.4,.58,3,.64,2);for(let j=0;j<8;j++)b(x+s*10,j*.36,z+.4,.61,.045,.67,5,false);lamp(x+s*6,2.72,z+1,24,i?63:199);lamp(x+s*4,3,z-7,17);b(x+s*5,3.9,z-7,5,.07,.3,6,false)}
for(let s of [-1,1]){add(x+s*6,1.78,z,{style:'width:850px;height:235px;background:linear-gradient(120deg,#16334566,#9dfaff18 26%,#22445955 29%,#12375144);',rotation:[0,0,0]});}
for(let j=0;j<16;j++)b(x+9,j*.29,z-14.4,1,.13,.76,8);for(let s of [-1,1])b(x+9+s*.51,0,z-14.4,.09,5,.1,1);if(i===2)for(let j=0;j<7;j++)b(x+13+j*3,0,z-6,.09,.02,6,0,false)
if(!i){for(let j=-7;j<=7;j++){add(x+j*1.23,1.47,z-13.19,{style:'width:67px;height:88px;background:'+(j%2?'#b95120':'#eaba71')+';border-radius:47% 47% 46% 46%;text-align:center;color:#181321;font:800 42px Arial;',rotation:[0,0,0],text:'●'})}for(let j=0;j<4;j++)sign(x-9+j*.84,2.51,z-13.16,.8,['TOUR','ECHO','LIVE','1987'][j],'#fff5c5','padding:14px;background:#90392a');sign(x,4.36,z+.22,17,"CASSELL'S MUSIC",'#ff5f29');sign(x-9,3.74,z+.26,1.8,'901','#ee2615');sign(x+6,1.52,z+.2,7.9,'BUY   SELL   TRADE   REPAIR');sign(x-3,1.6,z+.2,2.1,'OPEN','#ff4149','background:#151224;border:5px solid cyan;border-radius:30%;');for(let j=-7;j<=7;j++){let u=x+j*1.23;b(u,1,z-13.6,.66,.76,.3,j%2?7:5,false);b(u,1.7,z-13.6,.15,1.3,.13,1,false);b(u,.1,z-13.35,.9,.72,.57,1);if(j%3===0)b(u,1.23,z-13.37,.26,.32,.04,1,false)}for(let a of [-7,-4,4,7]){b(x+a,0,z-7,1.6,1,6,2);for(let j=0;j<20;j++)b(x+a,.98,z-9.6+j*.28,1.38,.35,.07,(j*7)%9,false)}sign(x,2,z-10.49,3,'TRUE LOVE STORY','#fbf3ba','background:#532813');b(x,0,z-11,4,1,.82,2);b(x,1,z-11,1,.62,.12,3);b(x+1,1,z-11,.6,.08,.4,0);sign(x,1.31,z-10.9,.95,'OWL  /  HUB')}
if(i===1){sign(x,3.55,z+.77,7,'MAGICAL APOTHECARY','#ffe49a');sign(x-4,2.34,z+.28,1.25,'☘','#9ef224');for(let j=0;j<8;j++){b(x-6+j*.36,0,z-7,.27,1.25,.4,2);b(x-6+j*.36,1.24,z-7,.14,.12,.12,6,false);b(x+4+j*.35,0,z-8,.34,1.12,.48,4);b(x+4+j*.35,1.13,z-8,.32,.16,.44,7,false)}sign(x,4.1,z+.22,12,'The Green Man','#ffe484','font-family:Georgia');sign(x-6,1.7,z+.19,7,'Events, Classes, Rituals');sign(x+6,1.7,z+.19,7,'Supplies, Services');sign(x,2.81,z+.19,2,'824');for(let j=0;j<5;j++){b(x,.5+j*.6,z-13,19,.12,1,2);for(let a=-10;a<=10;a++)b(x+a*.85,.62+j*.6,z-13,.26,.18+.17*Math.cos(a+j)**2,.29,a%4?4:6,false)}b(x,0,z-7,3,1,1,8);b(x,1,z-7,1,.56,.58,5);sign(x,1.29,z-6.69,.97,'One Wish Willow','#af0928')}
if(i===2){sign(x+6,3.73,z+.24,6,"ITALIAN RESTAURANT","#ff4032");b(x,0,z,3,3,.25,1);for(let s of [-1,1])for(let d of [4,8])for(let j=0;j<17;j++)b(x+s*d+1.8*Math.cos(j*.196),.58+1.96*Math.sin(j*.196),z,.39,.32,.32,7,false);sign(x,4.15,z+.23,9,"Little Toni’s",'#ff302a','font-style:italic;font-family:Georgia');b(x+11,0,z+4,.18,8,.2,1);b(x+11,6,z+4,5,2,.34,0);sign(x+11,7.41,z+4.2,4.8,"Little Toni’s",'#f12527');sign(x+11,6.53,z+4.2,4,'COCKTAILS','#ffdf33','background:#492522')}
if(i===3){b(x,0,z-10,15,1.15,1,2);for(let j of [0,1])sign(x+(j?0:6),1.94,z+(j?-13.7:.25),6,"♦ BARKER'S PUB ♦",'#434d1b','background:repeating-linear-gradient(90deg,#a74527 0 4px,#ffa456 4px 65px);border:14px double #972516;padding:28px');b(x-6,0,z-6,2,1,2,2);for(let j=0;j<13;j++)b(x-6,1+j*.07,z-6,.48,.067,.42,5,false,j%2*1.57);b(x+13,0,z-10,2,1.6,3,4);for(let j=0;j<12;j++)b(x+14,4+.33*Math.sin(j),z-j,.12,.23,.14,6,false)} }
function build(){add(0,-44,0,{size:[4500,80,4500],passable:false,'water/body':{clear:5,waves:[.18,.32]}});shop(-165,-47,0);shop(-77,-25,1);shop(21,-25,2);shop(99,-25,3)
let id=0,pi=Math.PI
function put(x,z,n,r=0){return add(x,0,z,{nightBlock:n,rotation:[0,r,0]})}
function solid(x,z,w,d,h){add(x,h/2,z,{size:[w,h,d],passable:false})}
function car(x,z,r=0){put(x,z,50+id++%8,r);solid(x,z,r===pi/2?4.35:1.84,r===pi/2?1.84:4.35,1.38)}
let tenants=['DRY CLEANING','SUGAR CONE','LUNA   NAILS','VHS   •   RENTALS','DENTAL','AFTER HOURS','KEY CUTTING','PALMS   MARKET','24 HR LAUNDRY','RADIO REPAIR','SOL   TAQUERIA','ROYAL   DONUTS','HI-FI   AUDIO','LUCKY LANTERN','WEST   PHARMACY','MIDNIGHT CAFÉ','PAWN   &   LOAN','FLORIST','NEEDLEWORK','STUDIO   9','ARCADE','PIZZA  BY  SLICE','SMOKE   SHOP','VALLEY PRINT','EL  DORADO','SURF   SUPPLY','PET   GROOMING','PHONE FIX','EYE CLINIC','LOTUS   TEA','DANCE STUDIO','RIDGE BARBER','FRESH   JUICE','OAK   OPTICAL','WALK-IN TAX','COIN   WASH','SHOE REPAIR','PACIFIC   PHOTO','RAINBOW   INK','GOLDEN   WOK']
for(let [j,[x,z,s]] of stores.entries()){
 let n=30+(j*7%17),r=s===1?0:pi
 put(x,z,n,r);solid(x,z-s*6,10,12,4.9+n%4*.64)
 add(x,4,z+s*.32,{rotation:[0,r,0],text:tenants[j%40],style:`width:820px;text-align:center;font:900 66px ${j%3?'Arial':'Georgia'};color:${['#fff5bb','#ffa598','#9efaff'][j%3]};text-shadow:0 0 11px currentColor;`})
 if(j%2===1)lamp(x,2.9,z+s*2.1,19,35+j*19%175)
 if(j%3===1){b(x,0,z-s*13.2,2,1.3,1.6,4);b(x,1.3,z-s*13.2,2.1,.15,1.7,1)}
}
for(let [j,[x,z,s]] of homes.entries()){
 put(x,z,j*7%17+1,s===1?0:pi);solid(x,z,10.8,10,3.55);put(x+s*5,z+s*8,90+j%3);put(x-s*3,z+s*6.4,60)
 if(j%4===1)car(x-s*6.42,z+s*8,s===1?0:pi)
 if(z===104||z===-60){b(x,0,z-13,12,.04,7,0,false);b(x,.04,z-13,10,.04,5,3,false);if(j%3===0)lamp(x,1,z-13,9,200)}
}
prop(-190,94,4);solid(-190,94,13,10,3.6);put(-184,102,90);put(-206,104,91);put(-206,111,91);put(-209,114,80);put(-210,113,60);put(-187,114,70);put(-221,104,5);solid(-221,104,11,10,4);put(-213,112,90)
for(let j=-5;j<5;j++){
 let x=j*60+30
 for(let s of [-1,1]){
 let z=s*10.7;prop(x-12,z,1);prop(x+12,z,1);prop(x,z,3);lamp(x,6,z,54)
 for(let a of [-1,1]){b(x+a*15,0,s*11.65,18,.095,5,0,false);b(x+a*15,0,s*9.12,18,.14,.22,0,false);put(x+a*20,s*11,60);put(x+a*9,s*11,60)}
 put(x+16,z,70);put(x-16,s*12,80,s<0?0:pi);put(x-10,s*12,92)
 b(x-22,0,z,.18,5.6,.18,1);b(x-22,4.1,z,.65,1.6,.6,1);traffic.push(b(x-22,4.6,z,.72,.53,.64,9,false));b(x-22,5.76,z,4,.63,.15,4);if(s<0)sign(x-22,6.08,z+.09,3.81,'MAGNOLIA BLVD')
 }
 b(x+3,0,10,.24,10,.24,2);b(x+3,9,10,.22,.22,3,2);for(let a of [-1,0,1])for(let k=0;k<6;k++)b(x-22+10*k,9-.75*Math.sin((k+.5)*pi/6),10+a,10.04,.043,.043,1,false)
 if(j!==-4)car(x-5,35,pi/2)
 if(j!==-3&&j!==-2&&j!==1&&j!==0)car(x+13,-35,pi/2)
 for(let z of [40,128,-102,159]){put(x+20,z,90);put(x-18,z,91);prop(x,z,3);lamp(x,6,z,35);put(x+3,z,60)}
 for(let k=0;k<6;k++){let u=x-25+k*10,w=-140+12*Math.sin(u*.21);add(u,coast(u,w)-4.55,w,{nightBlock:91+k%2});add(u,coast(u,w)-5,w,{size:[6,3,4],boulevards:2})}
}
for(let x of [-270,-210,-150,-90,-30,30,90,150,210,270]){let z=x===-150?-73:-43;for(let k=-6;k<=6;k++)b(x+3*k,0,z,.087,.02,5,0,false);for(let k of [-5,-2,1,4])if(Math.abs(x+3*k+165)>6&&x!==90)car(x+3*k+1.5,z);put(x-20,z,91)}
for(let x of [-180,-174,-153,-147,-135,-126])car(x,-36)
for(let x of [-153,-135,-111,-92,-68,10,75,105]){put(x,-16,90);put(x+2,-16,60);b(x,.01,-16,5,.23,1.4,2,false);if(![-68,10,75].includes(x))car(x+5,-16)}
for(let x of [-158,-172,-82,-72,95,103,15,26]){let z=x< -120?-43:-22;put(x,z,60);put(x+2,z,80)}
for(let k=0;k<36;k++){let a=k*pi/18,x=30+17*Math.cos(a),z=84+26*Math.sin(a);b(x,0,z,2.7,.05,5.2,5,false,Math.atan2(-17*Math.sin(a),26*Math.cos(a)));if(k%4===0){put(x,z,80,-a-pi/2);put(x+2,z+2,90)}}
for(let j=0;j<3;j++){car(86+j*4,92);put(75+j*14,114,91)}
for(let j=0;j<16;j++){b(-189+j*3,.014,-36,.1,.018,6,0,false);let x=30+17*Math.sin(j*2.4),z=82+28*Math.cos(j*2.4);prop(x,z,2);if(j%4===0){b(x+2,0,z,2,.52,.7,2);lamp(x+2,3,z);prop(x+2,z+1,3)}}for(let j=0;j<35;j++)b(30+4*Math.sin(j*.29),0,50+j*2,3,.035,2.1,5,false)
b(-201,0,94,7,3.4,9,0);b(-201,0,108,6,.05,29,8,false);lamp(-190,2,101,14);b(-190,.01,111,1.56,.06,20,0,false);b(-201,0,98.55,5.8,2.68,.15,8,false);for(let i=0;i<8;i++)b(-201,.3+i*.31,98.64,5.8,.038,.06,1,false)
for(let s of [-1,1]){for(let k=0;k<12;k++)b(-190+s*(1.4+k*.4),0,114,.25,.87,.11,0,false);b(-190+s*3.6,.67,114,4.84,.09,.13,0,false);for(let k=0;k<4;k++)put(-190+s*(2+k),101,60)}
put(-193,110,90);put(-194,117,60);put(-193,117,60);put(-192,117,60);put(-188,107,80);for(let k=0;k<9;k++)b(-190,.04,102+k*1.8,1.74,.04,1.64,0,false);
for(let s of [-1,1]){b(90+s*15,3,85,9,3.7,47,0);b(90+s*10,3,85,2,.22,47,8);for(let j=0;j<10;j++){b(90+s*15,0,65+j*4.5,.42,3,.42,0);b(90+s*9,3.2,65+j*4.5,.1,1,.1,1,false);b(90+s*10.4,3.3,65+j*4.5,.13,2.2,1.3,2);b(90+s*10.3,5.6,65+j*4.5,.15,.25,.43,6,false)}b(90+s*9,4.17,85,.1,.1,46,1,false);for(let j=0;j<16;j++)b(90+s*8,0,100+j*.35,2,(j+1)*.2,.36,8);prop(90+s*5,73,1)}b(90,0,60,39,7,8,0);b(90,1,64,4,1,.5,8)
for(let j=-14;j<=14;j++){let x=j*21;b(x,.49,173,18,.39,.26,8);let z=-151+6*Math.sin(j);add(x,coast(x,z)-4,z,{boulevards:2});if(j%3===0)lamp(x,5,165,41)}for(let s of [-1,1])for(let j=-4;j<=6;j++)b(308*s,.48,j*24,.22,.48,20,8)
loops=['cdn/sfx-night-crickets-ocean-surf-and-snapping-twig-loop.mp3','cdn/sfx-warm-vinyl-crackle-indie-guitar-loop.mp3','cdn/sfx-bar-clatter-muffled-bass-loop.mp3','cdn/sfx-italian-restaurant-murmur-plates-loop.mp3','cdn/sfx-small-waves-folding-onto-sand-surf-foam-hiss-loop.mp3'].map(x=>sound(x,null,{gain:.001,loop:true}))}
export function step(){for(let p of having('player','voyage'))if(p.player===me){let v=p.voyage,a=v.seat?.at||p.at;if(a.space===13&&v.inGame&&v.mode>=3){if(!song)song=sound('cdn/can-u-sleep-with-me-ambient-knt009nx.mp3',null,{loop:true,gain:.31,group:'music'})}else if(song){song.stop(.4);song=null}if(a.space!==13||!v.inGame){if(list.length){for(let t of list)destroy(t);list=[];lamps=[];traffic=[];for(let s of loops)s.stop(.3);hint.style=pulse.style='display:none'}return}if(list.length&&!list[0].denseThird){for(let o of list)destroy(o);for(let s of loops)s.stop(.2);list=[];traffic=[];lamps=[]}if(!list.length){build();list[0].denseThird=true};let x=a.x,z=a.z,d=(u,b)=>Math.hypot(x-u,z-b),t=time.now;for(let [i,l] of traffic.entries()){let k=(t+i)%10<5?9:3;if(l.sunsetKit!==k)l.sunsetKit=k}
let gains=[.14,.26-d(-165,-52)*.01,.29-d(99,-31)*.014,.26-d(21,-28)*.01,.21-Math.min(330-Math.abs(x),190-Math.abs(z))*.006];loops.forEach((s,i)=>s.gain=Math.max(0,gains[i]));if(!v.seat&&(Math.abs(x)>380||Math.abs(z)>240||a.y< -16))p.at=[13,-165,5,-34];let k=[d(-165,-58),d(-77,-32),999,d(99,-35),d(-190,100)].findIndex(r=>r<4);if(d(-77,-25)<12&&t>last){last=t+16;sound('cdn/sfx-dry-twig-snap-low-cello-whisper.mp3')}
if(k>=0&&v.mode===3&&!v.seat){hint.style='position:absolute;bottom:21%;left:50%;transform:translateX(-50%);padding:12px;font:bold 15px Arial;'+smokedPanel;hint.text=t<until?'OBSESSION   /   '+(k===1?'ONE WISH WILLOW':'LBO  ·  CHAPTERS INACTIVE'):'E  /  △    '+(k===1?'Inspect One Wish Willow':stops[k][0]+'   /   Story hub');if(v.use.pressed||hint.press.pressed){until=t+2;sound('cdn/sfx-dry-twig-snap-low-cello-whisper.mp3');if(k===1)page.moment('Just one wish',4,3)}}else hint.style='display:none';pulse.style=k===1&&until>t?`position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 130px #df0028;opacity:${(until-t)*.4}`:'display:none'}}
