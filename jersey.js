import {column} from './land/ground'
import {highway} from './linksNY'
export function jersey(){
function put(k,x,z,r=0,y=.21){spawn({ny:true,gardenState:k,passable:false,at:[7,x-3000,y,z],rotation:[0,r,0]})}
function label(x,y,z,text,w,r=0,c='#183044',bg='#efe1bc',sz=36){spawn({ny:true,passable:true,at:[7,x-3000,y,z],rotation:[0,r,0],style:`width:${w}px;text-align:center;white-space:pre;font:900 ${sz}px Georgia;color:${c};background:${bg};padding:6px;border:4px solid ${c}`,text})}
for(let x of [-920,-600])put(x===-920?10:22,x,-200,0,0)
for(let s of [-1,1]){for(let j=0;j<12;j++){let z=-526-j*34;if(Math.min(Math.abs(z+640),Math.abs(z+820))<22)continue;put((j+(s+1))%4,-1520+s*27,z,-s*Math.PI/2)}
for(let i of [-640,-820])for(let a of [-1,1])for(let j of [61,94,128]){if(i===-640&&s<0&&a<0&&j===128)continue;put((j+(a+1))%4,-1520+s*j,i+a*25,-a<0?Math.PI:0)}
for(let j=0;j<17;j++)put(4,-1520+s*9,-350-34*j)
for(let j=0;j<3;j++)put(6,-1520+s*(17+j*16),-916,Math.PI)
for(let j=0;j<5;j++){put(12,-1760+s*55,203-j*21,-s*Math.PI/2);if(j<3)put(13,-1668,204-j*31,-Math.PI/2)}
for(let j=0;j<10;j++){let a=-1855+j*20;if(j!==4&&j!==5)put(15,a,220);put(15,a,78)}for(let j=0;j<7;j++)put(15,-1760+s*105,89+j*20,Math.PI/2);break}
for(let j=0;j<5;j++)put(12,-1705,203-j*21,-Math.PI/2)
for(let j=0;j<7;j++)put(15,-1655,89+j*20,Math.PI/2)
for(let j=0;j<12;j++){let z=-526-j*34;if(Math.min(Math.abs(z+640),Math.abs(z+820))>=22)put((j+2)%4,-1493,z,-Math.PI/2)}
for(let i of [-640,-820])for(let a of [-1,1])for(let j of [61,94,128])put((j+a+1)%4,-1520+j,i+a*25,a>0?Math.PI:0)
for(let j=0;j<3;j++)put(6,-1503+j*16,-916,Math.PI)
put(5,-1610,-865);label(-1610,37,-858.85,'WESTVIEW',765,0,'#26393a','transparent',111)
put(7,-1565,-968);put(8,-1480,-966);put(9,-1545,-890);put(11,-1650,-662)
put(16,-1532,-480);label(-1532,2.35,-479.7,'Welcome to\nWESTVIEW',590,0,'#ffedbf','#22524a',58)
for(let z of [-412,-715,-878])label(-1529,2.56,-350-34*Math.round((-350-z)/34)+.25,'SPEED\nLIMIT\n35',95,0,'#151920','#fffef1',24)
put(16,-1774,221);label(-1774,2.35,221.3,'UNITED STATES ARMY\nCAMP LEHIGH ARMY BASE\n✦      ★      ✦\n78TH INFANTRY DIVISION\nBIRTHPLACE OF CAPTAIN AMERICA',607,0,'#163454','#eddaae',31)
put(15,-1777,220);put(17,-1751,219);put(18,-1820,104);put(19,-1845,171);put(20,-1677,102);put(21,-1760,155);spawn({ny:true,ensign:true,at:[7,-4760,20,155],passable:true})
put(16,-1533,-211);label(-1533,2.35,-210.7,'↑  WESTVIEW\n←  CAMP LEHIGH',600,0,'#fff5d7','#21513e',46)
spawn({ny:true,at:[7,-4820,5.7,106],passable:true,color:[.97,.065,78],'light/lamp':{intensity:145,range:13,castShadow:false}})
for(let side of [-1,1])for(let j=0;j<38;j++){let z=-506-j*12;if(Math.min(Math.abs(z+640),Math.abs(z+820),Math.abs(z+940))<16)continue;let x=-1520+side*(44+6*Math.sin(j));spawn({ny:true,borough:j%5,passable:false,at:[7,x-3000,.18,z],size:[1.55,1.65,1.55]})}
for(let x of [-1851,-1839])for(let j=0;j<3;j++)put(15,x,151+j*20,Math.PI/2)
label(-1532.7,2.35,-200,'WESTVIEW  →     |     ←  LEHIGH',618,Math.PI/2,'#fffbdb','#21513e',31)
label(-1820,5.5,112.61,'STORAGE   •   107',456,0,'#faf0d8','#324432',42)
let seed=81;function rnd(){return (seed=seed*16807%2147483647)/2147483647}
for(let j=0;j<2900;j++){let x=-2100+rnd()*1220,z=-1420+rnd()*2110;if(Math.abs(x+1520)<166&&z< -468&&z> -1010||Math.abs(x+1760)<117&&z>60&&z<240||highway(x,z)[0]<16||Math.sin(x*.043)+Math.cos(z*.032)<-.45)continue;let y=column(x-3000,z,7);if(y<.1)continue;let t=.82+rnd()*1.46;spawn({ny:true,borough:j%5,at:[7,x-3000,y-.22,z],size:[t,t,t],passable:false})}
}
