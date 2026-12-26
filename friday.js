import {balance} from './balanceRC'
import {cheer,handsUp} from './airtime'
import {universeSkin} from './universeWard'
import {finale} from './finalFriday'
import {lakeCuts} from './lakeCuts'
import {equipped} from './outfits'
import {grip} from './scooterPose'
import {sound} from './heroMix'
const biography="Born with physical and mental ailments, Jason Voorhees was neglected by those tasked with his care and left to drown in the waters of Crystal Lake. After surviving the ordeal and witnessing the death of his beloved mother, he transformed into a silent, relentless guardian of the woods who hunts any who intrude upon his territory. Wearing a signature hockey mask to hide his features, he has become an unstoppable legend that seemingly returns from the grave to continue his quest for vengeance."
const lbo=["Friday the 13th Part 2;The Return to Crystal Lake;A Spear in the Heart;Shadows of the Shack;The Machete Awakens;Final Kill","Friday the 13th Part III;The Wounded Escape;Shelly's Prank Gone Wrong;The Biker Showdown;The Final Confrontation;The Unmasking","Friday the 13th: The Final Chapter;Morgue Mayhem;The Hitchhiker's Fate;Teenage Bloodbath;The Jarvis Hunt;Machete to the Skull","Friday the 13th Part 6: Jason Lives;Buried Nightmares;Forest Green Slaughter;Murderous Hunt;Jason's Return to the Camp;Watery Tomb","Friday the 13th Part VII: The New Blood;Emergence of Power;The Experiment's Edge;The Teen Kill Frenzy;The Final Showdown;Depths of Crystal Lake","Friday the 13th Part VIII: Jason Takes Manhattan;Pranked and Reborn;Sailing Into Chaos;A Journey of Terror;To New York, with Death;Sewage of the Damned","Jason Goes to Hell: The Final Friday;FBI vs. Jason;Possessed Pursuit;The Voorhees Curse;Dagger of Destiny;Hell's Grasp","Jason X;Cryo-Slaughter;Frostbite Fatality;Shuttle to Death;Cyborg Slayer;Spacefall Massacre"].map(c=>{let [mediaTitle,...a]=c.split(';');return {mediaTitle,status:'stubbed',levels:a.map((name,i)=>({name,number:i+1,status:'stubbed'}))}})
export const jason={logo:'cdn/image-u3nesk5b5.webp',id:'jason',name:'Jason Voorhees',title:'The Drowned Boy of Crystal Lake',realName:'Jason Voorhees',universe:'Friday the 13th',subcategory:'Friday the 13th',categoryRow:'Villains',firstAppearance:'Friday the 13th, 1980',quote:'...',bio:biography,biography,gannoidsValue:25220,isUnlocked:true,canDrive:true,canDriveVehicles:true,humanoid:true,activeSkinId:'jason_part_3',skinCategories:['Standalone'],skins:[{thumbnailAsset:'cdn/value.720c5dee61e06a764bb8f78362948d84d0279e648c73c8635cc1e6a45e5b01cb.webp',id:'jason_part_3',name:'Part 3',description:'Friday the 13th Part III, 1982',slot:1,category:'Standalone',categoryId:'Standalone',isUnlocked:true,isDefault:true,shaderProfile:'pbr_realistic',visualOverride:{shaderProfile:'pbr_realistic'}},...lakeCuts,...finale,universeSkin],owl:{name:'Camp Crystal Lake',status:'stubbed'},vu:null,lbo,melee:'Machete Cleave',primary:'Throwing Knives',gimmick:'Stalker Shift',ultimate:'Sleeping Bag Killer'}
export const sting='cdn/f13-ki-ki-ki-ma-ma-ma-horror-vocal-c6loyba8.mp3'
export function silent(p,k){let v=p.voyage;v.jEm=k+1;v.jUntil=time.now+2.6;sound([sting,'cdn/sfx-heavy-exhale-blade-scrape.mp3','cdn/sfx-neck-joint-crack.mp3','cdn/sfx-ominous-heavy-breathing-behind-mask.mp3'][k],p,{gain:k?.8:.36})}
const {sin,cos,min,max,hypot}=Math
export function killer(at,yaw,skin){let o=spawn({at,rotation:[0,yaw,0],passable:true,fitting:true});o.cut=skin?.visualOverride?.jCut||0;o.bits=[];pose(o);return o}
function pose(o,p,dt=0){let v=p?.voyage||{},t=time.now,m=p?.motion.move,i=0
function part(parent,id,x,y,z,r=0,u=0,b=0){let l=o.bits[i]||(o.bits[i]=spawn({hockey:id,passable:true}));i++;let plated=o.cut===8&&(id===2?x>0:id===4?x<0:(id===3||id===5)&&parent.hockey%16>=12);l.hockey=id+(id<6?16*(o.cut||0):0)+(plated?10:0);l.at=[parent,x,y,z];l.rotation=[r,u,b];return l}
if(v.seat){
 const car=v.seat,k=car.motorArt,bike=k===24,scoot=k===26,boat=k===1,ford=k===16,bug=k===8,taxi=car.taxi!==undefined
 // Pelvis and controls in chassis coordinates. The gameplay capsule rides at its seat marker, not foot level.
 const [x,y,z,pitch]=k===52?[-.37,.604,.25,-.08]:k===51?[-.36,.596,.23,-.08]:k===44?[-.116,1.106,.1,balance(car).bend]:k===40?[0,.97,.18,-.1]:bike?[0,.919,.21,-.29]:scoot?[0,.91,.18,-.25]:boat?[0,4.27,1.79,-.1]:ford?[-.347,.82,.12,-.11]:bug?[-.42,.886,.068,-.13]:[-.45,taxi?.62:1.013,.125,-.095]
 const body=part(o,0,x-p.at.x,y-p.at.y+.9,z-p.at.z,pitch)
 part(body,1,0,.831,-.084,-pitch-.07)
 for(let side of [-1,1]){
  let [gx,gz]=scoot?grip(car.barYaw||0,side):bike?[.38*side,-.32]:[x+side*(boat?.29:.177),boat?1.2:bug?-.484:-.37]
  let gy=bike?1.11:scoot?1.035:boat?4.57:ford?1.16:bug?1.245:taxi?.91:1.432
  let dx=gx-x-side*.265,dy=gy-y,dz=gz-z,down=.521-dy*cos(pitch)-dz*sin(pitch),f=dy*sin(pitch)-dz*cos(pitch)
  let a=.292,b=.36,flex=Math.acos(max(-1,min(1,(down*down+dx*dx+f*f-a*a-b*b)/(2*a*b))))
  let arm=part(body,2,side*.265,.521,0,Math.atan2(hypot(dx,f),down)-Math.atan2(b*sin(flex),a+b*cos(flex)),Math.atan2(-dx,f))
  if(k===44)arm.rotation=[.12,0,balance(car).arm(side)];cheer(car,side,arm,part(arm,3,0,-a,0,flex))
  if(side===1)part(body,6,.222,.09,.014,-1.55,0,0)
  let thigh=part(body,4,side*(bike?.15:.116),0,0,k===44?balance(car).leg(side)-pitch:(bike?1.12:scoot?1.13:1.57)-pitch,bike?-.265*side:0,0)
  part(thigh,5,0,-.396,0,k===44?balance(car).knee(side):bike?-1.18:scoot?-1.12:-1.19)
 }
 while(o.bits.length>i)destroy(o.bits.pop());return
}
const ease=(a,b,x)=>{let f=max(0,min(1,(x-a)/(b-a)));return f*f*(3-2*f)}
const w=mainCamera?.eye?.jasonWeight?.value||1,ride=!!v.seat,air=m?.airborne&&!ride?1:p?.jLeap&&m?.swims?ease(0,.24,t-p.jLeap.start)*(.68+.32*ease(-2.3,0,p.jLeap.speed)):0
const speed=m?hypot(m.x,m.z):0
let h=o.pace=(o.pace||0)+(ride?-(o.pace||0):min(1,speed/(m?.swims?1.8:3))-(o.pace||0))*(1-Math.exp(-dt*13))
o.phase=p?.jStride!=null?p.jStride*Math.PI:(o.phase||0)+speed*dt*2.52
if(p?.jLeap&&m?.swims)h*=1-air;const ph=o.phase,step=cos(ph)*h,sway=sin(ph-.12)*h,drop=(.5+.5*cos(2*ph-.68))*h*(1-air)
let landing=t-(p?.jLand??-10),brace=ease(0,.073,landing)*(1-ease(.073,.4,landing))
const em=v.jUntil>t?v.jEm:0,et=em?2.6+t-v.jUntil:0,E=ease(0,1.04,et)*(1-ease(1.9,2.6,et)),wipe=em===2||em===4?E:0
let um=v.jBag>t,cycle=um?(1.98+t-v.jBag)%.66:0,slam=ease(.12,.28,cycle)*(1-ease(.37,.65,cycle))
let c=v.jCombo,age=v.jSwing>t?.65+(t-v.jSwing)/(p.swingDrag||1):0,throwing=v.jThrow>t,ta=throwing?.48+(t-v.jThrow)/(p.throwDrag||1):0
const load=ease(0,.21,age)*(1-ease(.225,.34,age)),cut=ease(.217,.34,age)*(1-ease(.425,.65,age)),thrust=ease(.085,.185,ta)*(1-ease(.245,.48,ta)),wind=ease(0,.09,ta)*(1-ease(.09,.18,ta))
const attack=load+cut,twist=(c===0?-.69:c===1?.56:-.32)*load+(c===0?.94:c===1?-.76:.37)*cut-.46*wind+.52*thrust
if(!o.rest||h>.02||em||age||um||throwing||ride)o.rest=t
const idle=ease(12,13.9,t-o.rest),breath=sin(t*1.46),tilt=em===3?-.49*ease(.27,.345,et)*(1-ease(1.5,2.4,et)):em===1?.46*E:.262*idle
const sink=.135*slam+.094*brace+(c===2?.108:.055)*cut+.031*load+.033*thrust
const lean=ride?-.045:-.063-w*(.105*h+.041*drop+.11*brace)-.46*slam-(c===2?.47:.24)*cut+.12*load-.21*thrust+.08*wind+.012*breath
const yaw=twist-.195*step*w,roll=w*(-.071*sway+.022*drop)+.09*load-.08*cut
const body=part(o,0,ride?0:.044*sway*w+.05*twist,ride?.46:.884-.045*h-.045*w*drop-sink+.004*breath,ride?0:-.085*cut-.06*slam,lean,yaw,roll)
let look=idle&&p?.player===me?mainCamera.rotation.y+Math.PI-p.rotation.y:1
part(body,1,0,.825,-.095,-.115-.62*lean-.075*E, idle*max(-1.45,min(1.45,Math.atan2(sin(look),cos(look))))-.68*yaw,tilt-.7*roll)
for(let s of [-1,1]){
 let right=s===1,swing=cos(ph-.43)*h*s
 let lift=.11-(m?.swims?.28:.37)*swing+.054*h+.04*breath+.23*air, spread=.19+(m?.swims?.16:.054)*h+.03*breath,elbow=.21+.17*h+.09*max(0,-swing),turn=0
 if(right){
   lift+=c===0?.78*load+1.57*cut:c===2?2.72*load+1.51*cut:-.45*attack
   turn+=c===0?-.84*load+.57*cut:0
   spread+=(c===0?.69:.23)*load+.14*cut
   elbow+=.42*load+.13*cut+1.15*wind
   lift+=2.16*wind+1.57*thrust+(em===1?.59*E:0)
   elbow+=em===1?1.05*E:0
 }else{
   lift+=c===1?.86*load+1.62*cut:.24*load-.38*cut
   elbow+=c===1?.96*load:.47*load
   spread+=.34*attack
 }
 lift+=.84*wipe;spread-=.49*wipe;elbow+=wipe*(.62+.21*sin(3*et))
 if(m?.swims){spread+=.14+.053*sin(t*1.8+s);lift+=.12*sin(t*1.7+s)-.19*h;elbow+=.13+.06*cos(t*1.8+s)}
 let arm=part(body,2,s*.265,.521,0,ride?1.18:um?2.87-1.61*slam:lift,turn,s*spread)
 let fore=part(arm,3,0,-.292,0,um?.29:elbow)
 if(right){if(ride||um||throwing)part(body,6,.219,.082,0,-1.44);else part(fore,6,0,-.364,0,-.86+.18*cos(ph-.95)*h+.81*load-.55*cut+.94*wipe+.63*E,.04+.04*breath+1.23*wipe+(c===0?1.28*cut:0))}
 // Legs pivot under the pelvis, independent of the upper body's cleave.
 const knee=.14+.14*h+(m?.swims?1.13:.86)*max(0,-s*sin(ph))*h+2.8*sink+.68*air
 const hip=ride?body:o
 let thigh=part(hip,4,ride?.108*s:body.at.x+.118*s,ride?0:body.at.y,ride?0:body.at.z-.059*s,ride?1.54:.56*step*s+.5*knee+.18*air+.078*s,0,s*(.087+.09*attack+.1*slam))
 part(thigh,5,0,-.396,0,ride?-1.42:-knee)
}
if(um)part(body,9,0,.99-.29*slam,-.46,-(p.at.space===4?1.32:1.52)*slam)
while(o.bits.length>i)destroy(o.bits.pop())}
import {perform as restingCast} from './habits'
export function step(dt){baseCastStep(dt);restingCast([17])}
function baseCastStep(dt){for(let p of having('voyage','player')){let v=p.voyage,o=p.killer;if(v.hero!==17||!v.inGame||p.deck||p.crossing||v.jMorph>time.now){if(o){for(let b of o.bits)destroy(b);destroy(o);p.killer=null}continue}if(!o)o=p.killer=killer([p,0,-.9,0],0);o.cut=equipped(p,jason).visualOverride?.jCut||0;pose(o,p,dt)}}
