import {promptKey,cueGlass as actionGlass} from './interactGlass'
import {cueGlass,keyGlass} from './interactGlass'
import {mount,down,hang} from './heirloom'
import {windows} from './sashes'
import {sound} from 'lib/sound'
import {submit} from './principal'
import {L} from './mogVoice'
import {hour,wait} from './falls'
let fridge,plate,open=false,refill=0,stain,until=0,reply=0,msg,angle=0
let prompt,light,on=true,running=0,kind=0
export function rooms(add,X,Z){
const place=(x,y,z,o)=>add(X+x,y,Z+z,o)
open=false;angle=0;place(2.98,.78,-5.31,{coldShelf:0});fridge=place(3.44,.78,-5.75,{coldShelf:1,rotation:[0,0,0]});plate=place(2.98,1.599,-5.48,{coldShelf:2});place(0,0,0,{hearth:true});mount(place)
function solid(x,y,z,w,h,d){place(x,y+h/2,z,{size:[w,h,d],passable:false,tinsel:24})}
for(let [x,y,z,w,h] of windows)place(x,y+h/2,z+.11,{frostPane:true,size:[w,h,.035]})
for(let s of [-1,1])solid(3.32*s,.78,-.1,5.36,4.45,.14)
solid(-8,0,-4.9,4,3.48,8.88);solid(-3.57,.78,-1.21,1.06,1.79,1.06);place(-3.57,2.2,-1.96,{color:[.91,.14,70],"light/lamp":{intensity:3,range:2.4,castShadow:false}});solid(-1.05,3.68,-4.5,9.87,.25,8.9);solid(4.86,3.68,-7.5,1.98,.25,2.54);solid(4.86,3.68,-.7,1.98,.25,1.4);solid(.1,3.93,-1,7.77,1.95,1.69);solid(0,3.93,-8.13,11.69,1.74,1.18);solid(3.92,3.93,-3.78,.09,.96,4.69);solid(3.92,.78,-3.86,.09,3.05,4.56)
for(let j=0;j<15;j++)solid(4.86,.78,-1.62-j*.32,1.91,(j+1)*.21,.321)
for(let s of [-1,1])solid(1+s*1.85,.78,-4.5,1.88,2.89,.17)
for(let [x,z,w,h,d] of [[-4,-8.09,2.42,2.89,1.22],[-3.32,-3.52,2.56,.81,.94],[-3.29,-5.14,1.68,.46,.76],[-4.91,-1.33,1,.89,.86],[-.76,-6.15,1.33,.84,1.06],[-1.85,-6,.62,.9,2.43],[2.98,-5.31,.95,2,.83],[1.34,-8.17,4.49,.99,.94]])solid(x,.78,z,w,h,d)
solid(-2.55,3.93,-4.86,2,.69,2.53);solid(.45,3.93,-2.33,2.35,.85,.88);solid(5.61,3.93,-4.5,.34,1.52,2.61)
place(-4,1,-7.29,{'fx/emit':{fire:.41,smoke:.02}})
for(let [x,y,z,p] of [[-4,1.6,-6.99,7],[-1.55,2,-3.41,6],[-.76,2.63,-6.15,8],[2,2.96,-7.06,8],[0,3,-1,6],[-4.14,5.28,-5.76,9],[3,5.7,-5,6],[1.25,5.44,-2.43,4]])light=place(x,y,z,{color:[.92,.102,69],'light/lamp':{intensity:p,range:5,castShadow:false}})
on=true;running=0
}
export function useHome(p,dt){let a=p.at,x=a.x+840,z=a.z+16,y=a.y-4
let t=time.now,bad=p.voyage.hero===21&&hour()<6
if(stain){if(t>=until){destroy(stain);stain=null}else{stain.at=[a.space,a.x,a.y,a.z];stain.size=[p.size.x,p.size.y,p.size.z];stain.rotation.y=p.rotation.y;stain.zest=Math.min(1,(until-t)/3)}}
if(a.space===11&&fridge?.at){if(Math.hypot(x-2.98,z+5.31)>2.5||y>3.86)open=false;angle+=((open?-1.59:0)-angle)*Math.min(1,dt*11);fridge.rotation.y=angle;plate.at.y=t<refill?-60:5.599}
if(!prompt)prompt=spawn({style:'display:none',press:{},text:''})
let i=-1,d=2.32,labels=['Run egg dispenser','Start Juicerator',on?'Switch off desk light':'Switch on desk light','Rest until next time of day','Play Billy’s radio','Hang sword back up',!open?'Open fridge':bad?'Fried chicken • No food after midnight':t<refill?'Close fridge':'Eat fried chicken']
if(a.space===11&&p.voyage.mode===3&&!p.voyage.seat&&y<6.1&&z<-.2&&z>-8.9&&Math.abs(x)<5.9)for(let [j,X,Z] of [[0,.5,-7.9],[1,2.28,-8],[2,1.25,-2.23],[3,-2.55,-4.86],[4,-4.14,-5.76],[5,-1.83,-1.32],[6,2.84,-5.74]]){if(j===5&&!down()||(y>3.86)!==(j>1&&j<5))continue;let r=Math.hypot(x-X,z-Z);if(r<d){d=r;i=j}}
prompt.style=i<0?'display:none':cueGlass+(pointer.touch?'top:18%;':'bottom:19%;');if(i<0){running=0;return}
prompt.text=i===6&&reply>t?msg:promptKey(p.voyage)+ '   '+labels[i]
if((p.voyage.use.pressed||prompt.press.pressed)&&running<=0){kind=i;
if(i===1){until=t+10;if(!stain)stain=spawn({zest:1,at:[11,a.x,a.y,a.z],rotation:[0,p.rotation.y,0],size:[p.size.x,p.size.y,p.size.z],passable:true})}
if(i===6){running=.47;if(!open||t<refill){open=!open;reply=0;sound('cdn/sfx-fridge-door-rubber-seal-pop-and-rattle.mp3',p)}else if(bad){reply=t+2;msg='Rule 3  •  No food after midnight!';(p.mog??={}).no=t+1.5;submit(p,21,'emote',30,[L[30]])}else{refill=t+35;if(p.voyage.hero===22)(p.alpha??={}).snack=true;reply=t+2;let hp=p.voyage.hp;p.voyage.hp=Math.min(100,hp+20);msg='Fried chicken  •  '+(hp<100?'+'+(p.voyage.hp-hp)+' HP':'Full health');sound('cdn/sfx-crunchy-fried-chicken-bite.mp3',p)}return}
if(i===5)hang();if(i===2){on=!on;light.light.lamp.intensity=on?4:0}if(i===3)wait();running=i===1?1.5:i===0?.91:.28;sound(['cdn/sfx-mechanical-click-egg-cracking-ceramic-bowl.mp3','cdn/sfx-blender-whir-splash.mp3','cdn/sfx-lamp-switch-click.mp3','cdn/sfx-soft-sheets-rustle.mp3','cdn/music-christmas-jazz-radio-jingle.mp3','cdn/sfx-metallic-sword-swish.mp3'][i],p,{gain:.49,loop:false})}
if(running>0){running-=dt;if(kind===0||kind===1){let j=kind===1;for(let k=0;k<(j?3:1);k++){let t=1-running/.91;if(!j&&t>dt/.91+.0001)break;let obj=spawn({at:[11,j?-837.72:-839.48,j?6.34:6.15,j?-24.14:-23.91],passable:true,flakeX:true,tinsel:8,color:j?[.81,.17,66]:[.98,.02,89],size:j?[.053,.096,.045]:[.1,.13,.1],ends:time.now+.65});obj.spray=[j?(Math.random()-.5)*3:.55,j?3+Math.random()*1.3:.35,j?Math.random()*2.4:0]}}}}
