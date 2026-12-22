import {port} from './quayEast'
import {alpine,coastZ} from './crownRoad'
import {sound} from 'lib/sound'
export function build(){function add(fief,x,y,z,a=0,s=1){return spawn({ny:true,fief,at:[7,x-9000,y,z],size:[s,s,s],rotation:[0,a,0],passable:false})}
function lamp(x,y,z,r=13){spawn({ny:true,passable:true,at:[7,x-9000,y,z],color:[.83,.14,64],'light/lamp':{castShadow:false,range:r,intensity:r*11}})}
port(add,lamp);let land=add(1,0,0,0);land.engine=sound('cdn/value.59c23d6a0741bbb946d316178813221969ee9baff04d8d19bfecfed993aaa0a4.mp3',[7,-9000,35,0],{loop:true,gain:.16,rate:.67});add(2,0,6,137);add(3,0,102,-280)
for(let s of [-1,1]){for(let i=0;i<4;i++)for(let j=0;j<9;j++){if(j===3||j===6||i===0&&j>=2&&j<=5)continue;add(4+(i+j)%3,s*(20+i*24),6,76+j*15.6,s<0?1.57:-1.57,.84+.14*Math.sin(i*21+j*7))}
for(let z=69;z<219;z+=24){add(7,s*8,6,z);lamp(s*8,10,z)}
for(let [x,z,k] of [[19,-233,8],[48,-243,9],[47,-305,10],[26,-326,9],[21,-268,8]])add(k,s*x,102,z)
for(let z of [-240,-266,-283,-302])lamp(9*s,108,z,21)
for(let z of [60,214])for(let x of [14,108])add(8,x*s,6,z,0,.49)}add(10,0,102,-329,0,1.53)
lamp(0,109,-302,13);lamp(28,116,-272,14);let n=627,r=()=> (n=n*16807%2147483647)/2147483647;for(let i=0;i<520;i++){let x=670+r()*690,z=r()*1600-650,y=alpine(x,z);if(y>2&&Math.abs(z-coastZ(x))>21&&!(x>1250&&Math.abs(z-120)<128))spawn({at:[7,x-9000,y-1,z],size:[1.4,1.4,1.4],coppice:i%4,ny:true,passable:true})}for(let i=0;i<1900;i++){let x=r()*940-470,z=r()*900-460;if(x>98&&Math.abs(z-coastZ(x))<21||Math.abs(x)<156&&z>-225&&z<281||Math.abs(x)<68&&z< -218&&z> -368||Math.abs(z-263)<15)continue;let s=.68+r()*1.53;spawn({at:[7,x-9000,alpine(x,z)-2,z],size:[s,s,s],coppice:i%4,ny:true,passable:true})}
for(let i=0;i<950;i++){let x=r()*2200-1100,z=(720+r()*675)*(i%2?-1:1),y=alpine(x,z);if(y<4||Math.abs(x)<485&&Math.abs(z)<810)continue;let s=.85+r()*1.5;spawn({at:[7,x-9000,y-1.1,z],size:[s,s,s],coppice:i%4,ny:true,passable:true})}}
