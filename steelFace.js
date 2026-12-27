import {sample} from 'lib/curve'
// Independent cross sections in mm: chin, mandibular angle, zygoma, temple, dome.
const heads={
22:[[15,37,57,68,75,81,82,80,71,48,1],[98,111,109,107,111,107,102,103,91,67,0],16,7,3,5,57],
24:[[19,43,65,73,74,80,80,79,75,50,1],[101,115,114,110,105,105,103,103,95,71,0],19,11,8,-3,61],
25:[[17,41,61,72,76,84,83,81,76,55,1],[97,114,111,105,108,106,105,106,95,72,0],18,9,6,1,65],
12:[[13,40,63,71,75,82,83,80,74,54,1],[99,111,110,104,105,105,103,103,95,72,0],18,9,7,4,65],
13:[[16,39,59,69,72,78,80,79,74,51,1],[99,114,111,104,107,108,104,105,97,70,0],21,12,6,0,70],
15:[[9,27,43,54,61,70,75,74,70,49,1],[96,110,106,103,106,106,105,103,99,78,0],25,14,2,-2,77],
16:[[12,35,56,68,72,78,79,78,72,52,1],[96,112,109,105,107,105,103,107,92,63,0],19,8,3,5,68],
17:[[9,27,45,60,72,79,81,82,79,59,1],[98,111,109,106,103,103,102,101,97,72,0],13,4,1,8,61],
18:[[23,49,69,76,78,81,82,80,77,48,1],[99,117,114,107,106,104,101,107,94,64,0],21,10,11,-4,73],
19:[[12,33,49,61,69,74,78,79,73,54,1],[97,111,107,105,104,104,104,103,96,65,0],17,7,3,1,62],
20:[[16,44,60,69,74,83,81,78,74,50,1],[100,114,111,106,107,108,102,105,95,65,0],22,12,10,-5,66],
21:[[10,31,50,63,70,82,79,76,71,51,1],[98,115,110,104,103,106,101,104,93,66,0],19,11,9,-2,72]}
export function steelFace(g,S,k){let [W,F,nose,socket,tilt,smile,hairline]=heads[S===14?13:S],anime=S===17,cap=S===19,cy=S===20,long=S===15,ink=S>=17,skin=S===22?'#814634':anime?'#edac80':ink?'#cd8d66':'#bc8467',black='#14121b',hair=S===16?'#37241e':anime?'#251f24':'#12121a',metal='#abbac6',{sin,cos,PI,sqrt,abs,exp,max,min}=Math,T=PI*2
if(S===14){tilt=10;smile=-3}
g.save().scale(.001,long?.00108:.001,.001).smooth().roughness(.59)
function ball(c,x,y,z,a,b=a,d=a){g.color(c).sphere([x,y,z],[a,b,d],24)}function path(c,P,r){g.color(c).tube(P,r,10)}function seq(n,f){return Array.from({length:n},(_,i)=>f(i/(n-1)))}
function section(y){let ys=[-126,-121,-111,-95,-65,-28,0,39,79,110,130],i=1;while(i<10&&ys[i]<y)i++;let u=(y-ys[i-1])/(ys[i]-ys[i-1]),at=A=>A[i-1]*(1-u)+A[i]*u;return [at(W),at(F),at([-80,-45,-9,26,69,98,110,111,97,70,0])]}
function point(x,y,r=0){let [w,f,b]=section(y),l=abs(x),q=max(0,1-(x/w)**2),h=(a,c,u,v)=>exp(-(((l-a)/u)**2+((y-c)/v)**2));return [x,y,-r-(f-b)/2-(f+b)/2*q**(ink?.29:.36)-q*(nose*h(0,-27,10,29)+12*h(0,-41,13,8)+6*h(12,-43,6,6)+7*h(28,11,28,10)-socket*h(34,-5,20,10)+(S===21?14:8)*h(48,-26,19,16)-6*h(54,-54,16,23)+4*h(0,-70,30,14)-(S===13||S===14?4:1)*h(0,-109,4,6))]}
function skull(a,y){let [w,f,b]=section(y),x=w*sin(a);return cos(a)>=0?point(x,y):[x,y,(b-f)/2-(b+f)*cos(a)/2]}
if(S===22&&k===2){ball(black,0,69,19,125,115,123);for(let j=0;j<320;j++){let a=j*2.4,h=j/160-1,r=sqrt(1-h*h);ball(j%4?black:'#202028',115*r*cos(a),69+105*h,19+112*r*sin(a),13+3*cos(j))}for(let s of [-1,1])path(black,seq(24,u=>point(s*32*u,-59-7*u*u,2)),seq(24,u=>.3+3*sin(PI*u)**.4))}
if(S===24&&k===2){path('#f7f7ff',seq(60,u=>[84*sin(T*u),33+8*abs(sin(T*u)),-106*cos(T*u)]),15);for(let j=0;j<14;j++)path(black,[[0,82,-75+j*11],[68,121,-70+j*11],[131,129-17*cos(j*2),-60+j*11]],[26,19,1])}
if(S===25&&k===3)g.emissive('#a6ff00',4)
if(k===18){if(long){for(let s of [-1,1])for(let j=0;j<14;j++){let x=s*(77-j*j*.31),z=j*10-43;path(j%3?hair:'#252028',sample([[x,61,z],[x*1.11,19,z-5],[x*1.17,-45,z+4],[x*1.09,-99,z+10],[x*1.24,-151,z+14],[x*1.14,-182+16*sin(j*4),z+21]],28),seq(28,u=>1+15*sin(PI*u)**.62))}}g.restore();return}
if(k===2){if(!cy)g.color(skin).parametric((u,v)=>skull((u-.5)*T,v*256-126),168,128);for(let s of [-1,1]){let robot=cy&&s<0;if(cy)g.metalness(robot?.86:0).roughness(robot?.27:.63).color(robot?'#657586':skin).parametric((u,v)=>skull((s<0?u-1:u)*PI,v*256-126),80,128);ball(robot?metal:skin,81*s,-24,0,11,25,16);ball(robot?black:'#975542',88*s,-23,-4,5,15,7)
if(robot){ball(black,-34,-5,-97,30,21,13);for(let i=0;i<3;i++)path([metal,black,'#ca4332'][i],seq(34,u=>point(-35+28*cos(T*u),-5+(20+i*2)*sin(T*u),5)),i?1:4);g.emissive('#ff1e1e',6);ball('#ff1e1e',-34,-5,-112,11,8,5);g.emissive('#000',0);for(let j=0;j<6;j++){let x=-5-j*8;for(let y of [-69,-82]){let z=point(x,y,6)[2];g.color(metal).box([x-4,y-6,z],[x+3,y+6,z+10],2)}}for(let y of [-100,-56,-36,16,38])path(metal,seq(20,u=>point(-5-57*u,y+u*11,2)),3);continue}
let span=anime?37:30;for(let a of [1,-1])g.color(ink?skin:a>0?'#8f5042':'#ab6756').parametric((u,v)=>point(s*span*u,-73+smile*u*u+a*(1-u*u)*v*(a<0?6:4),1+2*sin(v*PI)*(1-u*u)),30,8)
path(ink?black:'#552b28',seq(26,u=>point(s*span*u,-73+smile*u*u+.65*sin(u*6),1.8)),ink?1.2:.84);path('#693531',seq(10,u=>point(s*(7+9*u),-47+1.3*sin(PI*u),1)),1)
if(S===16)for(let i=0;i<420;i++){let x=sin(i*435.3)*32+34,y=-115+cos(i*95)*22+x*.58;if(x<section(y)[0]-2&&(x>32||y< -84||y> -66))path('#5c4138',[point(x*s,y,.4),point(x*s,y+2,.55)],.52)}
if(ink&&!anime)path('#512d2c',seq(10,u=>point(s*(46+15*u),-34+10*u,1)),[.1,.4,.6,.7,.7,.7,.6,.5,.4,.1])}
g.metalness(0).roughness(.57)
function lock(a,v){let c=cos(a),f=max(0,c),y0=-15+min(0,c)*55+(hairline+15)*min(1,f*1.44)**1.3-22*exp(-(((f-.21)*12)**2))+f*(5*sin(6*a+S)-5*cos(a*5)),y=y0+(130-y0)*v,b=a+(long?0:.29)*sin(PI*v),[x,h,z]=skull(b,y),r=(4+min(1,v*11)*((anime||long?14:7)+2*sin(a*21+v*4)))*sqrt(1-v);return [x+r*sin(b),h+v*(S===16||anime?24:12),z-r*cos(b)]}
if(cap){g.color('#383928').sphere([0,31,1],[91,111,120],48);for(let s of [-1,1]){ball('#434230',s*81,-20,0,17,49,41);path('#574a36',[[89*s,-28,-14],[68*s,-90,-40],[36*s,-119,-80],[0,-126,-92]],7);g.color(metal).box([s*62-10,-107,-71],[s*62+10,-89,-55],3);for(let r of [1,.88])path(r===1?black:metal,seq(40,u=>[s*(36+34*r*cos(T*u)), -5+24*r*sin(T*u),-121+8*cos(T*u)]),r===1?6:3);path('#b4e2ee',[[s*46,10,-123],[s*56,3,-121]],2);path('#332d20',[[s*68,0,-111],[s*90,1,-44],[s*94,-6,21]],8)}}else{g.color(hair).parametric((u,v)=>lock((u-.5)*T,v),172,55);for(let i=0;i<70;i++){let a=i*T/70;path(i%4?hair:S===16?'#573728':ink?'#273149':'#25252d',seq(24,v=>lock(a+.018*sin(9*v),v)),seq(24,v=>.16+2*sin(PI*v)))}if([12,17,18,20,25].includes(S)){let x=anime?49:24;path(hair,sample([[8,103,-66],[x,82,-103],[x-14,61,-108],[x-4,46,-108],[x-6,32,-106],[x-15,29,-106]],30),seq(30,v=>(anime?19:10)*(1-v)+.3))}}}
if(k===3||k===19)for(let s of [-1,1]){if(cy&&s<0)continue;if(k===19){path(hair,seq(25,u=>point(s*(12+48*u),(anime?18:12)+tilt*(u-.5)+4*sin(PI*u)-5*u**5,2)),seq(25,u=>.4+4*(1-u**3)));continue}
let h=anime?21:10,eye=(u,v)=>point(s*(34+(u-.5)*(anime?39:32)),-5+sin(PI*u)*(v-.45)*h+tilt*(u-.5)*.46,2+4*sin(PI*u)*sin(PI*v));g.color(anime?'#fffaf7':'#c1ada1').parametric(eye,32,14);for(let [r,c,d] of [[.24,black,1],[.2,anime?'#419dec':'#44637c',1.4],[.113,'#0c111c',1.7]])g.color(c).parametric((u,v)=>{let [x,y,z]=eye(.5+r*v*cos(T*u),min(1,max(0,.56+2.54*r*v*sin(T*u))));return[x,y,z-d]},30,8);let [x,y,z]=eye(.44,.72);ball('#fff',x,y,z-2,anime?2:1);path(black,seq(24,u=>eye(u,1)),anime?2:1.1)}g.restore()}
