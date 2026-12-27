import {archiveScore} from './orrery'
import {currentArchive} from './storyDesk'
import {gate,startGlass} from "./transitGlass"
import {smokedPanel} from './colliderUI'
import {principal} from './principal'
import {cue,pickTone} from './menuTone'
import {trails} from "./gannoid"
import {realmOn,prepareValley} from "./realm"
import {photos} from './stills'
import {roam} from './roam'
import {title,soundtrack} from './titles'
export const schema={magDown:'button',magFast:'button',storyLink:'button',desktopLook:"u8",tabletLook:"u8",phoneLook:"u8",favKey:'button',filterKey:'button',clawTimes:"time[9]",clawCue:"u8",clawLen:"f32",hideDialogue:"bool",parkerHours:'f32',scoutHours:'f32',blockLevels:"u8",jEm:'u8',jUntil:'time',jCombo:'u8',jSwing:'time',jMorph:'time',jBag:'time',jThrow:'time',vnHours:'f32',vnHit:'time',vnFire:'time',vnDash:'time',vnCar:'time',vnIdle:'time',vnUntil:'time',vnBurst:'time',vnEm:'u8',vnCombo:'u8',gobHours:'f32',gobFly:'bool',thorHours:'f32',hulkHours:'f32',staneHours:'f32',gridHours:'f32',partner:'button',scottHours:'f32',doomHours:'f32',jet:'f32',hover:'bool',downJet:'button',nyFound:"text",spPerch:'button',spDive:'button',spHold:'button',spDodge:'button',spSwap:'button',spGarage:'button',spPose:'u8',spPhase:'f32',spPitch:'f32',spYaw:'f32',spLean:'f32',recentCast:'u16[6]',flightC:'button',wheelPad:'button',quick:'button',five:'button',activeSkinIds:"text",skins:"button",listenTest:"button",umL:'button',umR:'button',pageLeft:'button',pageRight:'button',browse:'button',dash:'button',lamps:'button',siren:'button',beacons:'button',horn:'button',open:"button",switcher:"button",brake:"button",seat:"thing",destination:'u16',mode:'u8',hero:'u16',hp:'f32',charge:'f32',cool:'f32',hit:'f32',panic:'bool',focusGun:'button',reload:'button',fire:'button',use:'button',fight:'button',trick:'button',ultimate:'button',pause:'button',map:'button',boss:'f32',any:'button',ok:'button',back:'button',up:'button',down:'button',left:'button',right:'button',info:'button',settings:'button',search:'button',padCheck:'button',lt:'button',rt:'button',one:'button',two:'button',three:'button',four:'button',inGame:'bool',gannoidsBalance:'u32',owned:'u32',extendedOwned:'u32[2047]',lastAmity:'u16',cleared:'u32',hours:'f32',surfStain:'f32',story:'u8',singlePerspective:'bool'}
export const starts={magDown:['ControlLeft','ControlRight'],magFast:'PadL3',storyLink:['KeyL','PadBack'],favKey:'KeyP',filterKey:'KeyY',partner:['KeyT'],downJet:['KeyC','PadLB'],spPerch:['Mouse1','KeyV','PadLB'],spDive:['KeyC','PadL3'],spHold:['Mouse2','PadRB'],spDodge:['ShiftLeft','ShiftRight','PadB'],spSwap:'KeyX',spGarage:'KeyB',flightC:'KeyC',wheelPad:'PadDown',quick:['KeyX','PadL3'],five:'Digit5',skins:["KeyC","PadRT"],listenTest:"KeyU",umL:['KeyZ','PadLB'],umR:['KeyN','PadRB'],pageLeft:['PageUp','PadLB'],pageRight:['PageDown','PadRB'],browse:['KeyF','PadL3'],dash:['ShiftLeft','ShiftRight'],lamps:['KeyL','PadUp'],siren:['KeyJ','PadRight'],beacons:['KeyK','PadLeft'],horn:['KeyH','PadL3'],open:["KeyV","PadR3"],switcher:["KeyC","PadX"],brake:["Space","PadA"],mode:0,hp:100,focusGun:'Mouse2',fire:['Mouse0','PadRT'],reload:['KeyR','PadLB'],use:['KeyE','PadY'],fight:['KeyF','PadX'],trick:['KeyG','PadB'],ultimate:'KeyQ',pause:['Escape','PadStart'],map:['KeyM','PadBack'],any:['Space','KeyW','KeyS','KeyA'],ok:['Enter','PadA'],back:['Backspace','PadB'],info:['KeyI','PadX'],settings:'KeyO',search:['KeyT','PadY','Slash'],up:['ArrowUp','PadUp'],down:['ArrowDown','PadDown'],left:['ArrowLeft','PadLeft'],right:['ArrowRight','PadRight'],padCheck:'PadLT',lt:['BracketLeft','PadLT'],rt:['BracketRight','PadRT'],one:'Digit1',two:'Digit2',three:'Digit3',four:'Digit4'}
let init=false,navTime=0,heldNav=null
on('frame',(_,dt)=>{navTime+=Math.min(dt,.08)})
function repeatOptions(p,v,n){
 const context=p.fittingRoom?'skins':p.showroom?'fleet':[1,2,4,5,6].includes(v.mode)?v.mode:null
 if(context===null){heldNav=null;return}
 const X=p.walk.move.right,Y=p.walk.move.forward,mag=Math.max(Math.abs(X),Math.abs(Y)),keys=['left','right','up','down']
 const press=keys.find(k=>n[k]);let k=press||keys.find(k=>v[k].held)
 if(!k&&mag>(heldNav?.context===context ? .43:.67))k=Math.abs(X)>Math.abs(Y)?X>0?'right':'left':Y>0?'up':'down'
 if(!k){heldNav=null;return}
 if(press||!heldNav||heldNav.k!==k||heldNav.context!==context){
  n[k]=true;heldNav={k,context,start:navTime,next:navTime+.34};return
 }
 if(navTime>=heldNav.next){n[k]=true;heldNav.next=navTime+.061+.126*Math.exp(-1.55*(navTime-heldNav.start-.34))}
}
export function step(p,dt){if(p.player!==me||p.poolGame)return;let v=p.voyage;listen(v);if(!init){v.story=0;v.singlePerspective=false;v.mode=0;v.inGame=false;v.boss=0;v.destination=0;p.at=[2,0,900,0];init=true}let n={};for(let k of ['ok','back','up','down','left','right','pause','search','info'])n[k]=v[k].pressed;if(v.mode===1||v.mode===2){n.list=v.browse.pressed;n.prev=v.pageLeft.pressed;n.next=v.pageRight.pressed}repeatOptions(p,v,n);for(const stick of having("input/control")){let c=stick.input.control;if(v.mode!==3||p.showroom){if(c.x>=0){stick.savedX=c.x;c.x=-3}}else if(c.x<0)c.x=stick.savedX??.22}if(!v.destination&&v.mode===1&&!v.inGame)v.mode=2;

if(v.inGame&&p.at.space===1&&p.at.x>950)p.at=[4,p.at.x,p.at.y,p.at.z];if(transfer(p)){principal(p,dt);return}let before=v.mode,show=!!p.showroom;if(v.mode!==0||v.inGame)roam(p,dt,n,photos);if(before===3&&(v.mode!==3||!show&&p.showroom))cue(1);else if(before>=4&&v.mode===3)cue(2);
title(p,dt,n);
if(!v.inGame&&v.mode<3){if(v.mode!==1)v.destination=0;p.motion.move.vy=0;if(p.at.space!==2||p.at.y<899.98)p.at=[2,0,900,0]}
archiveScore(p,currentArchive());if(!transfer(p)){soundtrack(v,p);trails(p)}principal(p,dt)}


let city,royal,active=-1,buildIsland
function transfer(p){if(p.voyage.story>=11&&p.inquiry)return false;let v=p.voyage;if(v.story===5&&p.inquiry&&p.at.space===20&&!p.crossing)return false;if(gate(p))return true
 if(v.inGame&&p.at.space===1&&p.at.x< -1500){p.at=[7,p.at.x,p.at.y,p.at.z];let car=v.seat;if(car?.at?.space===1)car.at=[7,car.at.x,car.at.y,car.at.z]}
 const place=v.seat?.at||p.deck?.boat?.at||p.at
 let id=v.inGame?(place.space===21?10:place.space===15?9:place.space===14?8:place.space===13?7:place.space===11?6:place.space===10?5:place.space===9?4:place.space===4?2:place.space===7||place.space===6||place.x< -1500?3:1):0
 if(active===id&&!p.crossing){if(id===3&&p.cityRev!==101){if(!p.unifying){p.unifying=true;import('./city.js').then(m=>{city=m;p.unifying=false;if(active===3){city.clear();city.build();p.cityRev=101}})}}return false}
 if(!p.crossing){
  if(city)city.clear();else if(royal)for(let t of having("ny"))destroy(t);realmOn(false);for(let o of having('harbor'))destroy(o);if(active!==2)for(let o of having('realm'))if(o.realm)destroy(o)
  active=0;if(id===10){active=id;return false}if(id===9||id===8||id===7||id===6||id===4||id===5){active=id;startGlass(p,id);return gate(p)}if(!id)return false
  let card=spawn({style:`position:absolute;inset:0;background:radial-gradient(ellipse at 50% 110%,#203754,#090e20 58%,#020510);color:#dff5ff;display:flex;align-items:center;justify-content:center;font:900 clamp(19px,4vmin,52px) Arial;letter-spacing:2px;`,text:id===8?'ENTERING   /   LATVERIA':id===3?'ENTERING   /   NEW YORK':id===2?'ENTERING   /   ARTISANS':'ENTERING   /   AMITY ISLAND'})
  p.crossing={card,id,created:false,cleanStart:true};soundtrack(v,p);return true
 }
 let trip=p.crossing
 // Cancel even if the previous trip left parts behind before the scene finished.
 if(trip.failed||v.pause.pressed||trip.building){
  if(trip.id===3||trip.id===8){for(let o of having('ny'))destroy(o)}
  else if(trip.id===1){for(let o of having('harbor'))destroy(o)}else realmOn(false)
  destroy(trip.card);p.crossing=null;active=0;v.inGame=false;v.mode=0;v.destination=0;p.at=[2,0,900,0];return true
 }
 if(!trip.created){
 // A trip interrupted in coastBuild can still be open on a live device.
 if(trip.id===3&&!trip.cleanStart){trip.cleanStart=true;trip.requested=false;trip.ready=false;for(let o of having('ny'))destroy(o);return true}
 // The previous scene may have been only partly constructed. Drain its local
 // pieces rather than waiting for a failed constructor to remove them.
 let clearing=false
 for(let tag of ['ny','harbor','realm'])for(let o of having(tag)){
  destroy(o);clearing=true
 }
 if(clearing)return true
 if(!trip.requested){trip.requested=true;let job=trip.id===8?import('./latveria.js').then(m=>{royal=m}):trip.id===3?import('./city.js').then(m=>{city=m}):trip.id===1?import('./islandBuild.js').then(m=>{buildIsland=m.setHarbor}):prepareValley();job.then(()=>trip.ready=true).catch(()=>trip.failed=true)}
 if(!trip.ready)return true
 trip.building=true
 if(trip.id===8)royal.build();else if(trip.id===3){city.build();p.cityRev=101}else if(trip.id===1)buildIsland(true);else realmOn(true);trip.building=false;trip.created=true;return true}
 for(let o of having(trip.id===8||trip.id===3?'ny':trip.id===1?'harbor':'realm')){active=trip.id;if(active===1)buildIsland(true);destroy(trip.card);p.crossing=null;startGlass(p,active);return gate(p)}return true}

import {groups as buses,output as mixOut} from 'lib/sound/core'
let testUntil=0,testCard,levels=[]
function listen(v){
 if(me.builds&&v.listenTest.pressed&&!testCard){
  testUntil=time.now+12
  levels=[buses.music,buses.sfx].map(b=>b?.gain??1)
  levels.push(mixOut.gain.value)
  testCard=spawn({text:'',style:'position:absolute;top:16%;left:50%;transform:translateX(-50%);'+smokedPanel+'border-bottom:1px solid #93dfff88;padding:12px 20px;color:#dff5ff;font:bold 14px sans-serif;z-index:9999'})
 }
 if(!testCard)return
 let r=testUntil-time.now
 if(buses.music)buses.music.gain=r>8?0:levels[0]
 if(buses.sfx)buses.sfx.gain=r<=8&&r>4?0:levels[1]
 mixOut.gain.value=r<=4&&r>0?0:levels[2]
 testCard.text='SOUND CHECK   /   '+(r>8?'MUSIC OFF':r>4?'EFFECTS OFF':'MIX OFF')
 if(r<=0){destroy(testCard);testCard=null}
}
