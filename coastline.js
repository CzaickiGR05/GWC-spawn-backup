import {sound} from 'lib/sound'
import {saltDistance} from './geography'
let ring=0
const beds=[]
function bed(name,x,y,z,gain,range){beds.push({name,where:x===null?null:[1,x,y,z],gain,range,level:0})}
const hiss='cdn/sfx-small-waves-folding-onto-sand-surf-foam-hiss-loop.mp3',gulls='cdn/sfx-distant-gulls-calling-over-quiet-harbor-air-loop.mp3'
bed(hiss,null,0,0,.32,0)
bed('cdn/sfx-summer-breeze-pine-forest-birds-loop.mp3',null,0,0,.23,0)
bed('cdn/sfx-gentle-small-town-wind-rustling-flags-distant-street-life-loop.mp3',null,0,0,.24,0)
bed('cdn/sfx-gentle-sea-sloshing-against-pier-pillars-loop.mp3',null,0,0,.17,0)
for(let x of [-42,-21,0,21,42])bed(hiss,x,.22,-4-Math.min(14,x*x*.009),.93,36)
bed('cdn/sfx-wooden-boat-hull-creaking-ropes-straining-waves-lapping-loop.mp3',4.1,.9,-17,.88,32)
bed(gulls,-5,5,-8,.86,48)
bed('cdn/sfx-gentle-sea-sloshing-against-pier-pillars-loop.mp3',-2.8,.15,-32,.83,29)
for(let x of [140,215,290,365,425]){bed(hiss,x,-.7,265,1.4,48);bed(gulls,x,5,253,.8,42)}
function fade(d,r){let u=Math.max(0,Math.min(1,1-d/r));return u*u*(3-2*u)}
export function step(dt){let t=time.now;for(let p of having('voyage','player'))if(p.player===me){let a=p.voyage.seat?.at||p.deck?.boat?.at||p.at,x=a.x,z=a.z,live=x<950&&p.voyage.mode>=3&&p.voyage.mode!==7&&p.voyage.inGame&&a.space===1
 let d=live?saltDistance(x,z):1000,dist=Math.hypot(d,Math.max(0,a.y-2)),surf=fade(dist,38)/(1+.043*dist),town=fade(Math.hypot(x-392,z-156),76)
 let levels=[surf,d>0?(1-town)*(1-fade(d,31)):0,town,d<0?1-fade(-d,29):0]
 for(let [i,b] of beds.entries()){
 let w=b.where,target=live?b.gain*(w?fade(Math.hypot(w[1]-x,w[3]-z),b.range)*fade(Math.max(0,d),38):levels[i]):0
 b.level=live?target+(b.level-target)*Math.exp(-dt*6):0
 if(b.level<.0008){if(b.clip){b.clip.stop(.09);b.clip=null}continue}
 if(!b.clip)b.clip=sound(b.name,w,{loop:true,gain:b.level,group:'sfx'});else b.clip.gain=b.level
 }
 p.ambientLevel=beds.reduce((sum,b)=>sum+b.level,0);p.surfVolume=beds[0].level;p.shoreMeters=d
 if(!live)return
 if(t>ring){ring=t+7;for(let [X,Z,g] of [[330,291,2],[-9,-19,.48]]){let level=g*fade(Math.hypot(x-X,z-Z),52);if(level>.01)sound('cdn/sfx-distant-metal-nautical-bell-buoy-clang.mp3',[1,X,.4,Z],{gain:level})}}
let i=0;for(let o of having('cape')){let n=o.cape;if(n===17){let b=i*2.4+t*.24;o.at.x=(i<4?0:i<8?312:436)+Math.cos(b)*23;o.at.z=(i<4?-13:i<8?255:151)+Math.sin(b)*23;o.at.y=12+i+Math.sin(b*3);o.rotation.y=-(b%6.283);o.rotation.z=Math.sin(b)*.4;i++}if(n>=18&&n<=20)o.rotation.y=.4*Math.sin(t*4+o.at.x);if(n===14){o.at.y=-1.32+.14*Math.sin(t*2);o.rotation.z=.15*Math.cos(t)}}for(let o of having('motorArt'))if(o.harbor&&o.motorArt===1&&o.at.z<200){o.at.y=-1.32+.093*Math.sin(t*1.7);o.rotation.z=.038*Math.sin(t*2)}
}}
