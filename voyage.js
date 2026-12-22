import {trails} from "./gannoid"
import {realmOn,prepareValley} from "./realm"
import {photos} from './stills'
import {roam} from './roam'
import {title,soundtrack} from './titles'
export const schema={partner:'button',scottHours:'f32',doomHours:'f32',jet:'f32',hover:'bool',downJet:'button',nyFound:"text",spPerch:'button',spDive:'button',spHold:'button',spDodge:'button',spSwap:'button',spGarage:'button',spPose:'u8',spPhase:'f32',spPitch:'f32',spYaw:'f32',spLean:'f32',recentCast:'u16[6]',quick:'button',five:'button',activeSkinIds:"text",skins:"button",listenTest:"button",pageLeft:'button',pageRight:'button',browse:'button',dash:'button',lamps:'button',siren:'button',beacons:'button',horn:'button',open:"button",switcher:"button",brake:"button",seat:"thing",destination:'u16',mode:'u8',hero:'u16',hp:'f32',charge:'f32',cool:'f32',hit:'f32',panic:'bool',focusGun:'button',reload:'button',fire:'button',use:'button',fight:'button',trick:'button',ultimate:'button',pause:'button',map:'button',boss:'f32',any:'button',ok:'button',back:'button',up:'button',down:'button',left:'button',right:'button',info:'button',settings:'button',search:'button',lt:'button',rt:'button',one:'button',two:'button',three:'button',four:'button',inGame:'bool',gannoidsBalance:'u32',owned:'u32',extendedOwned:'u32[2047]',lastAmity:'u16',cleared:'u32',hours:'f32',surfStain:'f32',story:'u8',singlePerspective:'bool'}
export const starts={partner:['KeyT'],downJet:['KeyC','PadLB'],spPerch:['Mouse1','KeyV','PadLB'],spDive:['KeyC','PadL3'],spHold:['Mouse2','PadRT'],spDodge:['ShiftLeft','ShiftRight','PadB'],spSwap:'KeyX',spGarage:'KeyB',quick:['KeyX','PadL3'],five:'Digit5',skins:["KeyC","PadRT"],listenTest:"KeyU",pageLeft:['PageUp','PadLB'],pageRight:['PageDown','PadRB'],browse:['KeyF','PadL3'],dash:['ShiftLeft','ShiftRight'],lamps:['KeyL','PadUp'],siren:['KeyJ','PadRight'],beacons:['KeyK','PadLeft'],horn:['KeyH','PadL3'],open:["KeyV","PadR3"],switcher:["KeyC","PadX"],brake:["Space","PadA"],mode:0,hp:100,focusGun:'Mouse2',fire:['Mouse0','PadRB'],reload:['KeyR','PadLB'],use:['KeyE','PadY'],fight:['KeyF','PadX'],trick:['KeyG','PadB'],ultimate:'KeyQ',pause:['Escape','PadStart'],map:['KeyM','PadBack'],any:['Space','KeyW','KeyS','KeyA'],ok:['Enter','PadA'],back:['Backspace','PadB'],info:['KeyI','PadX'],settings:'KeyO',search:['KeyT','PadY','Slash'],up:['ArrowUp','PadUp'],down:['ArrowDown','PadDown'],left:['ArrowLeft','PadLeft'],right:['ArrowRight','PadRight'],lt:'PadLT',rt:'PadRT',one:'Digit1',two:'Digit2',three:'Digit3',four:'Digit4'}
let init=false,banked=false
export function step(p,dt){if(p.player!==me)return;let v=p.voyage;listen(v);if(!init){v.story=0;v.singlePerspective=false;v.mode=0;v.inGame=false;v.boss=0;v.destination=0;p.at=[2,0,900,0];init=true}let n={};for(let k of ['ok','back','up','down','left','right','pause','search','info'])n[k]=v[k].pressed;if(v.mode===1||v.mode===2){n.list=v.browse.pressed;n.prev=v.pageLeft.pressed;n.next=v.pageRight.pressed}if(v.mode===1||v.mode===2||v.mode===4||v.mode===5){let X=p.walk.move.right,Y=p.walk.move.forward,stick=Math.max(Math.abs(X),Math.abs(Y));if(!banked&&stick>.67){n[Math.abs(X)>Math.abs(Y)?X>0?'right':'left':Y>0?'up':'down']=true;banked=true}if(stick<.33)banked=false}for(const stick of having("input/control")){let c=stick.input.control;if(v.mode!==3){if(c.x>=0){stick.savedX=c.x;c.x=-3}}else if(c.x<0)c.x=stick.savedX??.22}if(!v.destination&&v.mode===1&&!v.inGame)v.mode=2;

if(v.inGame&&p.at.space===1&&p.at.x>950)p.at=[4,p.at.x,p.at.y,p.at.z];if(transfer(p))return;if(v.mode!==0||v.inGame)roam(p,dt,n,photos);
title(p,dt,n);
if(!v.inGame&&v.mode<3){if(v.mode!==1)v.destination=0;p.motion.move.vy=0;if(p.at.space!==2||p.at.y<899.98)p.at=[2,0,900,0]}
if(!transfer(p)){soundtrack(v,p);trails(p)}}


let city,royal,active=-1,buildIsland
function transfer(p){let v=p.voyage
 // Two coordinate charts meet over the open Atlantic. Keep the pilot, camera and momentum.
 if(v.inGame&&!v.seat&&p.at.space===7&&v.destination===3&&v.mode===3&&p.at.y>2){let a=p.at,x=a.x,z=a.z;let dir=x>=-1515&&x< -1300?1:x< -11015?-1:0
 if(dir){p.at=[7,x-dir*9500,a.y,z+dir*520];p.oceanFlight=true;for(let c of having('eye'))if(c.eye.own===p){c.at.x-=dir*9500;c.at.z+=dir*520}}
 }
 if(p.oceanFlight){let target=p.at.x< -7000?8:3;if(active===target){p.oceanFlight=false}else{if(active===8||active===3){for(let o of having('ny')){o.engine?.stop(.1);destroy(o)}active=-2;return false}
 if(active===-2){if(target===8&&!royal){if(!p.oceanJob){p.oceanJob=true;import('./latveria.js').then(m=>{royal=m;p.oceanJob=false})}return false}if(target===3&&!city){if(!p.oceanJob){p.oceanJob=true;import('./city.js').then(m=>{city=m;p.oceanJob=false})}return false}if(target===8)royal.build();else{city.build();p.cityRev=74}active=target}p.oceanFlight=false}}

 if(v.inGame&&p.at.space===1&&p.at.x< -1500){p.at=[7,p.at.x,p.at.y,p.at.z];let car=v.seat;if(car?.at?.space===1)car.at=[7,car.at.x,car.at.y,car.at.z]}
 let id=v.inGame&&(v.seat?.at||p.at).x< -7000?8:v.inGame?((v.seat?.at||p.deck?.boat?.at||p.at).space===4?2:(v.seat?.at||p.at).x< -1500?3:1):0
 if(active===id&&!p.crossing){if(id===3&&city&&p.cityRev!==74){city.clear();city.build();p.cityRev=74}return false}
 if(!p.crossing){
  if(city)city.clear();else if(royal)for(let t of having("ny"))destroy(t);realmOn(false);for(let o of having('harbor'))destroy(o);if(active!==2)for(let o of having('realm'))if(o.realm)destroy(o)
  active=0;if(!id)return false
  let card=spawn({style:`position:absolute;inset:0;background:linear-gradient(130deg,#07131e,#13334a);color:#ffe5ae;display:flex;align-items:center;justify-content:center;font:900 clamp(19px,4vmin,52px) Arial;letter-spacing:2px;`,text:id===8?'ENTERING   /   LATVERIA':id===3?'ENTERING   /   NEW YORK':id===2?'ENTERING   /   ARTISANS':'ENTERING   /   AMITY ISLAND'})
  p.crossing={card,id,created:false};soundtrack(v,p);return true
 }
 let trip=p.crossing;if(!trip.created){for(let o of having('ny'))return true;for(let o of having('harbor'))return true;for(let o of having('realm'))return true
 if(!trip.requested){trip.requested=true;let job=trip.id===8?import('./latveria.js').then(m=>{royal=m}):trip.id===3?import('./city.js').then(m=>{city=m}):trip.id===1?import('./islandBuild.js').then(m=>{buildIsland=m.setHarbor}):prepareValley();job.then(()=>trip.ready=true).catch(()=>trip.failed=true)}
 if(trip.failed||v.pause.pressed){destroy(trip.card);p.crossing=null;v.inGame=false;v.mode=0;v.destination=0;p.at=[2,0,900,0];return true}
 if(!trip.ready)return true
 if(trip.id===8)royal.build();else if(trip.id===3){city.build();p.cityRev=74}else if(trip.id===1)buildIsland(true);else realmOn(true);trip.created=true;return true}
 for(let o of having(trip.id===8||trip.id===3?'ny':trip.id===1?'harbor':'realm')){active=trip.id;if(active===1)buildIsland(true);destroy(trip.card);p.crossing=null;return false}return true}

import {groups as buses,output as mixOut} from 'lib/sound/core'
let testUntil=0,testCard,levels=[]
function listen(v){
 if(me.builds&&v.listenTest.pressed&&!testCard){
  testUntil=time.now+12
  levels=[buses.music,buses.sfx].map(b=>b?.gain??1)
  levels.push(mixOut.gain.value)
  testCard=spawn({text:'',style:'position:absolute;top:16%;left:50%;transform:translateX(-50%);background:#0c212bf5;border-bottom:3px solid #dfaf66;padding:12px 20px;color:#ffe4ae;font:bold 14px sans-serif;z-index:9999'})
 }
 if(!testCard)return
 let r=testUntil-time.now
 if(buses.music)buses.music.gain=r>8?0:levels[0]
 if(buses.sfx)buses.sfx.gain=r<=8&&r>4?0:levels[1]
 mixOut.gain.value=r<=4&&r>0?0:levels[2]
 testCard.text='SOUND CHECK   /   '+(r>8?'MUSIC OFF':r>4?'EFFECTS OFF':'MIX OFF')
 if(r<=0){destroy(testCard);testCard=null}
}
