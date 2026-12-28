import {models as styles,plan} from './batSpec'
import {present,approach,leaveGlass} from './handoff'
import * as sg from './searchGlass'
import {commands} from './commandLine'
import {miniature} from "./commuter"
import {badgeRC} from './toyCar'
let toyBadge;badgeRC().then(u=>{toyBadge=u;sig='' }).catch(()=>{})
let planeBadge;miniature().then(url=>{planeBadge=url;sig=""}).catch(()=>{})
import {touchFX,focusFX,enter,wheelFX} from './kinetic'
import {cue,pickTone} from './menuTone'
import {fleet,allowed} from './fleet'
import {cast} from './catalog'
const field=spawn({text:'',textInput:{},style:'display:none'})
const names=['ALL VUs','GROUND','OFF-ROAD','FAVORITES','WATER','AIR','RECENT']
let root,buttons=[],sig='',tab=0,idx=0,all=[],hits=[],query=null,stars=[],recent=[]
const clean=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()
export function remember(p,id){recent=[id,...recent.filter(i=>i!==id)].slice(0,24);p.motorList.recent=JSON.stringify(recent)}
function read(s){try{let a=JSON.parse(s);return Array.isArray(a)?a:[]}catch{return []}}
export function show(p,wet){p.showroom=true;angle=2.44;field.text='';tab=idx=0;query=null;stars=read(p.motorList.stars);recent=read(p.motorList.recent);all=fleet.filter(o=>allowed(p,o.id)).map(o=>({...o,key:clean([o.name,cast[o.hero].name,cast[o.hero].universe,o.id===85?'land car luxury gold coupe v8':o.id===82?'air aircraft vtol supermanium jet kryptonian':o.id===42?'air airplane plane aircraft turboprop n821pk':o.id===40?'land iron cart railcar':o.id===26?'land scooter bike motorcycle vespa primavera cvt':o.id===80?'land electric motorcycle bike superbike':o.id===24?'land motorcycle bike cruiser':o.sea?'water boat':o.id===8?'land car buggy':'land car police'].join(' '))})).sort((a,b)=>Number(b.sea===wet)-Number(a.sea===wet)||a.name.localeCompare(b.name))}
export function close(p){p.showroom=false;clearModels();p.vuStudio=false;for(let [b,a] of buttons)if(a==='focus')destroy(b);if(root)destroy(root);root=null;sig='';buttons=[];field.textInput.focused=false;field.style='display:none'}
export function catalog(p,n){let v=p.voyage,focus=field.textInput.focused,action=buttons.find(([b])=>b.press.pressed)?.[1], [x,y,w,h]=canvas.safeArea,W=Math.min(610,w-24),H=Math.min(210+55*Math.min(7,Math.max(2,all.length)),h-18),L=x+(w-W)/2,T=y+(h-H)/2,rows=Math.max(1,Math.floor((H-210)/55))
pickTone(action??(pointer.wheel?'scroll':undefined),n);if(action==='close'||n.pause||!focus&&(n.back||v.open.pressed)){close(p);return null}
if(action==='focus'||!focus&&n.search)field.textInput.focused=true
if(focus&&n.ok){field.textInput.focused=false;return null}
if(!focus&&(v.pageLeft.pressed||v.pageRight.pressed)||action?.startsWith('tab')){tab=action?.startsWith('tab')?Number(action.slice(3)):(tab+(v.pageRight.pressed?1:names.length-1))%names.length;idx=0;query=null}
let q=clean(field.text);if(query!==q){query=q;let terms=q.split(' ');hits=all.filter(o=>(!tab||tab===1&&!o.sea&&o.id!==42&&o.id!==82||tab===2&&[0,8,44].includes(o.id)||tab===4&&(o.sea||o.id===53)||tab===5&&(o.id===42||o.id===82)||tab===3&&stars.includes(o.id)||tab===6&&recent.includes(o.id))&&terms.every(t=>o.key.includes(t)));if(tab===6)hits.sort((a,b)=>recent.indexOf(a.id)-recent.indexOf(b.id));idx=0;sig=''}
const tall=w<h,pad=!!v.padCheck.label,touch=pointer.touch,per=h<510?3:6
if(!focus){if(n.right||v.right.pressed)idx++;else if(n.left||v.left.pressed)idx--;else if(n.down||v.down.pressed){if((Math.floor(idx/3)+1)*3<hits.length)idx+=3;else if(hits.length<=3)idx++}else if(n.up||v.up.pressed){if(idx>=3)idx-=3;else if(hits.length<=3)idx--};if(pointer.wheel)idx+=Math.sign(pointer.wheel)*3}
if(action==='next'||action==='prev')idx+=action==='next'?per:-per
if(action?.startsWith('pick'))idx=+action.slice(4)
idx=Math.max(0,Math.min(idx,hits.length-1));if(action?.startsWith('save')||!focus&&n.info&&hits.length){let id=action?.startsWith('save')?+action.slice(4):hits[idx].id;stars=stars.includes(id)?stars.filter(i=>i!==id):[id,...stars];p.motorList.stars=JSON.stringify(stars);query=null;sig=''}
if(hits[idx]?.id===83&&!focus&&(action?.startsWith('paint')||v.horn.pressed)){p.motorList.activeStyleId=action?.startsWith('paint')?Number(action.slice(5)):(plan(p)+1)%5;cue()}
if(action?.startsWith('go')||!action&&!focus&&n.ok&&hits.length){let id=action?+action.slice(2):hits[idx].id;close(p);return id}
let turn=(v.rt.held?1:0)-(v.lt.held?1:0);for(let g of navigator.getGamepads?.()||[])if(Math.abs(g?.axes?.[2]||0)>.15)turn=g.axes[2];angle+=turn*.043+(pointer.down&&drag?Math.max(-.18,Math.min(.18,pointer.dx*.014)):0);drag=pointer.down;if(heroModel){if(heroModel.batStage!==undefined)heroModel.rotation=batTurn(angle);else heroModel.rotation.y=angle}
const first=!root;let key=['fleetSpecs',plan(p),touch,pad,tab,idx,q,w,h,x,y,focus].join(':');if(key===sig)return null;sig=key;for(let [b,a] of buttons)if(a==='focus')destroy(b);if(root)destroy(root);buttons=[]
clearModels();p.vuStudio=false;models.push(spawn({studioWall:true,passable:true,at:[5,0,100,-240],size:[800,500,.1]}))
const mw=Math.min(tall?w*.95:w*.76,tall?490:1100),mh=Math.min(tall?h*.86:h*.79,tall?760:710),left=x+(w-mw)/2,top=y+(h-mh)/2,F=Math.max(10,Math.min(16,mw/49,mh/40)),nodes=[],rect=(a,b,c,d)=>`position:absolute;left:${a*mw}px;top:${b*mh}px;width:${c*mw}px;height:${d*mh}px;`,glass='border:1px solid #8abbda72;background:#0c1d31;border-radius:5px;',shine='border:1px solid #9cfaff;box-shadow:inset 0 0 15px #76cdff68,0 0 9px #bc8fff99;',center='display:flex;align-items:center;justify-content:center;text-align:center;'
function add(css,text='',act){let b=spawn({style:css+(act&&!act.startsWith('pick')&&!act.startsWith('paint')?';background:transparent;border:0;box-shadow:none;font-weight:500;cursor:pointer;&:hover{color:#aef5ff}'+(act==='tab'+tab?'border-bottom:1px solid #afffff;':''):''),text,...(act?{press:{}}:{})});nodes.push(b);if(act)buttons.push([b,act]);return b}
function batTurn(a){const s=Math.sin(.22),c=Math.cos(.22);return [Math.asin(s*Math.cos(a)),Math.atan2(Math.sin(a),c*Math.cos(a)),Math.atan2(s*Math.sin(a),c)]}
function model(o,x,y,span,main){let bat=o.id===83;if(bat)o={...o,...styles[plan(p)]};let a=24*Math.tan(.155)/mh,d=12,width=span*a*Math.min(1,1.5*mh/mw),sc=bat?width/(Math.hypot(o.w,o.l)*(main?1.86:2.18)):width/Math.max(o.w*2.9,o.l*(o.id===81?3.2:o.id===53?2.58:o.id===52?2.53:o.id===51?2.49:o.id===40?3.6:2.65)),at=[5,(x-left-mw/2)*a*1.5*mh/mw,100-(y-top-mh/2)*a-width*.135,50-d],b=spawn({...(bat?{batStage:plan(p),batAspect:tall?Math.min(2.6,1.5*mh/mw):1}:{vuDisplay:o.id}),passable:true,at,size:[sc,sc,sc],rotation:bat?batTurn(main?angle:2.38):[o.id===82?.26:0,main?angle:2.38,0]});models.push(b);if(o.id===85)models.push(spawn({luxPane:true,at:[b,0,0,0],size:[sc,sc,sc],passable:true}));if(o.id===82)models.push(spawn({rubyJet:1,at:[b,0,1.33*sc,1.35*sc],size:[sc,sc,sc],passable:true}));if(o.id===81)models.push(spawn({dome:true,at:[b,0,0,0],size:[sc,sc,sc],passable:true}));if(main){heroModel=b;models.push(spawn({plinth:true,passable:true,at:[5,at[1],at[2]-width*.02,at[3]],rotation:[.22,0,0],size:[width*1.13*(bat&&tall?Math.min(2.6,1.5*mh/mw):1),width*.42,width*1.13]}))}}
add(rect(.035,.02,.89,.062)+'font-weight:900;font-size:1.32em;','SUMMON VEHICLE  //  VU DEPLOYMENT');add(rect(.905,.012,.08,.06)+center+glass,'×','close')
models.push(spawn({vuWindow:true,at:[0,left+mw/2,top+mh/2,0],size:[mw,mh,1],passable:true}));add(rect(0,0,1,.146)+'background:#081627c9;z-index:-1;');let labels=tall?names.slice(Math.floor(tab/4)*4,Math.floor(tab/4)*4+4):names;labels.forEach((txt,i)=>add(rect(.062+i*.876/labels.length,.084,.87/labels.length,.057)+center+(tab===names.indexOf(txt)?shine:glass),txt,'tab'+names.indexOf(txt)))
if(!touch)for(let side of [-1,1])add(rect(side<0?.005:.938,.084,.057,.057)+center+'color:#93eaff;font-size:.85em;',pad?(side<0?'L1':'R1'):(side<0?'PgUp':'PgDn'),'tab'+((tab+side+names.length)%names.length));let start=Math.floor(idx/per)*per,gw=tall?.94:.48,gy=tall?.52:.235,gh=tall?.306:.54,rh=gh/(per/3),cw=gw/3
for(let j=start;j<Math.min(hits.length,start+per);j++){let o=hits[j],a=.03+cw*(j%3),b=gy+rh*Math.floor((j-start)/3);add(rect(a,b,cw-.008,rh-.012)+glass+(j===idx?shine:'' )+'background:transparent;cursor:pointer;','','pick'+j);add(rect(a,b+rh*.65,cw-.008,rh*.32)+center+'font-size:.91em;text-shadow:0 1px 4px black;pointer-events:none;',o.name);model(o,left+(a+cw*.49)*mw,top+(b+rh*.31)*mh,Math.min(cw*mw*.82,rh*mh*.92),false)}
let o=hits[idx],px=tall?.5:.748,py=tall?.212:.37
if(o){
 model(o,left+mw*px,top+mh*py,Math.min(mw*(tall?.55:.365),mh*(tall?(o.id===83?.21:.18):.46)),true)
 let actor=cast[o.hero],lx=tall?.035:.53,span=tall?(o.id===83?.836:.93):.438,base=tall?.305:.592,line=tall?.035:.063
 const label=(x,y,w,style,txt)=>add(rect(lx+x*span,base+y*line,w*span,line)+center+'white-space:nowrap;'+style,txt)
 label(0,0,.91,'font-size:1.05em;font-weight:800;',o.name+'  ·  '+(o.sea?'Water':[42,82].includes(o.id)?'Air':o.id===40?'Rail':[0,8,44].includes(o.id)?'Off-road':'Ground'))
 add(rect(tall?.77:lx+.9*span,base,.10*span,line)+center,stars.includes(o.id)?'★':'☆','save'+o.id)
 label(0,1,1,'color:#9beaff;font-size:.93em;',actor.name+'   /   '+(o.id===82?'DC > Kryptonian':o.id===81?'Marvel > X-Men':actor.universe))
 // Terminal speed estimates from steady drive force vs rolling and quadratic drag on level ground.
 let speed=({0:60,1:34,8:60,16:81,24:46,26:48,30:51,40:40,44:31,80:82})[o.id],dual=o.id===50,air=o.id===42
 let metrics=[[dual?'CIVIL / HERO':air?'SPAN':'EST. SPEED',dual?'58 / 80 mph':air?'22.72 m':speed+' mph'],['LENGTH',dual?'4.62–5.26 m':(o.l*2).toFixed(2)+' m'],[air?'CLASS':'WIDTH',air?'Turboprop':dual?'2.26–2.52 m':(o.w*2).toFixed(2)+' m']]
 if(o.id===85){label(0,2,1,'font-size:.83em;color:#efce8c','Land  /  Luxury V8');label(0,3,1,'font-size:.78em','Top Speed  76 mph   /   Handling  5');label(0,4,1,'font-size:.78em','Off-Road  3   /   Durability  8')}else if(o.id===84){label(0,2,1,'font-size:.83em;color:#acdff9','Land  /  Cargo trike');label(0,3,1,'font-size:.78em','Top Speed  33 mph   /   Handling  7');label(0,4,1,'font-size:.78em','Off-Road  5   /   Durability  4')}else if(o.id===83){let j=plan(p),q=styles[j],st=tall?.37:.704
 let x=0;for(let i=0;i<5;i++){let w=[.145,.12,.145,.26,.33][i],active=j===i;add(rect(lx+x*span,st,w*span-.003,tall?.043:.073)+center+glass+`font:800 ${Math.min(tall?10:12,mw*(tall?.024:.0126))}px Arial;white-space:nowrap;cursor:pointer;`+(active?'border:1px solid #85faff;color:#afffff;background:#114462;box-shadow:inset 0 -3px #f34443;':'color:#c2d4e7;'),' '+styles[i].name,'paint'+i);x+=w}
 label(0,tall?3.58:3.42,1,'color:#e1e8fc;font-size:.88em;',`${q.mph} mph   /   ${q.weight}   /   ${q.handling} `+(touch?'':pad?' · L3 STYLE':' · H STYLE'))
 }else if(o.id===82){label(0,2,1,'font-size:.8em;color:#91eaff','VTOL Aircraft / Action Craft');label(0,3,1,'font-size:.76em','Speed  Mach 1.1    /    Agility  9');label(0,4,1,'font-size:.76em','Durability  10    /    Twin fists')}else if(o.id===81){label(0,2,1,'font-size:.8em;color:#cab5ff','Road  /  Magnetic Drive');label(0,3,1,'font-size:.74em','Handling   ·   Balanced     /     60 mph');label(0,4,1,'font-size:.74em','Weight   ·   Heavy     /     3 gears')}else if(o.id===53){label(0,2,1,'font-size:.76em;color:#a3ecff','Amphibious Q-Branch Sports Car');label(0,2.8,1,'font-size:.74em','GTA IV Road + 3D Submarine');label(0,3.55,1,'font-size:.66em','Submarine Mode · Nose Torpedoes');label(0,4.25,1,'font-size:.66em','Surface-to-Air Missile · Cement/Ink Sprayer')}else if(o.id===52){label(0,2,1,'font-size:.78em;color:#a3ecff','1969 Alpine Muscle Convertible   /   GTA IV Road');label(0,2.86,1,'font-size:.73em','Concealed Headlight Doors · Retractable Soft-Top');label(0,3.61,1,'font-size:.73em','Rear Alpine Ski Rack')}else if(o.id===51){label(0,2,1,'font-size:.84em;color:#a3ecff','Q-Branch Grand Tourer   /   GTA IV Road');label(0,2.86,1,'font-size:.73em','Machine Guns · Bulletproof Shield · Smoke/Oil');label(0,3.61,1,'font-size:.73em','Tire Slashers · Revolving Plates · Ejector Seat')}else metrics.forEach(([key,value],i)=>{label(i/3,2.08,1/3,'border-top:1px solid #87c5ec50;color:#9db6cb;font:700 .74em Arial;letter-spacing:.06em;',key);label(i/3,2.96,1/3,'font-size:.94em;font-variant-numeric:tabular-nums;',value)})
}else add(rect(.1,.35,.8,.1)+center,'NO MATCHING VEHICLES')
for(let j=0;j<2;j++)add(rect(tall?.03+j*.71:.03+j*.38,tall?.46:.803,.095,.053)+center+glass,j?'›':'‹',j?'next':'prev')
nodes.push(commands(v,[['close','Cancel','Esc','○'],[null,touch?'Drag to rotate':'Rotate','Drag','L2 / R2'],!tall&&['focus','Search','T','△'],o&&['go'+o.id,tall?'Deploy':'Deploy near player','Enter','✕',true]],(id,b)=>buttons.push([b,id]),'left:0;right:0;bottom:0;height:9%;',mw))
let sy=tall?.458:.155,sw=tall?.57:.37,sx=tall?.17:.03,fs=Math.max(10,Math.min(F,mh*.029))
nodes.push(spawn({style:rect(sx,sy,sw,.058)+sg.well,children:[spawn({style:rect(0,0,0,0)+'width:13%;height:100%;'+center,children:[sg.lens(fs*.88)]})]}))
field.style=rect(0,0,0,0)+`left:${left+(sx+sw*.14)*mw}px;top:${top+sy*mh}px;width:${mw*sw*.84}px;height:${mh*.058}px;${sg.typeface}z-index:88;font:500 ${fs}px Arial;`
if(!focus&&!q)add(rect(sx+sw*.14,sy,sw*.84,.058)+center+`justify-content:flex-start;z-index:92;color:#7c9ab1;font:500 ${fs}px Arial;`,'Find a vehicle','focus')
root=spawn({style:`position:absolute;inset:0;color:#eefaff;font:700 ${F}px Arial;z-index:20;`,children:[spawn({style:`position:absolute;left:${left}px;top:${top}px;width:${mw}px;height:${mh}px;background:none;border:1px solid #aadffc;border-radius:2px;box-shadow:0 12px 42px #010714ac,inset 0 0 35px #04152977;`,children:nodes})]});present('fleet',root);;return null}
let models=[],heroModel,angle=2.44,drag=false
function clearModels(){for(let b of models)destroy(b);models=[];heroModel=null}
