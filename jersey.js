import {column} from './land/ground'
import {highway} from './linksNY'
export function jersey(){
function put(k,x,z,r=0,y=.21){spawn({ny:true,gardenState:k,passable:false,at:[7,x-3000,y,z],rotation:[0,r,0]})}
function label(x,y,z,text,w,r=0,c='#183044',bg='#efe1bc',sz=36){spawn({ny:true,passable:true,at:[7,x-3000,y,z],rotation:[0,r,0],style:`width:${w}px;text-align:center;white-space:pre;font:900 ${sz}px Georgia;color:${c};background:${bg};padding:6px;border:4px solid ${c}`,text})}
for(let x of [-920,-600])put(x===-920?10:22,x,-200,0,0)
// Translate the two full-size site plans independently from the river crossing.
function town(k,x,z,r){put(k,x+240,z+140,r)}
function camp(k,x,z,r){put(k,x+280,z-240,r)}
function townLabel(x,y,z,...args){label(x+240,y,z+140,...args)}
function baseLabel(x,y,z,...args){label(x+280,y,z-240,...args)}
for(let s of [-1,1]){for(let j=0;j<12;j++){let z=-526-j*34;if(Math.min(Math.abs(z+640),Math.abs(z+820))<22)continue;town((j+(s+1))%4,-1520+s*27,z,-s*Math.PI/2)}
for(let i of [-640,-820])for(let a of [-1,1])for(let j of [61,94,128]){if(i===-640&&s<0&&a<0&&j===128)continue;town((j+(a+1))%4,-1520+s*j,i+a*25,-a<0?Math.PI:0)}
for(let j=0;j<17;j++)town(4,-1520+s*9,-350-34*j)
for(let j=0;j<3;j++)town(6,-1520+s*(17+j*16),-916,Math.PI)
for(let j=0;j<5;j++){camp(12,-1760+s*55,203-j*21,-s*Math.PI/2);if(j<3)camp(13,-1668,204-j*31,-Math.PI/2)}
for(let j=0;j<10;j++){let a=-1855+j*20;if(j!==4&&j!==5)camp(15,a,220);camp(15,a,78)}for(let j=0;j<7;j++)camp(15,-1760+s*105,89+j*20,Math.PI/2);break}
for(let j=0;j<5;j++)camp(12,-1705,203-j*21,-Math.PI/2)
for(let j=0;j<7;j++)camp(15,-1655,89+j*20,Math.PI/2)
for(let j=0;j<12;j++){let z=-526-j*34;if(Math.min(Math.abs(z+640),Math.abs(z+820))>=22)town((j+2)%4,-1493,z,-Math.PI/2)}
for(let i of [-640,-820])for(let a of [-1,1])for(let j of [61,94,128])town((j+a+1)%4,-1520+j,i+a*25,a>0?Math.PI:0)
for(let j=0;j<3;j++)town(6,-1503+j*16,-916,Math.PI)
town(5,-1610,-865);townLabel(-1610,37,-858.85,'WESTVIEW',765,0,'#333333','transparent',111)
town(7,-1565,-968);town(8,-1480,-966);town(9,-1545,-890);town(11,-1650,-662)
town(16,-1532,-480);townLabel(-1532,2.35,-479.7,'Welcome to\nWESTVIEW',590,0,'#f5f5f5','#363636',58)
for(let z of [-412,-715,-878])townLabel(-1529,2.56,-350-34*Math.round((-350-z)/34)+.25,'SPEED\nLIMIT\n35',95,0,'#151920','#fffef1',24)
camp(16,-1774,221);baseLabel(-1774,2.35,221.3,'UNITED STATES ARMY\nCAMP LEHIGH ARMY BASE\n✦      ★      ✦\n78TH INFANTRY DIVISION\nBIRTHPLACE OF CAPTAIN AMERICA',607,0,'#163454','#eddaae',31)
camp(15,-1777,220);camp(17,-1751,219);camp(18,-1820,104);camp(19,-1845,171);camp(20,-1677,102);camp(21,-1760,155);spawn({ny:true,ensign:true,at:[7,-4479.88,21,-85],size:[6,6,6],passable:true})
put(16,-1293,-211);label(-1293,2.35,-210.7,'↑  WESTVIEW\n←  CAMP LEHIGH',600,0,'#fff5d7','#21513e',46)
spawn({ny:true,at:[7,-4540,5.7,-134],passable:true,color:[.97,.065,78],'light/lamp':{intensity:145,range:13,castShadow:false}})
for(let side of [-1,1])for(let j=0;j<38;j++){let z=-506-j*12;if(Math.min(Math.abs(z+640),Math.abs(z+820),Math.abs(z+940))<16)continue;let x=-1520+side*(44+6*Math.sin(j));spawn({ny:true,borough:j%5,passable:false,at:[7,x-2760,.18,z+140],size:[1.55,1.65,1.55]})}
for(let x of [-1851,-1839])for(let j=0;j<3;j++)camp(15,x,151+j*20,Math.PI/2)
put(16,-1293,-189,Math.PI/2);label(-1292.7,2.35,-189,'WESTVIEW  →     |     ←  LEHIGH',618,Math.PI/2,'#fffbdb','#21513e',31)
baseLabel(-1820,5.5,112.61,'STORAGE   •   107',456,0,'#faf0d8','#324432',42)
let seed=81;function rnd(){return (seed=seed*16807%2147483647)/2147483647}
for(let j=0;j<1520;j++){let x=-1760+rnd()*950,z=-1030+rnd()*1280;if(Math.abs(x+1280)<166&&z< -328&&z> -870||Math.abs(x+1480)<117&&z> -180&&z<0||highway(x,z)[0]<16||Math.sin(x*.043)+Math.cos(z*.032)<-.45)continue;let y=column(x-3000,z,7);if(y<.1||x< -1280&&Math.abs(z+200-405*(1-Math.cos(Math.PI*Math.max(0,-x-1510)/1330)))<25)continue;let t=.82+rnd()*1.46;spawn({ny:true,borough:j%5,at:[7,x-3000,y-.22,z],size:[t,t,t],passable:false})}

function plant(x,z,k,t,y){spawn({ny:true,coppice:k,at:[7,x-3000,y,z],size:[t,t*(.88+.28*rnd()),t],rotation:[0,rnd()*6.28,0],passable:k>=4})}
for(let i=0;i<680;i++){let x=-1630-rnd()*480,z=-625+rnd()*870;if(Math.abs(z-(-200+405*(1-Math.cos(Math.PI*(-x-1510)/1330))))<29||rnd()>(2110+x)/390||Math.sin(x*.041)+Math.cos(z*.039)<-.48)continue;let y=column(x-3000,z,7);if(y>.3)plant(x,z,i%4,.78+rnd()*.84,y-.16)}
// Leave the parade ground, the town lots and both sight lines open.
function edge(x,z){if(x< -1280&&Math.abs(z+200-405*(1-Math.cos(Math.PI*Math.max(0,-x-1510)/1330)))<25)return;if(Math.abs(x+1280)<162&&z< -350&&z> -861||Math.abs(x+1480)<117&&z> -174&&z< -9||highway(x,z)[0]<13)return
let y=column(x-3000,z,7);if(y<.16)return
let t=.71+rnd()*.94
if(rnd()<.44)plant(x,z,Math.floor(rnd()*4),t,y-.19)
else spawn({ny:true,borough:Math.floor(rnd()*5),at:[7,x-3000,y-.29,z],size:[t,t*1.27,t],passable:false})
if(rnd()<.49)plant(x,z,4+Math.floor(rnd()*4),.8+rnd(),y-.1)}
for(let j=0;j<490;j++){let x=-1690+rnd()*840,z=-960+rnd()*1140;for(let i=0;i<7;i++)edge(x+rnd()*37-18,z+rnd()*37-18)}
for(let side of [-1,1]){
for(let i=0;i<110;i++)edge(-1280+side*(19+rnd()*42),-350+rnd()*404)
for(let i=0;i<48;i++)edge(-1480+side*(112+rnd()*21),-175+rnd()*176)
for(let i=0;i<90;i++)edge(-1590+rnd()*226,-85+side*(84+rnd()*25))
for(let i=0;i<93;i++)edge(-1280+side*(60+rnd()*84),-369-rnd()*469)
for(let [a,b,c,d] of [[-1080,-200,-1280,-200],[-1280,-358,-1280,70],[-1280,70,-1480,70],[-1480,70,-1480,-7]]){
let len=Math.hypot(c-a,d-b);for(let i=0;i<len;i+=1+rnd()*2){let off=side*(7.8+rnd()*5),x=a+((c-a)*i+(d-b)*off)/len,z=b+((d-b)*i-(c-a)*off)/len;if(highway(x,z)[0]<7.7||Math.hypot(x+1292,z+340)<6||Math.hypot(x+1293,z+206)<13)continue;plant(x,z,off*side>10&&rnd()<.6?4+i%4|0:8+Math.floor(rnd()*2),.64+rnd()*.58,.2)}}}
}
