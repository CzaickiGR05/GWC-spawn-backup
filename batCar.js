import {models,axle} from './batSpec'
import {sound} from 'lib/sound'
export const schema={style:'u8',lamp:'bool',open:'bool',special:'time',beacon:'bool',turbine:'f32',lift:'f32',helm:'f32'}
const {abs,sin,min,max,cos}=Math
const label=['LIGHTS','SPECIAL','CANOPY','HORN'],keys=['lamps','siren','beacons','horn'],pad=['↑','→','←','L3'],kb=['L','J','K','H']
const slab='background:linear-gradient(145deg,#1e3246ed,#080c18f5 56%,#14283bef);border:1px solid #87badb99;box-shadow:inset 0 1px #c4e3fe6e,0 4px 15px #01071177;border-radius:7px;color:#e3faff;'
const hide='display:none',button=label.map(text=>spawn({text,press:{},style:hide})),title=spawn({text:'',style:'letter-spacing:1px;color:#78e8fc;font:800 11px Arial;'}),speed=spawn({text:'',style:'font:900 21px Arial;font-variant-numeric:tabular-nums;'}),temp=spawn({text:'',style:'font:700 10px monospace;color:#ffc183;'}),fill=spawn({style:''}),rail=spawn({style:'width:100%;height:5px;background:#39536580;',children:[fill]}),display=spawn({style:hide,children:[title,speed,rail,temp]})
function type(i){return [11,12,16,17,24].includes(i)?2:[19,21,22].includes(i)?1:i===2?3:i===18?4:0}
export function pilotSeat(p,t){let s=t.batCar.style,q=models[s],h=p.voyage.hero,rig=type(h),u=p.climb??1,b=u*u*(3-2*u),lift=sin(b*Math.PI),x=rig===2?-.165:-.37
 p.rotation.y=-.7*(1-b);return [t,x-(1-b)*(q.w+.35),.92*(1-b)+b*(rig===1?.76:rig===2?.205:rig===3?.425:rig===4?.236:h===32?q.hip:.342)+.27*lift,.36+(rig===2?.155:rig===3?-.052:0)]}
function rig(t){let s=t.batCar.style,parts=[];function part(k,x=0,y=0,z=0,lamp){let b=spawn({batParts:s*16+k,at:[t,x,y,z],rotation:[0,0,0],size:[1,1,1],passable:true,...lamp});parts.push(b);return b}
 let q=models[s],rims=[0,1,2,3].map(i=>part(i+4,...axle(s,i)));t.rims=rims;t.spin??=0;t.sink??=0
 let beam=[-1,1].map(d=>part(15,d*q.w*.66,.68,-q.l+.07,{color:[.98,.084,87],'light/lamp':{range:55,angle:.62,intensity:0,castShadow:false}}));for(let b of beam)b.rotation.x=-.084
 return t.batRig={parts,rims,beam,canopy:part(1),fins:s===4?part(2):null,lenses:part(3),yoke:part(8),boost:part(9),flare:part(10,0,.65,q.l-.08,{color:[.84,.16,58],'light/lamp':{range:8,intensity:0,castShadow:false}}),flash:s===2?part(15,0,1.55,.21,{color:[.62,.24,28],'light/lamp':{range:10,intensity:0,castShadow:false}}):null}}
function visible(o,v){let k=v?1:.001;o.size=[k,k,k]}
function feedback(p,t,dt){let b=t.batCar,s=b.style,q=models[s],v=p.voyage,now=time.now,retro=s===2,touch=pointer.touch,padMode=!!v.padCheck.label,a=canvas.safeArea,W=min(459,a[2]-16),mp=abs(t.roadV||0)*2.237
 let rpm=max(.1,min(1,((t.rpm||.8)-.6)/1.33)),spool=b.special>now
 b.turbine+=(55+rpm*356+(spool?428:0)-b.turbine)*min(1,dt*(spool?4.6:.89))
 title.text='◢   '+q.name.toUpperCase()+(spool?retro?' / SIREN':' / JET':'')
 speed.text=String(Math.round(mp)).padStart(3,'0')+' MPH   ·   '+(t.roadV<-.05?'R':'D'+((t.gear||0)+1));fill.style=`height:100%;width:${rpm*100}%;background:repeating-linear-gradient(90deg,${rpm>.86?'#ff635b':'#5ae7fe'} 0px 5px,transparent 5px 7px);`
 temp.text=`${Math.round(rpm*8100)} RPM   ${retro?'ENGINE':'TURBINE'} ${Math.round(b.turbine)}°C`
 display.style=`position:absolute;right:${canvas.width-a[0]-a[2]+12}px;${touch?'top:'+(a[1]+109)+'px':'bottom:'+(canvas.height-a[1]-a[3]+14)+'px'};z-index:13;display:flex;flex-direction:column;gap:5px;white-space:nowrap;padding:10px 13px;border-left:3px solid #ff5b53;pointer-events:none;${slab}transform-origin:${touch?'top':'bottom'} right;transform:scale(${touch?.74:a[2]<1030?.86:1});`
 for(let i=0;i<4;i++){let key=v[keys[i]],o=button[i],name=i===2?(retro?'BEACON':s===3?'DOOR':s===4?'HATCH':'CANOPY'):i===1?(retro?'SIREN':'TURBINE'):label[i],on=[b.lamp,spool,retro?b.beacon:b.open,false][i]
 o.text=(touch?'':(padMode?pad:kb)[i]+'  ')+name;o.style=`position:absolute;top:${a[1]+(touch?61:14)}px;left:${a[0]+(a[2]-W)/2+i*W/4}px;z-index:33;width:${W/4-3}px;height:${touch?43:31}px;display:flex;align-items:center;justify-content:center;font:bold ${W<360?10:11}px Arial;cursor:pointer;${slab}`+(on?'border-color:#6bfaff;color:#80ffff;':'')
 if(!key.pressed&&!o.press.pressed)continue
 if(i===0)b.lamp=!b.lamp
 if(i===1){if(!spool){b.special=now+(retro?3.24:1.53);sound(retro?'cdn/sfx-retro-1960s-emergency-vehicle-police-siren-whoop.mp3':'cdn/sfx-jet-engine-spooling-up-into-short-deep-afterburner-roar.mp3',t,{gain:.71,rate:s===4?.8:s===3?.93:1})}}
 if(i===2){if(retro)b.beacon=!b.beacon;else b.open=!b.open}
 if(i===0||i===2)sound(i===2&&!retro?'cdn/sfx-hydraulic-sports-car-canopy-sliding-open-metal-latch-lock.mp3':'cdn/sfx-vintage-dashboard-toggle-switch-click.mp3',t,{gain:.55})
 if(i===3)sound(retro?'cdn/sfx-1960s-vintage-chime-car-horn-two-notes.mp3':'cdn/sfx-deep-massive-dual-tone-car-horn-short-blast.mp3',t,{gain:.74})
 }}
let shown=false
export function step(dt){let show=false
 for(let t of having('batCar','motorArt','at')){let b=t.batCar,s=b.style,q=models[s];if(!q)continue;let p;for(let u of having('voyage'))if(u.voyage.seat===t)p=u
 let a=t.batRig||rig(t),kind=type(p?.voyage.hero),big=kind===2,tiny=kind===1,boarding=sin(Math.PI*(p?.climb??1)),drive=p?.player===me&&p.voyage.mode===3&&!t.ruined
 if(drive){feedback(p,t,dt);show=true;b.helm=t.turnInput||0}
 let rise=s===2?0:max(b.open?1:0,boarding,big?.71:0);if(!p||p.player===me)b.lift+=max(-dt*2,min(dt*2,rise-b.lift))
 let u=b.lift,f=a.canopy,hot=max(0,min(1,(b.special-time.now)*3)),lit=b.lamp&&!t.ruined
 if(s<=1){f.at.z=-1.09*u;f.at.y=u*.148+(big?.42:0)}else if(s===3){f.rotation.y=-1.05*u;f.at.x=-.94+.94*cos(f.rotation.y)+.523*sin(f.rotation.y);f.at.z=-.523-.94*sin(f.rotation.y)+.523*cos(f.rotation.y)}else if(s===4){f.at.y=.46*u;f.at.z=.54*u;a.fins.rotation.x=.115*max(-1,min(1,t.loadAx||0));a.fins.rotation.z=.12*b.helm}
 if(a.flash){let red=(b.beacon||hot)&&sin(time.now*14)>0;a.flash.light.lamp.intensity=red?67:0;visible(f,red);f.rotation.y=0}
 for(let h of a.beam)h.light.lamp.intensity=lit?69:0;visible(a.lenses,lit);let jet=s!==2&&!t.ruined&&hot
 a.flare.light.lamp.intensity=jet?13*hot:0;a.flare.size=jet?[1,1,hot*(.96+.19*sin(time.now*45))]:[.001,.001,.001]
 if(jet&&detail>.42&&!(t.nextJet>time.now)){t.nextJet=time.now+.05;spawn({at:[t,0,.65,q.l+.3],passable:true,ends:time.now+.1,batParts:15,'fx/emit':{fire:2,smoke:.27,push:[sin(t.rotation.y)*7,.8,cos(t.rotation.y)*7],lasts:.23,out:.36}})}
 let x=big?-.165:-.37;a.boost.at=[t,x,.38,.36];visible(a.boost,tiny);a.yoke.at=[t,x,tiny?.986:big?1.03:kind===3?.69:kind===4?.65:q.hip+.41,tiny?.046:kind===3?-.113:-.151];a.yoke.rotation=[-.34,0,-.61*b.helm];let sc=tiny?.71:big?1.29:kind===3?.86:1;a.yoke.size=[sc,sc,sc]
 for(let i=0;i<4;i++){let w=a.rims[i], [x,y,z]=axle(s,i),flat=t.flats&(1<<i),sag=max(-.18,min(.18,(t.contacts?.[i]??t.at.y)-t.at.y+z*sin(t.rotation.x)-x*sin(t.rotation.z)))
 w.at=[t,x,y*(flat?.72:1)+sag,z];w.rotation=[(t.spin||0)*.416/y,i<2?-b.helm*.44:0,0];w.size=flat?[1,.72,.72]:[1,1,1]}}
 for(let t of gone('batCar'))for(let o of t.batRig?.parts||[])if(o.at)destroy(o)
 if(!show&&shown)for(let b of [display,...button])b.style=hide;shown=show}
