import {balance} from './balanceRC'
import {hasRead} from './readActive'
import {cheer,handsUp} from './airtime'
import {swingLeg,looseLeg,arcArm} from "./swingLeg"
import {delivery} from './delivery'
import {hive} from './hive'
import {equipped} from './outfits'
import {ooze} from './inkburst'
import {sound} from './heroMix'
import {threads,unthread} from './aerial'
const biography="Formed from the chaotic fusion of disgraced investigative journalist Eddie Brock and a carnivorous alien symbiote cast out by its own hive, this uneasy partnership operates as a brutal 'Lethal Protector.' While the symbiote grants immense strength, shapeshifting tendrils, and rapid regeneration, it also brings an insatiable hunger that Eddie desperately tries to curb with chocolate and tater tots. Together on the run, host and parasite bicker nonstop while battling deadlier symbiotes and cosmic hunters."
const shaderProfile='pbr_realistic',category='Standalone',activeSkinId='venom_spumc'
export const venom={id:'venom',name:'Venom',title:'The Lethal Protector',realName:'Eddie Brock',universe:'Marvel',subcategory:"Marvel > Spidey's Rogues",categoryRow:'Villains',firstAppearance:'Amazing Spider-Man #299, 1987',quote:'The way I see it... we can do whatever we want.',biography,bio:biography,gannoidsValue:19285,isUnlocked:true,canDriveVehicles:true,canDrive:true,humanoid:true,activeSkinId,skinCategories:[category,'GWCOG'],skins:[{thumbnailAsset:'cdn/value.f4736eb648abd86fa20cf3173a3c49a76bb31059eecca12c45b6f887deca6d89.webp',id:activeSkinId,name:'SPUMC',category,categoryId:category,slot:1,isDefault:true,isUnlocked:true,shaderProfile,visualOverride:{shaderProfile},description:'Life Foundation • Symbiote'},...hive],owl:{name:'Life Foundation',status:'stubbed'},vu:null,primary:'Symbiote Tendril Lash & Glob',melee:'Symbiote Savagery',gimmick:'Lethal Protector',ultimate:'Venom-Mobile',lbo:["Venom (2018);Unleashing the Beast;Symbiote Slaughter;Riot's Rampage;Symbiote Showdown;Chaos in the Sky",'Let There Be Carnage;Crimson Escape;Symbiote Separation;Ravencroft Breakout;Graveyard Brawl;Final Devouring','The Last Dance;Drunk on the Run;Symbiote Standoff;Area 51 Anomaly;Symbiote Uprising;Sacrifice of the Codex']}
const voices=['cdn/value.6ec3c11d6e985baf508392f0313b719c02605311e87e5cf9a46c41f73bfc2c9f.mp3', 'cdn/value.df1374c8274d1bf58ee69ab6119089779345128ef5913a05c8d3134deaa895f3.mp3', 'cdn/value.42c5094605c432b3ab88693b271883ca56c7aa116a35e36111e43dedf9e4b1e1.mp3', 'cdn/value.ec9a6d0a8b4b81d6a8fc380fc4f0d8da679203ec3d12777fa5a7d7582d05836b.mp3', 'cdn/value.fa45ea44e350c8f39a8065ed88bb8b4a09347ca960210e92ef88468db1120194.mp3', 'cdn/value.c16025981069e005e3095e1cf2f36aa95c983ea7cb99003aed76a243860802cb.mp3']
export function snack(p,k){p.bark?.stop(.1);if(!hasRead(p))p.bark=sound(voices[k],p,{rate:k===5?1:delivery(16),group:'voice',gain:k>=4?.57:1});if(k<4){p.voyage.vnEm=k+1;p.voyage.vnUntil=time.now+[7,3,5,3][k]}}
export function beast(at,yaw,skin){let o=spawn({at,rotation:[0,yaw,0],passable:true,fitting:true});o.cut=skin?.visualOverride?.vnCut||0;o.bits=[];o.vnLanded=0;pose(o);return o}
const {sin,cos,min,max,hypot}=Math
function pose(o,p){let t=time.now,v=p?.voyage||{spPhase:0,spLean:0,vnHit:0},m=p?.motion?.move||{x:0,z:0},a=v.spPose,k=0,wall=a===6||a===7,swing=a===1||a===2,air=m.airborne,car=v.vnCar>t,em=v.vnUntil>t?v.vnEm:0,run=min(1,hypot(m.x||0,m.z||0)/7),w=wall?sin(v.spPhase*6.28):run*sin(t*10),hit=max(0,min(1,(v.vnHit-t||0)*2)),slam=sin(hit*3.14),duck=a===25?.43:max(0,(o.vnLanded||0)-t)*1.2+(v.vnCombo===2?.34*slam:0)
function part(parent,id,x,y,z,r=0,u=0,b=0,d=1){let l=o.bits[k]||(o.bits[k]=spawn({symbiote:id,passable:true}));k++;l.symbiote=id+(id<=6?16*(o.cut||0):0);l.at=[parent,x||0,y||0,z||0];l.rotation=[r||0,u||0,b||0];l.size=[d,d,d];return l}
if(car){part(o,10,0,.8+.035*sin(t*24),0,.018*sin(t*17),0,.038*cos(t*11));part(o,11,0,.65,-2.36,.12*sin(t*8),.21*sin(t*5))}
else{
let dt=min(.08,t-(o.lastTick??t)),flow=mainCamera?.eye?.venomFlow?.value||1;o.lastTick=t
function ease(id,target,speed=16){let old=o[id];return o[id]=old==null||!p?target:target+(old-target)*Math.exp(-dt*speed)}
let pace=ease('stride',air||wall?0:run,10),breath=sin(3.1*t),sway=sin(1.63*t),fast=flow*pace
let phase=o.gait=(o.gait||0)+dt*(5+7*pace),stride=sin(phase),bounce=-cos(2*phase),dash=v.vnDash>t,dive=a===4,zip=a===5,perch=a===25,fall=air&&!swing&&!wall&&!zip&&!dive
let side=a===1?1:-1,pull=sin(v.spPhase*3.14),turn=flow*(swing?side*(.29-.57*v.spPhase):fast*.35*stride),u=1-hit,wind=hit?sin(3.14*min(1,u/.35)):0,strike=hit?sin(Math.PI*max(0,min(1,(u-.27)/.73))**.62):0,c=v.vnCombo
let talk=em?min(1,(v.vnUntil-t)*4):0,laugh=em===4?talk*Math.abs(sin(9*t)):0,flex=em===2?talk:0,no=em===3?talk:0,hi=em===1?talk:0,fire=min(1,max(0,(v.vnFire-t)*4)),chatter=v.vnIdle>t?min(1,(v.vnIdle-t)*2):0
let load=ease('coil',perch?.48:dash?.32:wall?.09:max(0,(o.vnLanded||0)-t)*1.65+(c===2?.39*strike:.11*wind)+pace*(.108+.064*bounce)+.11*laugh,21)
let lean=ease('bend',wall?-.1:dive?-2.4:zip?-.72:swing?.32-.67*v.spPhase:dash?-1.07:fall?-.63-.19*sin(7*t):-.27-.28*fast-.31*load+.05*flow*breath+.27*flex-.25*laugh+.18*wind-.38*strike)
let twist=ease('twist',turn+.085*sway+flow*((c===0?.86:c===1?-.49:0)*(wind-strike)-.38*fire+.14*no*sin(t*8)),24)
let roll=ease('bank',swing?.54*v.spLean+side*.17*pull:.09*fast*stride+.04*sway+.16*hi)
let coil=a===26?v.spPhase:0,burst=a===28?pull:0
if(coil){load=.54*coil;lean=-.27-.78*coil;twist=.24*coil}
if(a===27)lean=-.22
if(burst){lean+=1.13*burst;twist+=.44*burst}
let body=part(o,0,.042*stride*pace,1.041-load+.024*breath,wall?.14:0,lean,twist,roll)
let head=part(body,1,0,.961+.023*flex,-.19-.038*hi,ease('nod',-.62*lean+.05*breath+.32*flex-.24*laugh+.11*hi*cos(5*t)+.07*chatter*sin(9*t)),ease('scan',-.61*twist+.21*flow*sin(t*1.22)*(1-pace)+.54*no*sin(t*9)+.71*chatter),ease('tilt',-.51*roll+.53*hi+.15*no+.1*sway))
part(head,2,0,-.13,-.21,.26*sin(6*t)+.34*hi*cos(t*11),.41*sin(4*t)+.44*laugh,.43*cos(t*6)+.68*hi*sin(t*9),1+.64*hi+.19*strike+.12*flow*breath)
for(let s of [-1,1]){
 let reach=zip||swing&&s===side,f=s*stride,climb=s*sin(v.spPhase*6.283),knee=max(0,s*cos(phase)),rear=max(0,-s*cos(phase))
 let ax=.09-.97*f*fast+.12*flow*sin(3*t+s),spread=.42+.12*breath+.09*sway*s,elbow=.58+.34*pace-.2*f+.1*sin(t*3+s),sweep=.12*s
 if(reach){ax=zip?2.12:2.68+.23*pull;spread=zip?.21:.18+.21*(1-pull);elbow=.18+.43*pull}
 else if(wall){ax=1.58+.77*climb;spread=.78+.31*climb;elbow=.41+.27*climb}
 else if(swing){ax=-.48+.93*pull;spread=1.24-.51*pull;elbow=.52+.43*pull}
 else if(dive||dash){ax=-.81+.14*sin(16*t+s);spread=.8;elbow=.21}
 else if(fall){ax=.29+s*.77+.28*sin(t*6);spread=1.16+.17*cos(8*t);elbow=.61}
 else if(perch){ax=.83+s*.32;spread=.51;elbow=.14}
 else if(em){ax+=flex*1.57+hi*(s===1?1.03:.12)+no*.79+laugh*.47;spread+=flex*1.21+hi*.32+no*.71+laugh*.51;elbow+=flex*1.16+.42*laugh+.18*no}
 if(!reach){if(hit&&(s===1||c!==0)){ax+=(c===2?2.61:-.69)*wind+strike*(c===2?.86:1.76);spread+=.91*wind+.29*strike;elbow+=.44*wind-.41*strike;sweep+=s*(wind*.65-strike*.64)}else if(fire&&s===1){ax+=fire*1.74;spread-=.31*fire;elbow-=.44*fire}}
 if(coil){ax=.97*coil;spread=.55;elbow=.17}
 if(a===27){ax=-1.04;spread=.56;elbow=.34}
 if(burst){ax=.32+.61*burst;spread=.55+1.48*burst;elbow=.37+.41*burst;sweep=s*.68*burst}
 if(!hit&&!fire&&(swing||fall&&!m.swims&&(!a||a===3))){[ax,elbow,spread,sweep]=arcArm(o,v,m,s,2)}
 let arm=part(body,3,.444*s,.661+.035*s*stride*pace+.045*flex,0,ease('lift'+s,ax,reach?32:24),ease('across'+s,sweep),s*ease('wide'+s,spread)),fore=part(arm,4,0,-.416,0,ease('bend'+s,elbow,22),.14*sin(t*5+s),s*.11);o[s===1?'rightPalm':'leftPalm']=fore
 let hip=.31+load*1.9+f*fast+.29*knee*pace,shin=-.55-load*2-.91*pace*rear,wide=.19+load*.87
 if(wall){hip=1.18-.83*climb;shin=-1.27+.42*climb;wide=.89}
 else if(swing||fall||zip){let tuck=swing?s*side:s;hip=.61+.72*tuck+.37*pull;shin=-1.12-.52*tuck-.31*pull;wide=.52+.22*tuck}
 else if(dive||dash){hip=-.42+s*.37;shin=-.71+s*.29;wide=.28}
 if(coil){hip=.32+1.34*coil;shin=-.55-1.65*coil;wide=.21+.64*coil}
 if(burst){hip=.52+.94*burst;shin=-1.45;wide=.45+.65*burst}
 if(swing){o.lastLine=t;o.lineSide=-side;[hip,shin,wide]=swingLeg(v,s,2)}
 else if(fall&&!m.swims&&(!a||a===3)){[hip,shin,wide]=looseLeg(o,m,s,2)}
 let thigh=part(o,5,.164*s,1-load,0,ease('hip'+s,hip,22),0,s*ease('out'+s,wide));part(thigh,6,0,-.513,0,ease('shin'+s,shin,24));if(slam&&c===1)part(fore,7,0,-.42,0,0,s*(slam*2-1),0,3*slam)
}
if(v.vnIdle>t){let d=min(1,(v.vnIdle-t)*2,(6-v.vnIdle+t)*2);part(body,7,.32,.724,0,1.54,0,0,d*.52);part(body,1,.32,.724+.52*d,0,0,.91,0,.57*d)}}
if(car||v.vnDash>t||v.vnBurst>t)for(let i=0;i<14;i++)part(o,7,car?(i%2?1.17:-1.17):.68*sin(i),.71+.28*cos(i),car?-1.72:0,.42*sin(t*10+i),car?(i%2?-1:1)*(.75+.25*sin(i+t)):i*2.4,t*8,car?1.05:2.4)
while(o.bits.length>k)destroy(o.bits.pop())}
import {perform as restingCast} from './habits'
export function step(dt){baseCastStep(dt);restingCast([16])}
function baseCastStep(dt){ooze();for(let p of having('player','voyage')){let v=p.voyage,o=p.beast,t=time.now,m=p.motion.move;if(v.hero!==16||!v.inGame||v.seat&&v.seat.motorArt!==44&&v.seat.motorArt!==40||p.deck||p.crossing){if(o){for(let l of o.bits)destroy(l);destroy(o);p.beast=null;if(p.player===me&&v.hero!==3&&v.hero!==14)unthread(p)}continue}if(v.mode===3)v.vnHours+=dt/3600;if(!o)o=p.beast=beast([p,0,-.9,0],0);if(p.player===me){if(!o.vnRest||m.airborne||hypot(m.x,m.z)>.3||v.vnHit>t||v.vnFire>t||v.mode!==3)o.vnRest=t;if(t-o.vnRest>12){o.vnRest=t+8;v.vnIdle=t+6;snack(p,4);o.reply=t+3}if(t>=o.reply){o.reply=null;snack(p,5);delete o.reply}}
let wall=v.spPose===6||v.spPose===7;if((o.vnFall< -8&&!m.airborne)||wall&&!(o.vnMark>t)){let a=p.at,r=p.rotation.y;spawn({symbiote:9,passable:true,at:[a.space,a.x-(wall?.32*sin(r):0),a.y-(wall?0:.885),a.z-(wall?.32*cos(r):0)],rotation:[wall?1.57:0,r,0],ends:t+2});o.vnMark=t+.3;if(!wall){o.vnLanded=t+.3;sound('cdn/sfx-heavy-ground-slam.mp3',p);p.impactTime=t}}o.vnFall=m.vy;o.cut=equipped(p,venom)?.visualOverride?.vnCut||0;pose(o,p);if(v.seat?.motorArt===44){let z=balance(v.seat);for(let l of o.bits){let k=l.symbiote%16,s=Math.sign(l.at.x||l.at.parent?.at?.x)||1;if(k===5)l.rotation=[z.leg(s),0,0];if(k===6)l.rotation.x=z.knee(s);if(k===3)l.rotation=[.12,0,z.arm(s)]}}else if(v.seat?.motorArt===40){o.at=[p,0,-.97,0];for(let l of o.bits){let k=l.symbiote%16;if(k===5)l.rotation=[1.47,0,0];if(k===6)l.rotation.x=-1.33;if(k===3){l.rotation=[1,0,0];cheer(v.seat,Math.sign(l.at.x),l)}}}else{ o.at=[p,0,-.9,0];if(p.player===me)threads(p)}}}
venom.lbo=venom.lbo.map(c=>{let [mediaTitle,...names]=c.split(';');return {mediaTitle,status:'stubbed',levels:names.map((name,i)=>({name,number:i+1,status:'stubbed'}))}})
