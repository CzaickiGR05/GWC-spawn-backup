import {home,hush,furnish} from './threshold'
export const buffers={valleyLens:new Float32Array(4)}
let song
import {coast,stops,stores,homes} from './magnolia'
import {sound} from 'lib/sound'
import {smokedPanel} from './colliderUI'
export const schema='bool',local=true
let list=[],lamps=[],traffic=[],loops=[],hint=spawn({style:'display:none',press:{}}),until=0,pulse=spawn({style:'display:none'}),last=0
function add(x,y,z,o){let t=spawn({at:[13,x,y+4,z],sunset:true,passable:true,...o,...(o.passable===false&&!o["water/body"]?{"physics/body":{shape:"box",fixed:true}}:{})});list.push(t);return t}
function b(x,y,z,w,h,d,c=0,solid=true,r=0){return add(x,y+h/2,z,{size:[w,h,d],sunsetKit:c,passable:!solid,rotation:[0,r,0]})}
function prop(x,z,i){if(i===3){add(x,0,z,{curbside:1,rotation:[0,z>0?Math.PI:0,0]});add(x,3.5,z,{size:[.23,7,.23],passable:false});return}if(i===1){let n=Math.abs(Math.round(x*.73+z))%5;add(x,0,z,{fanPalm:n});let h=10.7+n*.82;add(x,h/2,z,{size:[.42,h,.42],passable:false});return}add(x,0,z,{boulevards:i});if(i<4)b(x,0,z,.32,7,.32,i===3?1:2)}
function sign(x,y,z,w,text,col='#fff6c9',extra=''){add(x,y,z,{rotation:[0,0,0],text,style:`width:${100*w}px;text-align:center;font:900 ${Math.min(130,143*w/text.length)}px Arial;color:${col};text-shadow:0 0 9px ${col};${extra}`})}
function lamp(x,y,z,p=28,h=64){lamps.push(add(x,y,z,{color:[.87,h===208?.022:.095,h],'light/lamp':{range:p>30?12:p<10?5.6:9,intensity:p,castShadow:false}}))}
function shop(x,z,i){let c=[0,4,5,7][i],k=[3,4,2,2][i];b(x,0,z-7,21,.04,14,2);b(x,0,z-14,21,5,.3,c);b(x,4,z-7,21,.3,14,c);b(x,3,z,21,2.3,.38,c);b(x,3,z+.38,21.6,.35,1.4,k);b(x+4,4.3,z-6,3,1.25,3,8)
for(let s of [-1,1]){b(x+s*10.4,0,z-7,.24,5,14,c);b(x+s*6,0,z,9,.59,.3,i?7:0);for(let j=0;j<4;j++)b(x+s*(1.6+j*2.9),0,z,.18,3,.26,1);b(x+s*10,0,z+.4,.58,3,.64,2);for(let j=0;j<8;j++)b(x+s*10,j*.36,z+.4,.61,.045,.67,5,false);lamp(x+s*6,2.72,z+1,11,i?63:199);lamp(x+s*4,3,z-7,i===1?12:i===0?9:17,i===0?208:72);b(x+s*5,3.9,z-7,5,.07,.3,i?6:10,false)}
for(let s of [-1,1]){add(x+s*6,1.78,z,{style:'width:850px;height:235px;background:linear-gradient(120deg,#16334566,#9dfaff18 26%,#22445955 29%,#12375144);',rotation:[0,0,0]});}
for(let j=0;j<16;j++)b(x+9,j*.29,z-14.4,1,.13,.76,8);for(let s of [-1,1])b(x+9+s*.51,0,z-14.4,.09,5,.1,1);if(i===2)for(let j=0;j<7;j++)b(x+13+j*3,0,z-6,.09,.02,6,0,false)
if(!i){for(let j=-7;j<=7;j++){add(x+j*1.23,1.47,z-13.19,{style:'width:67px;height:88px;background:'+(j%2?'#b95120':'#eaba71')+';border-radius:47% 47% 46% 46%;text-align:center;color:#181321;font:800 42px Arial;',rotation:[0,0,0],text:'●'})}for(let j=0;j<4;j++)sign(x-9+j*.84,2.51,z-13.16,.8,['TOUR','ECHO','LIVE','1987'][j],'#fff5c5','padding:14px;background:#90392a');sign(x,4.36,z+.22,17,"CASSELL'S MUSIC",'#ff5f29');sign(x-9,3.74,z+.26,1.8,'901','#ee2615');sign(x+6,1.52,z+.2,7.9,'BUY   SELL   TRADE   REPAIR');sign(x-3,1.6,z+.2,2.1,'OPEN','#ff4149','background:#151224;border:5px solid cyan;border-radius:30%;');for(let j=-7;j<=7;j++){let u=x+j*1.23;b(u,1,z-13.6,.66,.76,.3,j%2?7:5,false);b(u,1.7,z-13.6,.15,1.3,.13,1,false);b(u,.1,z-13.35,.9,.72,.57,1);if(j%3===0)b(u,1.23,z-13.37,.26,.32,.04,1,false)}for(let a of [-7,-4,4,7]){b(x+a,0,z-7,1.6,1,6,2);for(let j=0;j<20;j++)b(x+a,.98,z-9.6+j*.28,1.38,.35,.07,(j*7)%9,false)}sign(x,2,z-10.49,3,'TRUE LOVE STORY','#fbf3ba','background:#532813');b(x,0,z-11,4,1,.82,2);b(x,1,z-11,1,.62,.12,3);b(x+1,1,z-11,.6,.08,.4,0);sign(x,1.31,z-10.9,.95,'OWL  /  HUB')}
if(i===1){sign(x,3.55,z+.77,7,'MAGICAL APOTHECARY','#ffe49a');sign(x-4,2.34,z+.28,1.25,'☘','#9ef224');for(let j=0;j<8;j++){b(x-6+j*.36,0,z-7,.27,1.25,.4,2);b(x-6+j*.36,1.24,z-7,.14,.12,.12,6,false);b(x+4+j*.35,0,z-8,.34,1.12,.48,4);b(x+4+j*.35,1.13,z-8,.32,.16,.44,7,false)}sign(x,4.1,z+.22,12,'The Green Man','#ffe484','font-family:Georgia');sign(x-6,1.7,z+.19,7,'Events, Classes, Rituals');sign(x+6,1.7,z+.19,7,'Supplies, Services');sign(x,2.81,z+.19,2,'824');for(let j=0;j<5;j++){b(x,.5+j*.6,z-13,19,.12,1,2);for(let a=-10;a<=10;a++)b(x+a*.85,.62+j*.6,z-13,.26,.18+.17*Math.cos(a+j)**2,.29,a%4?4:6,false)}b(x,0,z-7,3,1,1,8);b(x,1,z-7,1,.56,.58,5);sign(x,1.29,z-6.69,.97,'One Wish Willow','#af0928')}
if(i===2){sign(x+6,3.73,z+.24,6,"ITALIAN RESTAURANT","#ff4032");b(x,0,z,3,3,.25,1);for(let s of [-1,1])for(let d of [4,8])for(let j=0;j<17;j++)b(x+s*d+1.8*Math.cos(j*.196),.58+1.96*Math.sin(j*.196),z,.39,.32,.32,7,false);sign(x,4.15,z+.23,9,"Little Toni’s",'#ff302a','font-style:italic;font-family:Georgia');b(x+11,0,z+4,.18,8,.2,1);b(x+11,6,z+4,5,2,.34,0);sign(x+11,7.41,z+4.2,4.8,"Little Toni’s",'#f12527');sign(x+11,6.53,z+4.2,4,'COCKTAILS','#ffdf33','background:#492522')}
if(i===3){b(x,0,z-10,15,1.15,1,2);for(let j of [0,1])sign(x+(j?0:6),1.94,z+(j?-13.7:.25),6,"♦ BARKER'S PUB ♦",'#434d1b','background:repeating-linear-gradient(90deg,#a74527 0 4px,#ffa456 4px 65px);border:14px double #972516;padding:28px');b(x-6,0,z-6,2,1,2,2);for(let j=0;j<13;j++)b(x-6,1+j*.07,z-6,.48,.067,.42,5,false,j%2*1.57);for(let j=0;j<12;j++)b(x+14,4+.33*Math.sin(j),z-j,.12,.23,.14,6,false)} }
function build(){add(0,-44,0,{size:[4500,80,4500],passable:false,'water/body':{clear:5,waves:[.18,.32]}});shop(-165,-47,0);shop(-77,-25,1);shop(21,-25,2);shop(99,-25,3)
let id=0,pi=Math.PI
function block(x,y,z,w,h,d,rx=0,ry=0,rz=0){add(x,y,z,{size:[w,h,d],passable:false,rotation:[rx,ry,rz]})}
function roof(x,z,w,d,h,k,y,turn=false){let angle=Math.atan(h/d);for(let s of [-1,1]){
 let count=k===w?1:6
 for(let j=0;j<count;j++){let q=(j+.5)/count;block(x+(turn?s*d*q:0),y+h*(1-q)-.08,z+(turn?0:s*d*q),2*(k+(w-k)*q),.17,Math.hypot(h,d)/count+.03,s*angle,turn?pi/2:0)}
 if(k<w)for(let j=0;j<6;j++){let q=(j+.5)/6;block(x+s*(k+(w-k)*q),y+h*(1-q)-.08,z,Math.hypot(w-k,h)/6+.02,.17,d*2*q,0,0,-s*Math.atan(h/(w-k)))}
}}
roof(-195,101,6.34,6.85,1.62,6.34*.38,3.84);roof(-206,94,3.45,4.53,1,3.45*.38,3);block(-195,8.18-4,106,3,1.38,2.55);roof(-195,105,2.7,1.88,.59,2.7,4.76,true);block(-197.87,5.75,99,.92,1.52,.8);block(-195,3.35,106.47,11.35,.42,2.54)
for(let s of [-1,1]){block(-195+s*3.27,.68,106.97,4.24,1.52,.17);for(let u of [1.21,5.33])block(-195+s*u,1.88,106.96,.18,2.79,.19);block(-195+s*3.44,.33,107.6,4.51,.66,.81)}
for(let [x,z] of [[-165,-47],[-77,-25],[21,-25],[99,-25]])for(let s of [-1,1])block(x+s*5.97,1.8,z,8.95,2.44,.16)

for(let [x,z,s] of stores){let n=30+(stores.findIndex(a=>a[0]===x&&a[1]===z)*7%17);block(x,3.22,z+s*.71,9.56,.36,1.4);block(x+2*s,5.52+n%4*.64,z-s*5,2.5,1.19,2.2)}
function put(x,z,n,r=0){if(n>=90||n===60){let rad=n===60?.67:n===91?1.48:3.71;if(!clear(x,z,rad,rad))return;}if(n>=90)solid(x,z,.46,.46,3.8);else if(n===80)block(x,.45,z,1.9,.9,.6,0,r);else if(n===70)solid(x,z,1.5,.71,1.06);return add(x,0,z,{...(n===70||n===80?{curbside:n===70?6:11}:{nightBlock:n}),rotation:[0,r,0]})}
function solid(x,z,w,d,h){add(x,h/2,z,{size:[w,h,d],passable:false})}
function car(x,z,r=0){put(x,z,50+id++%8,r);solid(x,z,r===pi/2?4.35:1.84,r===pi/2?1.84:4.35,1.38)}
const access=[[-195,108,117.1,1.25],[-206,98,118.7,3.55]]
for(let x of [-270,-210,90,150,210,270]){for(let i=-12;i<=12;i++)b(x+i*1.9,0,-47.96,1.887,.026,1.94,0,false)}
for(let [x,z,s] of [...homes,[-221,104,1]]){let end=z+s*({65:15.6,104:14.6,143:17.6,'-89':14.6,'-60':13}[z]);for(let [u,v,w] of [[x,z+s*5,1.09],[x-s*6.47,z-s*6,1.85]])access.push([u,Math.min(v,end),Math.max(v,end),w])}
function clear(x,z,w,d){return !access.some(([u,a,b,r])=>Math.abs(u-x)<r+w&&z+d>a&&z-d<b)}
function garden(x,z,n,r=0){if(n<20&&!clear(x,z,n<5?2.7:2.12,n<5?2.7:1.12))return;add(x,0,z,{arroyo:n,rotation:[0,r,0]});if(n<5)solid(x,z,.32,.32,2.55);if(n>=20)block(x,.75,z,2.19,1.5,1.54,0,r)}
for(let j=-5;j<5;j++){
 let x=j*60+30
 if(j!==0&&j!==1){for(let k=0;k<9;k++){let u=x-20+k*5,v=79+2.21*Math.sin(k*2.31+j);if(k%3!==1)garden(u,v,(k+j+8)%5);garden(u-1,v+1,5+(k+j+8)%5);garden(u+1,84,6+k%3)}
 if(j===-4)for(let k=-3;k<4;k++){garden(x+k*6,87,1+(k+3)%4);garden(x+k*6,89,6+k%2)}}
 for(let k of [-19,-7,6,18]){garden(x+k,134,5+(k+20)%5);garden(x+k,154,6+(k+j+25)%4);if(k===6||k===-19)garden(x+k,133,2+(j+5)%3)}
 if(j< -3||j>=1)for(let k of [-18,-4,13]){garden(x+k,-81,1+(k+20)%4);garden(x+k+2,-80,7)}
 for(let k of [-16,14])garden(x+k,38,6+(j+5)%3)
}
for(let [x,z] of [[-209,104],[-188,91],[-213,94],[-188,104],[8,68],[51,61],[12,109],[50,108],[67,114],[112,113]]){garden(x,z,2);garden(x+1,z+1,7)}
for(let [x,z] of [[-173,-63],[-170,-63],[-85,-41],[14,-41],[106,-41],[112,-34],[-139,-63]])garden(x,z,20+Math.abs(x)%3,Math.PI)
// Magnolia service courts. Keep the east-west parking aisle open.
for(let [n,x,z,w,d,h,title] of [[0,-90,-70,32,12,5.7,'VALLEY  TIRE   •   BRAKES   &   ALIGNMENT'],[1,-30,-70,28,10,4.5,'TAQUERÍA   LAS   PALMAS'],[2,30,-69,34,14,8,'STAGE   12    /    SCENIC   WORKS']]){
 function kit(u,v,k,W,D,H){add(x+u,0,v,{backlot:k});block(x+u,H/2,v,W,H,D)}
 d*=.5;kit(0,z,n,w+.26,d*2+.58,h+.45);sign(x,h-.42,z+d+.33,w*.69,title,'#fff2cd','letter-spacing:5px')
 for(let a of [-1,1]){block(x+a*(w/2-5),h+.87,z-2,3,1.18,2.8);lamp(x+a*9,3.35,z+d+1.32,n===1?39:29,n===1?48:80);garden(x+a*20,z-2,20+n,pi/2);prop(x+a*19,-57,1);kit(a*19,-57,5,6,3.25,.16);garden(x+a*17,-57,7);garden(x+a*21,-57,6);for(let k=0;k<7;k++){let u=x+a*(2+3*k);garden(u,-78.86,k%3?5+k%4:2)} }
 if(n===1){for(let u of [-11,0,11]){solid(x+u,-51,.14,.14,4.71);lamp(x+u,3.27,-56,16,58)}for(let u of [-8,-4,4,8])for(let v of [-60,-56,-52])kit(u,v,3,2.4,1.82,.85);block(x,2.96,-63.9,27,.19,2,.34);b(x,0,-57,28,.042,17,2,false)}
 else{for(let j=-2;j<=2;j++)if(n===0?j<1:j%2===0){let u=j*w*.191;for(let a of [-1,1])solid(x+u+a*w*.09,z+d+.87,.19,.19,1.1);for(let a of [-1,1])b(x+u+a*1.58,0,z+d+4,.085,.024,6,0,false);if(j!==0)car(x+u,z+d+4)}
 if(!n){for(let j=0;j<5;j++)kit(5+j*1.06,-62,4,.82,.82,1);car(x+11,-56,pi/2)}else{for(let u of [-6,6])for(let k=0;k<3;k++){b(x+u,0,-60+k*1.4,2.32,1.21,1.25,2);for(let a of [-1,1])b(x+u+a*.76,0,-60+k*1.4,.066,1.24,1.28,1,false)}}}
}
let tenants=['DRY CLEANING','SUGAR CONE','LUNA   NAILS','VHS   •   RENTALS','DENTAL','AFTER HOURS','KEY CUTTING','PALMS   MARKET','24 HR LAUNDRY','RADIO REPAIR','SOL   TAQUERIA','ROYAL   DONUTS','HI-FI   AUDIO','LUCKY LANTERN','WEST   PHARMACY','MIDNIGHT CAFÉ','PAWN   &   LOAN','FLORIST','NEEDLEWORK','STUDIO   9','ARCADE','PIZZA  BY  SLICE','SMOKE   SHOP','VALLEY PRINT','EL  DORADO','SURF   SUPPLY','PET   GROOMING','PHONE FIX','EYE CLINIC','LOTUS   TEA','DANCE STUDIO','RIDGE BARBER','FRESH   JUICE','OAK   OPTICAL','WALK-IN TAX','COIN   WASH','SHOE REPAIR','PACIFIC   PHOTO','RAINBOW   INK','GOLDEN   WOK']
for(let [j,[x,z,s]] of stores.entries()){
 let n=30+(j*7%17),r=s===1?0:pi
 put(x,z,n,r);solid(x,z-s*6,10,12,4.9+n%4*.64)
 add(x,4,z+s*.32,{rotation:[0,r,0],text:tenants[j%40],style:`width:820px;text-align:center;font:900 66px ${j%3?'Arial':'Georgia'};color:${['#fff5bb','#ffa598','#9efaff'][j%3]};text-shadow:0 0 11px currentColor;`})
 if(j%2===1)lamp(x,2.9,z+s*2.1,19,35+j*19%175)
 if(j%3===1)garden(x,z-s*13.45,20+j%4,r+pi)
}
function neighbor(j,x,z,s){let r=s===1?0:pi;for(let n of [j%16,16+(Math.floor(j/16)*5+j*7)%16,(z===-60?96:z===104?(j<123?80:48):z===65?64:z===-89?48:32)+(j*3+7)%16])add(x,0,z,{neighborsWest:n,rotation:[0,r,0]});solid(x,z,10.8,10,3.55);let u=j%16,v=(Math.floor(j/16)*5+j*7)%16,wide=u%3===0?3.2:4.84
roof(x,z,5.73,5.72,1.24+v%5*.26,v%3===0?1.76:5.73,3.58,v%3===1)
let cx=v%2?3:-3;block(x+s*(v%3===1?-2:cx),5,z+s*(v%3===1?-cx:-2),.88,1.88,.9)
if(v%4<2)block(x+(v%3===1?s*3.7:0),3.53+(1.24+v%5*.26)*.55,z+(v%3===1?0:s*3.7),2.5,(1.24+v%5*.26)*.65,2.5)
block(x,2.86,z+s*5.93,wide*2+.4,.24,2.52);if(j<123&&(z===104||z===-60)){b(x,0,z-17.6,15.3,1.44,.14,2);for(let side of [-1,1])b(x+side*7.55,0,z-12.26,.11,1.36,10.7,2)}else solid(x,z-s*7,15.22,.15,1.39);solid(x+s*7.55,z-s*.48,.15,13,1.31)
for(let a of [-1,1]){solid(x+a*3.23,z+s*10,4.12,.25,.84);solid(x+a*(2.56+.15*((j*3+7)%16%5)),z+s*7.58,2.64,.83,.72);for(let h of [1.25,wide-.16])solid(x+a*h,z+s*6.69,.19,.2,2.79);if(u%4!==1)solid(x+a*(wide+1.12)/2,z+s*6.69,wide-1,.13,1.05)}
if(j%3===1)lamp(x+s,2,z+s*5.74,3.4,62)}
for(let [j,[x,z,s]] of homes.entries()){
 neighbor(j,x,z,s);put(x+s*3.45,z+s*8.41,91);put(x-s*3,z+s*8.8,60)
 if(j%4===1)car(x-s*6.42,z+s*8,s===1?0:pi)
 if(z===104||z===-60){let v=z-13;add(x,-1.13,v,{size:[10,2.16,5],passable:true,'water/body':{waves:[.027,.65],clear:4,meet:.05},color:[.76,.12,202]});b(x,-2.15,v,10.3,.16,5.3,3);for(let s of [-1,1]){b(x,-2.04,v+s*2.65,10.3,2,.3,8);b(x+5.15*s,-2.04,v,.3,2,5,8);b(x,-.09,v+s*3.04,12,.15,1.08,0);b(x+5.5*s,-.09,v,1,.15,5,0)}lamp(x,.23,v,1.2,200)}
}
add(-195,0,100,{freemanPlace:true});furnish(add,block,lamp);solid(-206,94,6,8,3);b(-195,0,106,11, .50,2.2,2);add(-191.04,2,110,{size:[.82,4,.82],passable:false,"physics/body":{fixed:true,shape:"capsule"}});add(-191,0,110,{porchOak:true});for(let j=0;j<3;j++)b(-195,0,107.26+j*.34,2.24,.38-j*.12,.34,2);for(let s of [-1,1]){solid(-195+s*3.26,106.96,4.24,.16,1.48);block(-191+s*.73,3.55,110,.44,2.5,.44,0,0,-s*.56)}lamp(-194.1,2.42,105.91,1.7,69);lamp(-195,2.7,106.4,1.3,70);neighbor(123,-221,104,1);put(-212,112,91)
for(let j=-5;j<5;j++){
 let x=j*60+30
 for(let s of [-1,1]){
 let z=s*10.7;prop(x-12,z,1);prop(x+12,z,1);prop(x,z,3);lamp(x,6,z,86,62)
 for(let a of [-1,1]){b(x+a*15,0,s*11.65,18,.095,5,0,false);b(x+a*15,0,s*9.12,18,.14,.22,0,false);put(x+a*20,s*11,60);put(x+a*9,s*11,60)}
 put(x+16,z,70);put(x-16,s*12,80,s<0?0:pi);put(x-10,s*12,92)
 let u=x-22,r=s>0?pi:0
 add(u,0,z,{curbside:2,rotation:[0,r,0]});solid(u,z,.22,.22,6);traffic.push(add(u,0,z,{curbside:3,rotation:[0,r,0]}));for(let f of [-1,1])add(u,5.79,z+f*.08,{rotation:[0,f<0?pi:0,0],text:'MAGNOLIA BLVD',style:'font:700 33px Arial;color:#eefcff;letter-spacing:1px'})
 add(x+21,0,s*9.69,{curbside:7});solid(x+21,s*9.69,.4,.4,.92);add(x+14,0,s*9.12,{curbside:9})
 }
 add(x+3,0,10,{curbside:8});solid(x+3,10,.29,.29,10)
 if(j!==-4)car(x-5,35,pi/2)
 if(j!==-3&&j!==-2&&j!==1&&j!==0)car(x+13,-35,pi/2)
 for(let z of [40,128,-102,159]){put(x+20,z===128?130:z,90);put(x-18,z===128?130:z,91);prop(x+3.6,z,3);lamp(x+3.6,6,z,59,65);put(x-3,z,60)}
 for(let k=0;k<66;k++){let u=x-30+k*.9,w=-116-43*(.5+.49*Math.sin(u*17.83+k*.75));if(Math.abs(w+132+9*Math.sin(u*.052))<3.1)continue;let y=coast(u,w)-4,r=.55+.48*Math.sin(u*.61)**2;if(k%18===2){add(u,y-.32,w,{nightBlock:90,size:[.53,.45,.53]});block(u,y+1,w,.29,2.3,.29)}else if(k%7===0){add(u,y-.58,w,{chaparral:2,size:[r*2,r*2,r*2],passable:false})}else add(u,y-.28,w,{chaparral:k%2,size:[r,r,r]})}
}
for(let x of [-270,-210,-150,-90,-30,30,90,150,210,270]){let z=x===-150?-73:-43;for(let k=-6;k<=6;k++)b(x+3*k,0,z,.087,.02,5,0,false);for(let k of [-5,-2,1,4])if(Math.abs(x+3*k+165)>6&&x!==90&&clear(x+3*k+1.5,z,1,3))car(x+3*k+1.5,z);put(x-20,z,91)}
for(let x of [-180,-174,-153,-147,-135,-126])car(x,-36)
for(let x of [-153,-135,-111,-92,-68,10,75,105]){put(x,-16,90);put(x+2,-16,60);b(x,.01,-16,5,.23,1.4,2,false);if(![-68,10,75].includes(x))car(x+5,-16)}
for(let x of [-158,-172,-82,-72,95,103,15,26]){let z=x< -120?-43:-22;put(x,z,60);put(x+2,z,80)}
for(let k=0;k<36;k++){let a=k*pi/18,x=30+17*Math.cos(a),z=84+26*Math.sin(a);b(x,0,z,2.7,.05,5.2,5,false,Math.atan2(-17*Math.sin(a),26*Math.cos(a)));if(k%4===0){put(x,z,80,-a-pi/2);put(x+2,z+2,90)}}
for(let j=0;j<3;j++){car(86+j*4,92);put(75+j*14,114,91)}
for(let j=0;j<16;j++){b(-189+j*3,.014,-36,.1,.018,6,0,false);let x=30+17*Math.sin(j*2.4),z=82+28*Math.cos(j*2.4);prop(x,z,2);if(j%4===0){b(x+2,0,z,2,.52,.7,2);lamp(x+2,3,z);prop(x+2,z+1,3)}}for(let j=0;j<35;j++)b(30+4*Math.sin(j*.29),0,50+j*2,3,.035,2.1,5,false)
add(90,0,0,{dingbat:true});solid(90,60,39,8,6.8);solid(90,65,3.8,.6,1.72);block(90,3.11,65,18,.22,2);sign(90,5.85,64.29,8,'V A L L E Y   C O U R T','#8bffff','background:#173634;padding:10px')
for(let s of [-1,1]){let x=90+s*15;solid(x,73,9,18,6.8);solid(x,104,9,8,6.8);block(x,4.9,91,9,3.8,18);solid(x+s*4.29,91,.42,18,3);block(90+s*9.39,3.11,86,2.26,.22,44);block(90+s*9.45,6.52,86,2.36,.16,44);block(90+s*8.31,3.75,83,.09,1.05,34);block(90+s*8.31,3.75,105,.09,1.05,6);block(90+s*7.35,3.11,101,2.1,.22,2);for(let k=0;k<18;k++)b(90+s*7.35,0,107.95-k*.34,1.8,(k+1)*3.22/18,.345,0);for(let a of [-1,1])block(90+s*7.35+a*.88,2.11,105.06,.07,1.02,6.92,.485);for(let z of [65,70,75,80,82,88,94,100,107.8])solid(90+s*8.53,z,.32,.32,6.44);for(let z of [82,88,94,100])solid(90+s*10.86,z,.52,.52,3);solid(x,108.8,9,1.11,.88);for(let z of [71,82,94,104]){lamp(90+s*9,5.43,z,10);lamp(90+s*9,2.33,z,7)}prop(90+s*5,73,1);lamp(x,3.2,110,19);for(let z of [85,97])car(x,z,pi/2)}
for(let j=-14;j<=14;j++){let x=j*21;add(x,0,173,{curbside:10});solid(x,173,18,.28,.88);if(j%3===0)lamp(x,5,165,41)}for(let s of [-1,1])for(let j=-4;j<=6;j++){add(308*s,0,j*24,{curbside:10,rotation:[0,pi/2,0]});solid(308*s,j*24,.28,18,.88)}
loops=['cdn/sfx-night-crickets-ocean-surf-and-snapping-twig-loop.mp3','cdn/sfx-warm-vinyl-crackle-indie-guitar-loop.mp3','cdn/sfx-bar-clatter-muffled-bass-loop.mp3','cdn/sfx-italian-restaurant-murmur-plates-loop.mp3','cdn/sfx-small-waves-folding-onto-sand-surf-foam-hiss-loop.mp3'].map(x=>sound(x,null,{gain:.001,loop:true}))}
export function step(){for(let p of having('player','voyage'))if(p.player===me){let v=p.voyage,a=v.seat?.at||p.at;if(a.space===13&&v.inGame&&v.mode>=3){if(!song)song=sound('cdn/can-u-sleep-with-me-ambient-knt009nx.mp3',null,{loop:true,gain:.31,group:'music'})}else if(song){song.stop(.4);song=null}if(a.space!==13||!v.inGame){p.homeStride=null;hush();if(list.length){for(let t of list)destroy(t);list=[];lamps=[];traffic=[];for(let s of loops)s.stop(.3);hint.style=pulse.style='display:none'}return}if(list.length&&!list[0].clearKitchen){for(let o of list)destroy(o);for(let s of loops)s.stop(.2);list=[];traffic=[];lamps=[]}if(!list.length){build();list[0].clearKitchen=true};let x=a.x,z=a.z,d=(u,b)=>Math.hypot(x-u,z-b),t=time.now;for(let [i,l] of traffic.entries()){let f=(t+Math.floor(i/2)*.9)%14,k=f<7?5:f<9?4:3;if(l.curbside!==k)l.curbside=k}
let gains=[.14,.26-d(-165,-52)*.01,.29-d(99,-31)*.014,.26-d(21,-28)*.01,.21-Math.min(330-Math.abs(x),190-Math.abs(z))*.006];let indoors=home(p,hint);loops.forEach((s,i)=>s.gain=Math.max(0,gains[i])*(1-.96*indoors));if(song)song.gain=.31-.26*indoors;if(!v.seat&&(Math.abs(x)>380||Math.abs(z)>240||a.y< -16))p.at=[13,-165,5,-34];let k=[d(-165,-58),d(-77,-32),999,d(99,-35),999].findIndex(r=>r<4);if(d(-77,-25)<12&&t>last){last=t+16;sound('cdn/sfx-dry-twig-snap-low-cello-whisper.mp3')}
let lens=buffers.valleyLens,j=v.hero===23?p.wish:null,um=j?.um>t,will=k===1&&until>t
lens[0]=Math.min(1,Math.max(0,um?.68:0,(j?.punch-t)*7||0,(j?.snap-t)*2||0,k>=0?(until>t?.84:.27):0));lens[1]=will?Math.min(1,(until-t)*2):um?.88:0
lens[2]=Math.min(1,Math.max(0,8.2-a.y)*Math.max(0,Math.min(1,Math.max(Math.min(10.4-Math.abs(x+77),7.5-Math.abs(z+32)),Math.min(10.4-Math.abs(x+165),7.5-Math.abs(z+54))))));gpu.writeBuffer(lens)
if(k>=0&&v.mode===3&&!v.seat){hint.style='position:absolute;bottom:21%;left:50%;transform:translateX(-50%);padding:12px;font:bold 15px Arial;'+smokedPanel;hint.text=t<until?'OBSESSION   /   '+(k===1?'ONE WISH WILLOW':'LBO  ·  CHAPTERS INACTIVE'):'E  /  △    '+(k===1?'Inspect One Wish Willow':stops[k][0]+'   /   Story hub');if(v.use.pressed||hint.press.pressed){until=t+2;sound('cdn/sfx-dry-twig-snap-low-cello-whisper.mp3');if(k===1)page.moment('Just one wish',4,3)}}pulse.style=k===1&&until>t?`position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 130px #df0028;opacity:${(until-t)*.4}`:'display:none'}}
