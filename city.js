import {coastBuild} from './california'
import {launch} from './flagship'
import {jersey} from "./jersey"
import {newsroom} from './pressRoom'
import {links,highway,crossings,parkway} from './linksNY'
import {kitchen} from './kitchen'
import {column,outerZone,outerNY} from './land/ground'
import {owls} from './marvel'
const steel=[.58,.044,236],glass=[.48,.078,235],cream=[.81,.037,81],dark=[.29,.028,252],brick=[.52,.105,36],red=[.59,.21,24],green=[.51,.12,143]
function box(x,y,z,w,h,d,c=steel,k=3,r=0,roll=0,solid=true){return spawn({ny:true,highrise:k,at:[7,x,y,z],size:[w,h,d],rotation:[0,r,roll],color:c,passable:!solid})}
function sign(x,y,z,text,font=94,color='#ffe29f'){spawn({ny:true,passable:true,at:[7,x,y,z],rotation:[0,0,0],style:`white-space:nowrap;font:1000 ${font}px Arial;color:${color};background:#0d2030;padding:16px 30px;text-shadow:0 0 9px ${color}`,text})}
function tree(x,z,t=1,y=0){spawn({ny:true,borough:Math.abs(Math.floor(x+z))%5,passable:true,at:[7,x,y,z],size:[t,t,t]})}
export function clear(){for(let t of having('ny')){t.engine?.stop(.1);destroy(t)}}
import {prison} from './prison'
import {strand} from './midwayNY'
import {build as westernShore} from './latveria'
import {plateau} from './giza'
export function build(){coastBuild();plateau();westernShore();jersey();launch()
spawn({ny:true,libertyHarbor:true,at:[7,-3894,0,522],passable:false});
for(let i=0;i<124;i++){let a=i*2.39996,r=.54+.215*(i*.618%1),z=Math.cos(a)*r*100,x=Math.sin(a)*r*139-.27*z;if(Math.hypot(x-36,z-12)>53&&Math.abs(z-12)>8&&Math.abs(x-36)>8)tree(x-3930,z+510,.83+i%7*.12)}
for(let i=0;i<21;i++){let z=603+3*i;box(-3894,.31,z,8,.44,3.01,steel);for(let s of [-1,1]){box(-3894+s*3.8,-1,z,.23,5,.23,dark);box(-3894+s*3.8,1.47,z,.12,.13,3.01,cream)}}box(-3894,.31,668,44,.44,10,steel);sign(-3894,3.8,600,'L I B E R T Y   I S L A N D',81)
strand(box,sign,tree)

for(let j=0;j<3;j++){let o=owls[41+j];spawn({ny:true,spireNY:j+1,at:[7,o.x,0,o.z],passable:false});sign(o.x,7.3,o.z+30.54,o.name.toUpperCase(),111)}
for(let i=-5;i<=0;i++)for(let j=-4;j<=6;j++){
 if(!(i< -2&&j>=-4&&j<=4||j===5&&i>=-3&&i<=0||j===6&&i===-2)||i>=-4&&j>=0&&j<=2||i===-3&&j===3)continue
 let x=-3000+80*i,z=j*80
 for(let d of [-1,1]){let h=11+3.35*(Math.abs(i*73+j*113+17*d)%36),a=x+d*15
 box(a,h/2,z,27,h,48,d===1?steel:brick,1);box(a,h,z,27.45,.7,48.5,cream);box(a,h+3,z-8,10,6,13,dark);box(a,2.4,z+24,6,4.5,1,dark);box(a,4.75,z+25,8,.35,3,cream);tree(a+6,z+26,1.4)}
}
prison(box,sign,tree);
// Central Park mall and reservoir
for(let i=1;i<1030;i++){let a=i*.618034%1*132-66,b=i*.41713%1*292-146,D=Math.hypot(a/46,(b+86)/39),k=Math.abs(a-9*Math.sin(b*.048));if(D<1.25||Math.abs(Math.abs(a)-54+5*Math.sin(b*.063))<4||Math.abs(b-10*Math.cos(a*.063))<4||k<5&&b> -48||Math.abs(b+86)<4&&Math.abs(a)>43||Math.hypot(a+17,b-56)<28||Math.hypot(a-40,b+40)<14)continue;tree(a-3040,b-200,.57+.94*(i*.137%1),column(a-3040,b-200,7)-.31)}
for(let j=0;j<11;j++)for(let side of [-1,1]){let b=14+12*j,a=9*Math.sin(b*.048)+side*4.4,x=a-3040,z=b-200;tree(x,z,1.28);box(x,.89,z+4,.63,.14,2.33,brick);for(let d of [-.85,.85])box(x,.57,z+4+d,.51,.62,.11,dark);box(x+side*.31,1.2,z+4,.09,.58,2.3,brick);box(x,2.31,z-4,.116,4.12,.116,dark);box(x,4.51,z-4,.41,.58,.41,cream);box(x,4.84,z-4,.54,.12,.54,dark)}
sign(-3046,2.45,-50,'CENTRAL PARK   /   THE MALL',55);box(-3046,1.37,-50,.17,2.5,.19,dark)

for(let j=0;j<7;j++)for(let k=-3;k<3;k++){
 let R=142+j*18,D=Math.PI/6,N=Math.round(R*D/2.8)
 for(let i=3;i<N-3;i++)for(let side of [-1,1]){
 let n=Math.abs(Math.sin((k+4)*1347+i*533+j*877+side*31)*7951);if(n%1>=.126||Math.abs(i+.5-N/2)<1.1&&j%2===0)continue
 let angle=(k+(i+.5)/N)*D,r=R+side*2.78
 spawn({ny:true,passable:false,taxi:Math.floor(n)%5,rotation:[0,Math.PI/2-angle+(side>0?0:Math.PI),0],at:[7,r*Math.cos(angle)-2160,.28,r*Math.sin(angle)+60]})}
 if(j%2)continue
 let a=(k+.5)*D,x=R*Math.cos(a)-2160,z=R*Math.sin(a)+60
 box(x,5.7,z,.21,11,.21,dark);box(x,11.2,z,4,.19,.26,steel);for(let side of [-1,1])box(x+side*1.74,11.07,z,.94,.16,.61,cream);box(x,.76,z,.72,.96,.72,[.85,.14,78]);sign(x,5,z+.19,'P  '+String.fromCharCode(68+k)+(1+j/2),76)
}
for(let i=0;i<160;i++){let x=-12-130*((i*.618034)%1),z=Math.sin(i*71)*246;if(Math.hypot(x,z)>140&&Math.abs(z+180)>15&&Math.abs(z-140)>15)tree(x-2160,z+60,1.04+.38*Math.sin(i),column(x-2160,z+60,7)-.31)}
// Groves on the new waterfront parks. Keep the walking loop clear.
for(let i=1;i<=930;i++){
 let t=i*.61803399%1,l=i*.433801%1,u=-212+t*345,z=380+165*l
 if(i>485){u=186+t*26;z=-352+192*l}
 if(i>564){let r=264+l*22;u=840+r*Math.sin(t*Math.PI);z=60+r*Math.cos(t*Math.PI)}
 if(i<=485&&z<530)continue;if(i<=485&&Math.abs(Math.hypot((u+64)*.91,z-375)-115)<5)continue
 let y=column(u-3000,z,7);if(y>.32&&Math.sin(z*.09+u*.064)+Math.cos(u*.13-z*.02)>-.44)tree(u-3000,z,.65+(i*.3589%1)*1.13,y-.34)
}
// Low walk-ups, relief parks and wooded margins across the outer boroughs.
for(let [x0,x1,z0,z1,n] of [[200,520,520,920,5],[360,760,-1640,-1400,8],[1160,1240,120,440,4]]){
 for(let x=x0;x<=x1;x+=80)for(let z=z0;z<=z1;z+=80){if(outerNY(x,z)<53||highway(x,z)[0]<31)continue
 for(let dx of [-16,16])for(let dz of [-17,17]){let seed=Math.abs(Math.floor(Math.sin(x*23+dx+z+dz*7)*20219)),h=4.61+3.35*(1+seed%n),u=x+dx-3000,w=z+dz
 if(seed%8===0)continue
 spawn({ny:true,districtNY:Math.round((h-4.61)/3.35),at:[7,u,0,w],passable:true});box(u,h/2,w,24,h,22,seed%3===0?steel:brick,1);box(u,h+.2,w,24.55,.44,22.55,dark);box(u+3,h+1,w,6,1.66,5,steel);box(u,1.84,w+11.15,3,3.2,.4,dark);box(u,3.55,w+12,4,.22,2.3,cream);tree(u+10,w+12,.87)
 }
 }}
// Street-facing Staten Island terraces, setting out along the contour instead of lots on axes.
let homes=[]
for(let [a,b,c,d] of parkway){let r=Math.atan2(b-d,c-a),C=Math.cos(r),S=Math.sin(r);for(let side of [1,-1]){let x=(a+c)/2+side*30*S,z=(b+d)/2+side*30*C;if(outerNY(x,z)<30||highway(x,z)[0]<28||homes.some(([u,v])=>Math.hypot(u-x,v-z)<36)||Math.sin(x*12)<-.54)continue;homes.push([x,z]);let R=r+(side>0?Math.PI:0),n=1+Math.floor(Math.abs(Math.sin(z*8))*2.9),h=4.61+n*3.35;spawn({ny:true,districtNY:n,at:[7,x-3000,0,z],rotation:[0,R,0],passable:true});box(x-3000,h/2,z,24,h,22,n===1?cream:brick,1,R);box(x-3000,h,z,24.48,.41,22.43,dark,3,R);box(x-3000+Math.sin(R)*11,1.7,z+Math.cos(R)*11,3,3.25,.35,dark,3,R);box(x-3000+Math.sin(R)*15,.3,z+Math.cos(R)*15,3.2,.12,8.4,steel,3,R);tree(x-3000-15*C,z+15*S,1.21)}}
for(let j=0;j<3200;j++){let x=-1050+800*(j*.61803399%1),z=737+775*(j*.386173%1);if(outerNY(x,z)<6||highway(x,z)[0]<17||homes.some(([a,b])=>Math.hypot(a-x,b-z)<18)||Math.cos(x*.04+z*.027)+Math.sin(z*.063)<.27)continue;tree(x-3000,z,.64+.97*(j*.1763%1),column(x-3000,z,7)-.37)}
for(let j=1;j<8900;j++){let x=j*.61803399%1*2510-1100,z=j*.37711237%1*3320-1730;if(x< -830&&z<370||z>939&&x> -228||!outerZone(x,z)||outerNY(x,z)<9||z< -680&&z> -1210&&x>390||x>175&&x<580&&z>450&&z<1170||z< -1375&&x>320&&x<820||x>1130&&z>70&&z<510)continue
 let y=column(x-3000,z,7);if(y>.2&&highway(x,z)[0]>15&&Math.sin(x*.053)+Math.sin(z*.041)>-.39)tree(x-3000,z,.93+(j%12)*.105,y-.35)}
for(let tier=0;tier<4;tier++)spawn({ny:true,bleachers:tier,at:[7,-2160,0,60],passable:true})
spawn({ny:true,shea:true,at:[7,-2160,0,60],passable:false});sign(-2160,10,169,'S H E A    S T A D I U M',177)
spawn({ny:true,passable:false,at:[7,-6200,-41.35,0],color:[.46,.075,211],size:[24000,80,20000],'water/body':{clear:3.8,waves:[.33,.64]}});for(let u=-4;u<=8;u++)for(let v=-7;v<=5;v++){
let x=-3000+80*u,z=u===5&&v===5?1080:v*80,o=(owls||[]).find(a=>a.x===x&&a.z===z),i=o?.i??-1,m=u<2,park=m&&u>=-1&&v<=-2&&v>=-3
if(u>=-1&&u<=0&&v>=-4&&v<=-1){if(i===9){tree(x,z,6);box(x,11,z,3,22,3,brick);for(let j=0;j<8;j++)box(x+Math.sin(j*2)*8,19+j*2,z+Math.cos(j*2)*8,7,7,8,steel,2,j,.44);sign(x,4,z+1.6,o.label,54)}continue}
if(u===0&&v===2){for(let side of [-1,1])for(let j=0;j<5;j++){let a=x+side*25,b=136+j*12;tree(a,b,1.42);box(a,.44,b,4,.34,5,cream);box(a,.63,b,3.73,.09,4.7,green);box(a-side*4,.77,b,.62,.17,3,brick);for(let s of [-1,1])box(a-side*4,.54,b+s,.5,.39,.21,dark)}continue}
if(i===3){newsroom(x,z);spawn({ny:true,flatiron:true,at:[7,x,0,z],passable:false});for(let s of [-1,1]){for(let j=0;j<3;j++)spawn({ny:true,stoop:4,passable:false,at:[7,x+s*27,.31,z-23+22*j]});for(let k=0;k<4;k++)spawn({ny:true,taxi:k,passable:true,at:[7,x+32.45*s,.18,z-18+10*k],rotation:[0,s>0?3.14:0,0]})}continue}
if(i===45){for(let s of [-1,1])spawn({ny:true,passable:true,at:[7,x+s*8.43,6.39,z+53],rotation:[0,s*Math.PI/2,0],style:'white-space:nowrap;font:bold 42px Georgia;letter-spacing:13px;color:#473926;background:#c6b497;padding:4px 38px',text:'PERSHING SQUARE PLAZA'});spawn({ny:true,parkAve:true,at:[7,x,0,z],passable:false});spawn({ny:true,terminalNY:true,at:[7,x,0,z],passable:false});sign(x,26.19,z+26.87,'G R A N D   C E N T R A L   T E R M I N A L',91,'#f7d691');for(let s of [-1,1]){for(let j=0;j<3;j++){let b=139+j*16;spawn({ny:true,at:[7,x+s*5,5.86,b],passable:true,color:[.97,.069,82],'light/lamp':{intensity:27,range:9,castShadow:false}})}for(let j=0;j<4;j++){let a=x+s*(20+j*3);box(a,2.61,z+29,.16,4.61,.16,dark);box(a,5,z+29,.48,.68,.48,cream)}tree(x+s*28,z+27)}continue}
if(i>=41)continue;if(u< -2||i===13){if(v>=0&&v<=2)kitchen(x,z,box,sign,tree);continue}
if(u===4&&v===0){for(let j=-2;j<=2;j++)for(let k=-2;k<=2;k++)if(j*k)tree(x+j*11,z+k*10,1.46);continue}
if(u===7&&v===-3){let x=-2400,z=-240;spawn({ny:true,gridworks:true,passable:false,at:[7,x,0,z]});function logo(a,h,b,size,text='OSCORP'){spawn({ny:true,at:[7,x+a,h,z+b],passable:true,rotation:[0,0,0],style:`font:600 ${size}px Georgia;color:#123d38;white-space:nowrap`,text})}for(let j=0;j<6;j++){let a=4+(j-2.5)*10.3;spawn({ny:true,at:[7,x+a,57,z-227+.005*(a+8)**2-.19*(a+8)],passable:true,rotation:[0,Math.atan(.19-.01*(a+8)),0],style:'font:600 1370px Georgia;color:#123d38',text:'OSCORP'[j]})}for(let j=0;j<3;j++){logo(-112+j*36,9,-39.35,210);logo(-112+j*36,14,-40.1,86,'4 • '+(j+6))}logo(59,9,-51.35,210);sign(x+20,4,z+8,'OSCORP   /   ENERGY   •   04',72);for(let j=0;j<44;j++){let a=j*41%270-145;if(Math.abs(a)>31)tree(x+a,z+5+j%7,1+j%4*.3)}continue}
if(i===36){spawn({ny:true,lodestone:true,passable:false,at:[7,x,0,z]});let seed=434;function roll(){seed=seed*16807%2147483647;return seed/2147483647}
for(let j=0;j<1290;j++){let a=roll()*137-80,b=roll()*184-77,t=Math.max(0,Math.min(1,(b-49)/58)),d=Math.abs(a+40*t*t*(3-2*t));if(b>43?d<14||b>94&&roll()<(b-94)/16:Math.abs(a)<30&&b> -22&&(b<20||Math.abs(a)<8+b*.25))continue;let h=column(x+a,z+b,7),k=.57+roll()*1.92;if(h>.01)spawn({ny:true,borough:j%17===2?6:j%5,at:[7,x+a,h-.31,z+b],size:[k,k,k],passable:true})}
for(let s of [-1,1]){tree(x+15*s,z-3,2.19);tree(x+26*s,z-1,1.74);for(let j=0;j<13;j++)tree(x+s*(8+roll()*26),z+16+roll()*7,.4+roll()*.79)}
for(let [a,b] of [[0,-5],[0,-16],[-7,5],[7,5],[-18,4],[18,4]])spawn({ny:true,passable:true,at:[7,x+a,4,z+b],color:Math.abs(a)>10?[.86,.13,60]:[.74,.2,329],'light/lamp':{intensity:64,range:13,castShadow:false}});continue}
if(i===34){for(let y of [3.87,8.52])for(let a of [-25,-14,0,14,25])spawn({ny:true,passable:true,at:[7,x+a,y,z+(a===0?11:-2)],color:[.95,.076,71],'light/lamp':{intensity:24,range:8,castShadow:false}});function pane(a,b,w,h=2.85,ys=[1.91,6.46],side=false){for(let Y of ys)spawn({ny:true,flightGlass:true,passable:false,at:[7,x+a,Y+h/2,z+b],size:[w,h,.064],rotation:[0,side?1.571:0,0]})}
pane(0,14.5,5.22,3.6,[5.83]);pane(0,9.5,3.48,4.12,[13.64]);for(let s of [-1,1]){pane(7.56*s,16.18,.87,2.67,[2.21,6.61]);for(let a of [12,16,29.6])pane(a*s,9.5,1.74);for(let b of [-17,13])pane(23*s,b,3.48);pane(13*s,-13.5,3.48);for(let k=-2;k<=2;k++)pane(31.25*s,k*4.25-2,2.61,2.85,[1.91,6.46],true);pane(23*s,13.35,2.61,1.86,[11.27]);pane(14.8*s,9.92,1.74,1.19,[11.33])}
spawn({ny:true,academy:true,at:[7,x,0,z],passable:false});for(let dz of [19,39])for(let side of [-1,1])spawn({ny:true,irisGate:side,passable:false,at:[6,x,27.45,z+dz],size:[5,5,5],rotation:[0,side<0?Math.PI:0,0]});spawn({ny:true,mindVault:true,at:[6,x,25,z],passable:false});for(let y of [4.36,8.74,14.58])for(let a of [-25,-14,0,14,25])for(let b of [-8,4])spawn({ny:true,passable:true,at:[7,x+a,y,z+b],color:[.97,.088,70],'light/lamp':{intensity:32,range:11,castShadow:false}});for(let b of [0,12,22,34,41])spawn({ny:true,passable:true,at:[6,x,29,z+b],color:[.9,.08,237],'light/lamp':{intensity:26,range:22,castShadow:false}});spawn({ny:true,westchester:true,passable:false,at:[7,x,0,z]});spawn({ny:true,ensign:true,passable:true,at:[7,x,27.27,z],size:[1.98,1.98,1.98]});let q=943;function randX(){q=q*16807%2147483647;return q/2147483647}for(let j=0;j<440;j++){let a=randX()*146-72,b=randX()*141-71;if(b< -23||Math.abs(a)>37&&b<41)tree(x+a,z+b,1.18+randX()*1.37)}
for(let j=0;j<350;j++){let a=randX()*170-74,b=43+randX()*66,t=Math.min(1,Math.max(0,(b-50)/55)),gap=Math.abs(Math.abs(a)-40*t*t*(3-2*t));if(gap<14||Math.abs(a)<10&&b<81||b<50&&Math.abs(a)<54||randX()<(b-58)/64)continue;let h=.66+randX()*1.47;spawn({ny:true,borough:j%11===0?6:j%5,passable:true,at:[7,x+a,.35,z+b],size:[h,h,h]})}
for(let s of [-1,1])for(let [a,b] of [[8,53],[18,64],[31,75],[45,87],[51,102]]){box(x+a*s,2.6,z+b,.14,4.76,.14,dark);box(x+a*s,5,z+b,.58,.83,.58,cream);box(x+a*s,5.45,z+b,.78,.18,.78,dark)}continue}
if(v<=-6&&u>=0&&u<=1)continue
if(i===33){for(let [dx,y,w,h] of [[-139,7.41,116,14],[-65,7.41,12,14],[-75,11,12,6]])spawn({ny:true,flightGlass:true,passable:false,at:[7,x+dx,y,z-20.9],size:[w,h,.5]});spawn({ny:true,hudson:true,passable:false,at:[7,x,0,z]});for(let [a,b] of [[0,2],[0,-6],[-12,-1],[11,-1],[11,-6],[0,-18],[-9,-17],[-21,-17],[-76,-38],[-78,-62],[-115,-50],[-155,-50]])spawn({ny:true,passable:true,at:[7,x+a,a< -50?10:4.86,z+b],color:a>6?[.95,.07,73]:[.94,.038,217],'light/lamp':{intensity:a< -50?220:49,range:a< -50?26:12,castShadow:false}});let seed=912;function rnd(){seed=seed*16807%2147483647;return seed/2147483647}
for(let j=0;j<1330;j++){let a=rnd()*342-256,b=rnd()*249-125;if((a< -200||b< -79||b>104&&a< -18||a>77)&&b> -97+Math.sin(a*.036)*9&&a> -248&&b<120)tree(x+a,z+b,1+rnd()*1.53)}
for(let [a,b] of [[-59,37],[-86,56],[-110,22],[19,33]])spawn({ny:true,borough:6,passable:true,at:[7,x+a,.55,z+b],size:[1.38,1.38,1.38]});for(let j=0;j<31;j++){let a=-123+rnd()*83,b=18+rnd()*38;if(j<9||j%4===1)tree(x+a,z+b,.61+rnd()*.63)}continue}
if(v< -5&&u<0)continue
if(!o&&!(m&&v>=-5&&v<=4||u>=4&&v>=-2||m&&v<-5))continue
let f=(a,y,b,w,h,d,...args)=>box(x+a,y,z+b,w,h,d,...args),seed=Math.abs(9*u+17*v+u*v),H=o?.h||(m?47+seed%8*14:14+seed%4*4),tower=H>=50&&i!==3,mat=tower?i===5?dark:i===4?[.38,.084,166]:glass:[8,10,34,35].includes(i)?cream:brick
if(park||v<-5){for(let j=0;j<21;j++)tree(x+Math.sin(j*31)*26,z+Math.cos(j*18)*26,1+j%3*.42);if(i!==9&&i!==0){if(i===3||i===31||i===19)for(let s of [-1,1]){f(s*22.8,2.29,-1,10.25,4.44,21,dark);f(s*22.8,4.51,-1,10.55,.32,21.4,cream)}
spawn({ny:true,entryBay:true,passable:true,at:[7,x,[16,24,25,10,8].includes(i)?.835:.31,z+16.53]})}
if(!o)continue}
if(i===1){spawn({ny:true,fourCourt:true,at:[7,x,.31,z+25],passable:false});spawn({ny:true,fourWater:true,at:[7,x,.31,z+25],passable:true,"sound/source":{name:"cdn/sfx-light-splashing-brook-water-trickling-over-stones-loop.mp3",gain:.48,rate:1.05}});spawn({ny:true,baxter:true,at:[7,x,0,z],passable:false});sign(x,5.98,z+18.49,"B A X T E R   •   B U I L D I N G",44);for(let s of [-1,1])for(let a of [-21,22])tree(x+s*25,z+a);continue}
if(i===0){
spawn({ny:true,penthouse:true,at:[7,x,181,z],passable:false})
for(let [a,y,b,hue,I] of [[26,5,2,69,38],[29,4,7,74,26],[21,2,-3,66,16],[23,3,6,84,16],[26,7,-10,202,29],[31,6,-4,190,21],[28,3,-8,80,22]])spawn({ny:true,at:[7,x+a,181+y,z+b],passable:true,color:[.96,.068,hue],'light/lamp':{intensity:I,range:9,castShadow:false}})
spawn({ny:true,stark:true,at:[7,x,0,z],passable:false})
}
if(i!==9&&i!==0){let w=i===3?15:36;
H=.31+4.3+Math.max(0,Math.round((H-4.61)/(tower?3.85:3.35)))*(tower?3.85:3.35);
if(i!==3&&i!==31&&i!==19){for(let s of [-1,1]){let top=.31+4.3+Math.round((H*.56-4.61)/3.35)*3.35;f(s*22.8,top/2,-6,10.35,top,32,seed%2?brick:steel,1);f(s*22.8,top,-6,10.6,.42,32.3,cream);}}
f(0,H/2,0,w,H,32,mat,tower?2:1,0,0,true);f(0,H,0,w+.6,.4,32.6,steel);for(let s of [-1,1]){if(i===3)f(s*9,H/2,-3,9,H,28,brick,1,-s*.36,0,true);if(tower)f(s*17,H*.5,16,1.7,H+3,1.8,i===6?red:i===7?green:cream);}
if(!tower&&H>12){for(let y=4.61;y<H-2;y+=3.35){f(10,y,16.7,6,.15,1.6,dark);f(10,y+1,17.46,6,.12,.12,dark);f(10,y+1.7,17,5,.23,.52,dark,3,0,.78)}}
}
for(let s of [-1,1]){tree(x+20*s,z+24);f(s*28,4,28,.28,8,.28,dark,3,0,0,true);f(s*28,8,29,1,.36,3,cream)}
if(v>=-5&&!park){
for(let side of [-1,1]){
let c=side*(i===3?3:11);if(i!==3){f(c,2,16.2,10,3.6,.37,dark);for(let j=-4;j<5;j+=2)f(c+j,2,16.45,1.84,3.15,.16,glass,2);f(c,3.97,17,10.4,.5,2.65,[red,green,dark,steel][(seed+side+5)%4]);if(i<0||[12,13,19,23,27].includes(i))sign(x+c,3.96,z+18.35,['DELI   •   24H','PIZZA','LAUNDRY','COFFEE','NEWS'][Math.abs(seed+side)%5],43)}
f(side*28,4.5,28.2,2,.62,.14,green);f(side*28,3.2,28.2,.5,1.2,.4,dark);f(side*28,3.45,28.43,.29,.28,.06,side===1?green:red);f(side*25,.66,29,.45,1,.45,red);f(side*25,1.14,29,.6,.17,.6,cream)
}}
if(v>=-5&&!park){
let prop=(stoop,a,h,b,A=0)=>spawn({ny:true,stoop,passable:false,at:[7,x+a,h,z+b],rotation:[0,A,0]})
if(!tower&&H>12&&i!==31){prop(0,-9,H+.2,-6)}
prop(2,-28,.31,-28,Math.PI);sign(x-28,4.22,z-27.74,(m?'W '+(48-v*10):''+(70+u))+' St',37,'#edffde')
prop(4,22,.31,-28);prop(4,-28,.31,13,1.57)
if(seed%3===0||i===0){prop(1,-10,.31,28);sign(x-9,1.91,z+29.36,m?'Subway   ● 1  ● 2  ● 3':'Subway   ● 7',28,'#ffffff')}else prop(3,-12,.31,28)
if(i<0||i===13||i===23)prop(5,0,.31,-25)
if(i!==0){f(0,2.29,-19.42,49.1,4.44,7.18,brick,3);f(0,4.51,-19.42,49.55,.32,7.8,cream);}
for(let j=-2;j<=2;j++){let n=(seed+j+35)%5;prop(6+n,j*10,.31,-23,Math.PI);spawn({ny:true,passable:true,at:[7,x+j*10,4.13,z-24.32],rotation:[0,Math.PI,0],style:'white-space:nowrap;font:900 55px Arial;color:#fff4dd;background:#192834;padding:4px 19px',text:['99¢   SLICE','GROCERY   &   DELI','DRY CLEANERS','ESPRESSO','BAGELS'][n]})}
for(let side of [-1,1]){let n=(seed+(side+1))%5;prop(6+n,side*28,.31,-6,side*1.571);prop(6+(n+2)%5,side*28,.31,4,side*1.571);tree(x+side*23,z-26,1.15);for(let j=0;j<3;j++)spawn({ny:true,passable:true,taxi:(seed+j)%5,rotation:[0,side>0?3.14:0,0],at:[7,x+side*32.46,.18,z-16+j*9]})}
}
if(i!==9&&i!==0){if(i===3||i===31||i===19)for(let s of [-1,1]){f(s*22.8,2.29,-1,10.25,4.44,21,dark);f(s*22.8,4.51,-1,10.55,.32,21.4,cream)}
spawn({ny:true,entryBay:true,passable:true,at:[7,x,[16,24,25,10,8].includes(i)?.835:.31,z+16.53]})}
if(!o)continue
let accent=[0,1,2,14,22].includes(i)?steel:i===4||i===19?green:red
f(0,2,16.23,5,4,.5,dark);for(let s of [-1,1]){f(2.8*s,2,16.7,.56,4,.58,cream);}f(0,4,17,10,.46,3,accent);sign(x,4.7,z+18.54,i===0?"AVENGERS   TOWER":o.label,Math.min(122,1970/o.label.length));if(i>0&&i<8||i===22)sign(x,H-8,z+16.6,o.label,i===0?1250:i===3?115:350,i===4?'#59ffa7':'#fff1d1')
if(i===4||i===6){for(let j=-4;j<=4;j++)f(j*3.8,H*.52,16.4,.51,H*.91,.68,i===4?[.5,.13,164]:red);f(0,H+2,0,36,4,32,dark,3,0,.17);f(-11,H+12,0,.6,25,.6,cream,3,0,0,true)}
if(i===5){for(let s of [-1,1])for(let j=1;j<=4;j++)f(s*(3+j*2.6),12,17,1.7,24,2,dark);sign(x,8,z+18.3,'FISK TOWER',135)}
if(i===1)for(let s of [-1,1])f(s*15,H*.52,0,4,H*1.05,34,cream,3,0,0,true)
if(i===8||i===34){for(let s of [-1,1]){f(10*s,H+1,0,14,5,30,[.33,.06,174],3,0,s*.22);for(let j=0;j<6;j++)f(s*15,H*1.2+1+j*1.3,14,7-j,1.4,8-j,dark)}}
if(i===25){f(0,H+4,-5,9,11,9,brick,1,0,0,true);f(0,H+13,-5,.11,9,.11,steel);f(2,H+16,-5,4,2,.15,red)}
if(i===28){for(let j=0;j<40;j++){let a=j*Math.PI/20;f(25*Math.sin(a),6,25*Math.cos(a),.9,12,1,steel,3,a);if(j%4===0)f(25*Math.sin(a),17,25*Math.cos(a),5,5,.7,red,3,a)}}
if(i===33)f(0,.35,23,48,.09,11,steel)
if(i===36)for(let j=0;j<11;j++)tree(x-17+j*1.25,z+17,1.3)
if([8,34,35,16,32].includes(i))for(let s of [-1,1]){for(let j=0;j<26;j++)f(s*(4+j*.9),1.65,22,.115,3.2,.115,dark);for(let y of [1,2.7])f(s*15.5,y,22,24,.12,.12,dark)}
if([16,24,25,10,8,34].includes(i)){for(let j=0;j<4;j++)f(0,.39+j*.12,19-j*.68,7,.17,.75,cream,3,0,0,true);for(let s of [-1,1]){tree(x+s*6,z+20,.67);f(s*3,2.9,18,.34,.71,.34,[.93,.12,78])}}
if([15,19,17,23].includes(i)){f(0,5,18,17,2.1,4,accent);sign(x,5,z+20.1,o.label,87);for(let j=-12;j<=12;j++)f(j*.65,4.1,20.09,.22,.22,.22,[.99,.148,86])}
if(i===31){for(let j=0;j<31;j++){let h=8+4*Math.cos(j*.44);f(j*1.82-27,h/2,-21,.3,h,.5,brick);f(j*1.82-27,h,-21,2.7,.47,2,red,3,0,-.76*Math.sin(j*.44),true)}}

if(i===13||i===23||i===20)sign(x,H+1,z+14,i===13?'H S K':o.label,148,'#ff7066')
if(i===24){for(let j=0;j<3;j++)f(-10,5+j*4,16.3,7,.3,.6,cream);sign(x,3,z+16.69,'20',49)}
if(i===11||i===21||i===17||i===14||i===33){for(let j=-4;j<=4;j++){f(j*3.65,H*.62,16.35,3.45,H*.61,.5,glass,2);f(j*3.65+1.72,H*.62,16.71,.17,H*.62,.25,i===14?dark:cream)}}
if(i===12){f(0,.36,23,21,.08,9,[.47,.09,155]);for(let s of [-1,1]){f(s*10,2,23,.14,4,.14,dark);f(s*10,4,23,.19,1.12,2,cream)}}
if(i===1||i===2||i===5||i===7){for(let j=1;j<=3;j++)f(0,H+j*3,0,34-j*5,3,29-j*4,mat,2,0,0,true);if(i===1)f(0,H+10,0,29,1,28,cream,3,0,0,true)}
if(i===9){tree(x,z,8);f(0,14,0,5,28,5,brick,3,0,0,true);for(let j=0;j<9;j++)f(Math.sin(j*2)*12,24+j*2,Math.cos(j*2)*12,8,9,9,steel,2,j,.5,true)}
if([8,10,34,35].includes(i)){for(let s of [-1,1]){f(s*15,H*.6,14,7,H*1.2,8,cream,1,0,0,true);for(let j=1;j<4;j++)f(j*s*3,6,18,.87,12,.87,cream)}f(0,12,18,24,1,4,cream)}
if(i===28||i===22){for(let j=0;j<32;j++){let a=j*Math.PI/16;f(25*Math.sin(a),H*.77,25*Math.cos(a),5,.96,6,cream,3,a,0,true)}}
if(i===31){for(let j=0;j<28;j++){let a=j*Math.PI/14;f(17*Math.cos(a),28+17*Math.sin(a),4,4,.64,1,red,3,0,a+1.57,true);f(9*Math.cos(a),28+9*Math.sin(a),4,18,.14,.14,cream,3,0,a);if(!(j%2))f(17*Math.cos(a),27+17*Math.sin(a),5,2,2,2,j%4?green:red)} }
if([29,30,32,33,36].includes(i))for(let s of [-1,1]){f(s*23,12,15,4,24,4,steel,3,0,0,true);f(s*23,24,15,6,3,6,i===30?red:dark);f(s*17,2,22,23,4,.4,dark)}
if(i===27||i===12)for(let j=-1;j<=1;j++){f(j*24,5,30,1,10,1,steel);f(j*24,10,30,24,1,4,dark,3,0,0,true)}
}
crossings.forEach(([a,b,c,d,h],i)=>{spawn({ny:true,flyover:i,passable:false,at:[7,(a+c)/2-3000,0,(b+d)/2],rotation:[0,Math.atan2(b-d,c-a),0]})
for(let j=14;j<Math.hypot(c-a,d-b);j+=32){let t=j/Math.hypot(c-a,d-b),y=.35+h*Math.sin(Math.PI*t)**2;for(let side of [-10.25,10.25]){let X=a+(c-a)*t-3000+(a===c?side:0),Z=b+(d-b)*t+(b===d?side:0);box(X,y+3,Z,.17,6,.17,dark);box(X,y+6,Z,.62,.32,.68,cream)}}})
for(let z of [-120,40,200])for(let s of [-1,1]){let Z=z+s*10.8;for(let j=0;j<=20;j++){let x=-2870+j*7,h=12+28*Math.sin(j*Math.PI/10)**2,y=.35+7.6*Math.sin(j*Math.PI/20)**2;box(x,(h+y)/2,Z,.31,h-y,.31,steel);if(j<20){let d=12+28*Math.sin((j+1)*Math.PI/10)**2-h;box(x+3.5,h+d/2,Z,Math.hypot(d,7),.62,.65,cream,3,0,Math.atan2(d,7))}if(j===5||j===15){box(x,16,Z,4,55,3,steel);box(x,41,z,4,4,22,steel);box(x,y-2,z,4,1,22,dark)}}}
// Raised quay parapets, inboard of the tide line. Local +Z faces the river.
function quay(a,b,x,z){let n=Math.round(Math.hypot(x-a,z-b)/4);for(let j=0;j<n;j++){let t=(j+.5)/n;spawn({ny:true,quay:true,passable:false,at:[7,-3000+a+(x-a)*t,.24,b+(z-b)*t],rotation:[0,Math.atan2(b-z,x-a),0]})}}

// Narrows suspension towers and cable fans
for(let x of [-200,40]){let X=x-3000;for(let side of [-1,1]){let z=880+side*12;box(X,31,z,5,91,4,steel);box(X,77,z,.75,1,.75,red);for(let i=0;i<30;i++){let a=i*8,x0=X-120+a,y=31+44*(1-Math.abs(a-120)/120)**2,Y=31+44*(1-Math.abs(a-112)/120)**2,g=highway(x0+3000,880)[1];box(x0+4,(y+Y)/2,z,Math.hypot(8,Y-y)+.12,.65,.65,steel,3,0,Math.atan2(Y-y,8));box(x0,(g+y)/2,z,.19,y-g,.19,dark)}}box(X,8,880,5,2,26,steel);for(let h of [35,52,72])box(X,h,880,4,2,24,steel)}
for(let [x,z,name] of [[320,407,'BROOKLYN   /   CONEY ISLAND'],[294,-599,'THE BRONX'],[1110,1090,'ROCKAWAY']]){box(x-3010,4,z,.32,8,.32,steel);box(x-3006,8,z,9,.3,.32,steel);sign(x-3006,7,z+.32,name,52)}
quay(-451,-367,-451,-212);quay(-451,-188,-451,365)
for(let [a,b] of [[-452,-132],[-108,28],[52,188],[212,372]]){quay(131,a,131,b);quay(269,Math.max(-212,a),269,b)}
quay(269,-212,589,-212);quay(611,-212,691,-212);quay(691,-212,691,-72);quay(691,204,691,372)
quay(428,-371,428,-351);quay(757,-371,757,-351)
for(let axis=0;axis<2;axis++)for(let x of axis?[-280,-200,-120,-40,40,120,200,280]:[-3120,-3040,-2960,-2640,-2560,-2480,-2400])for(let s of [-1,1]){
let west=axis&&[40,120].includes(x)?160:0;let start=axis?-3195-west:x< -2800?-416:-185,len=axis?([-120,40,200].includes(x)?850:310)+west:x< -2800?760:539
if(axis&&x<0&&x!==-40)continue
if(!axis&&x===-3040){start=-37;len=378}
function run(j,walk){if(!walk&&!axis&&(x===-3040||x===-2960))return;let i=Math.abs(x*17+j*3+s*8)%folk.length,H=1.63+i%7*.041,a=axis?s*Math.PI/2:s===1?0:Math.PI,side=x+(axis?-1:1)*s*(walk?10.65+j%3*.29:2.3+j%2*3.2),speed=walk?1.18+i%4*.127:9.6
let d=((j*59.57+x*5.283+s*13+900000-s*time.now*speed)%len)+start
let t=spawn({ny:true,...(walk?{avatar:{person:folk[i],grounded:true},size:[.53,H,.53]}:{taxi:(j+Math.abs(x)+s+6)%6}),at:[7,axis?d:side,walk?.31+H/2:.18,axis?side:d],rotation:[0,a,0],passable:true});t.lane=[x,s,j,axis,start,len,speed]}
for(let j=0;j<len/79;j++)run(j,false)
if(!axis)for(let j=0;j<len/86;j++)run(j,true)
}}
const folk=Array.from({length:22},(_,i)=>JSON.stringify({skin:{tone:['#704531','#bd7650','#efbd91','#824f37','#ce9272'][i%5]},face:{kind:i%2?'woman':'man',age:20+i*2},hair:{like:['bob','side part','side part','bob'][i%4],tone:['#251d1c','#483327','#14121b','#ca9b65','#342421'][i%5]},wear:[{kind:'top',tone:['#27364b','#d08431','#892f3e','#37544d','#18171c','#e5dacf','#3e6390','#995351'][i%8],sleeve:i%3?.62:.34,neck:'crew'},{kind:'legs',tone:['#343338','#284065','#a7927b'][i%3],hem:'ankle'},{kind:'shoes',tone:i%3?'#17181e':'#eeeeec'}]}))

