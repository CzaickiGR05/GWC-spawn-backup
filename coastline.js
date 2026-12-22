import {sound} from 'lib/sound'
import {saltDistance} from './geography'
// Retire all previous raw ambience handles on a live upgrade, including positional ones.
const superseded=new Set(['cdn/sfx-small-waves-folding-onto-sand-surf-foam-hiss-loop.mp3', 'cdn/sfx-distant-gulls-calling-over-quiet-harbor-air-loop.mp3', 'cdn/sfx-summer-breeze-pine-forest-birds-loop.mp3', 'cdn/sfx-gentle-small-town-wind-rustling-flags-distant-street-life-loop.mp3', 'cdn/sfx-gentle-sea-sloshing-against-pier-pillars-loop.mp3', 'cdn/sfx-wooden-boat-hull-creaking-ropes-straining-waves-lapping-loop.mp3'])
let purgeBeds=true
let ring=0
const coastalBeds=[]
function bed(name,x,y,z,gain,range){coastalBeds.push({name,where:x===null?null:[1,x,y,z],gain,range,level:0})}
const hiss='cdn/value.2398f17eb937c3c30e9aeccc7840f48533d90a06ae4e29c814b5161ca22dc00c.mp3',gulls='cdn/value.877e647fcf9e2fa62cf84e5865e9705e6add268cf2f24aa73e0335913c3bebd1.mp3'
bed(hiss,null,0,0,.32,0)
bed('cdn/value.59c23d6a0741bbb946d316178813221969ee9baff04d8d19bfecfed993aaa0a4.mp3',null,0,0,.23,0)
bed('cdn/value.3133e961ed823b3e88c6fc9c3c9ef03bb1561a3a094b2ecd8b3528fa09e9e86d.mp3',null,0,0,.24,0)
bed('cdn/value.fabf58731cdecc2a5c36ec39711c5d2ce1d346085d0afb392a0734abc19a806e.mp3',null,0,0,.17,0)
for(let x of [-42,-21,0,21,42])bed(hiss,x,.22,-4-Math.min(14,x*x*.009),.93,36)
bed('cdn/value.d7a91378c3ab04f494d43e599973b8d42ac21c145228402ed528dfbb6c81bcaa.mp3',4.1,.9,-17,.88,32)
bed(gulls,-5,5,-8,.86,48)
bed('cdn/value.fabf58731cdecc2a5c36ec39711c5d2ce1d346085d0afb392a0734abc19a806e.mp3',-2.8,.15,-32,.83,29)
for(let x of [140,215,290,365,425]){bed(hiss,x,-.7,265,1.4,48);bed(gulls,x,5,253,.8,42)}
function fade(d,r){let u=Math.max(0,Math.min(1,1-d/r));return u*u*(3-2*u)}
export function step(dt){if(purgeBeds){for(const o of having('sound/loop'))if(superseded.has(o.sound.loop.name)){o.sound.loop.gain=0;destroy(o)}purgeBeds=false}
let t=time.now;for(let p of having('voyage','player'))if(p.player===me){let a=p.voyage.seat?.at||p.deck?.boat?.at||p.at,x=a.x,z=a.z,live=x> -7000&&x<950&&p.voyage.mode===3&&!p.fittingRoom&&p.voyage.inGame&&(a.space===1||a.space===7)
 let ny=x< -1500,d=live?(ny?cityShore(x,z):saltDistance(x,z)):1000,dist=Math.hypot(d,Math.max(0,a.y-2)),surf=fade(dist,38)/(1+.043*dist),town=fade(Math.hypot(x-392,z-156),76)
 // Inland sounds come in gusts with real silence between them.
 let breeze=fade(Math.abs((t+6)%24-12),7),street=fade(Math.abs((t+1)%31-15.5),10)
 let levels=ny?[surf*.64,0,0,0]:[surf,d>0?(1-town)*(1-fade(d,31))*breeze:0,town*street,d<0?1-fade(-d,29):0]
 for(let [i,b] of coastalBeds.entries()){
 let w=b.where,target=live?(1-(p.tubeLevel||0))*b.gain*(w?fade(Math.hypot(w[1]-x,w[3]-z),b.range)*fade(Math.max(0,d),38):levels[i]):0
 b.level=live?target+(b.level-target)*Math.exp(-dt*6):0
 if(b.level<.0008){if(b.clip){b.clip.stop(.09);b.clip=null}continue}
 if(!b.clip)b.clip=sound(b.name,w,{loop:true,gain:b.level,group:'sfx'});else b.clip.gain=b.level
 }
 p.ambientLevel=coastalBeds.reduce((sum,b)=>sum+b.level,0);p.surfVolume=coastalBeds[0].level;p.shoreMeters=d
 districts(p,live&&ny,x,a.y,z,dt)
 if(!live||ny)return
 if(t>ring){ring=t+7;for(let [X,Z,g] of [[330,291,2],[-9,-19,.48]]){let level=g*fade(Math.hypot(x-X,z-Z),52);if(level>.01)sound('cdn/sfx-distant-metal-nautical-bell-buoy-clang.mp3',[1,X,.4,Z],{gain:level})}}
let i=0;for(let o of having('cape')){let n=o.cape;if(n===17){let b=i*2.4+t*.24;o.at.x=(i<4?0:i<8?312:436)+Math.cos(b)*23;o.at.z=(i<4?-13:i<8?255:151)+Math.sin(b)*23;o.at.y=12+i+Math.sin(b*3);o.rotation.y=-(b%6.283);o.rotation.z=Math.sin(b)*.4;i++}if(n>=18&&n<=20)o.rotation.y=.4*Math.sin(t*4+o.at.x);if(n===14){o.at.y=-1.32+.14*Math.sin(t*2);o.rotation.z=.15*Math.cos(t)}}for(let o of having('motorArt'))if(o.harbor&&o.motorArt===1&&o.at.z<200){o.at.y=-1.32+.093*Math.sin(t*1.7);o.rotation.z=.038*Math.sin(t*2)}
}}

import {column} from './land/ground'
// Test exposed water around the listener, including the sides of bridge decks.
function cityShore(x,z){
 if(column(x,z,x< -1500?7:1)<-1.35)return 0
 for(let r=2;r<=38;r+=3)for(let j=0;j<16;j++){
 let a=j*Math.PI/8;if(column(x+r*Math.cos(a),z+r*Math.sin(a),1)<-1.35)return r
 }return 1000
}

// District sound beds. Equal-power falloff into adjacent blocks, receding beneath rooftop wind.
const streets=[
 ['Manhattan','cdn/sfx-new-york-avenue-passing-taxis-soft-tires-occasional-distant-horn-and-street-chatter-outdoors-loop.mp3',.28],
 ['Queens','cdn/sfx-residential-queens-sidewalk-people-murmur-distant-traffic-and-bicycles-loop.mp3',.22],
 ['Central Park','cdn/sfx-leafy-city-park-sparrows-chirping-and-leaves-rustling-in-breeze-loop.mp3',.29],
 ['Upstate','cdn/sfx-peaceful-woodland-birds-rustling-oak-trees-light-breeze-loop.mp3',.28],
 ['East River','cdn/sfx-distant-harbor-gulls-bridge-tires-and-breeze-no-music-loop.mp3',.22],
 ['Sunnyside','cdn/sfx-elevated-subway-train-wheels-clattering-across-steel-trestle-then-receding-loop.mp3',.19],
 ['Coney Island','cdn/sfx-outdoor-boardwalk-carnival-crowd-ride-rattle-arcade-bells-distant-cheers-no-music-loop.mp3',.24],
 ['Docks','cdn/sfx-distant-dockyard-metal-clanks-and-truck-air-brakes-open-air-loop.mp3',.18],
 ['Harlem','cdn/sfx-outdoor-basketball-court-bouncing-balls-sneaker-scuffs-distant-players-loop.mp3',.21],
 ['Theater District','cdn/sfx-busy-sidewalk-crowd-indistinct-conversations-laughter-footsteps-outdoors-loop.mp3',.2],
 ['Rooftops','cdn/sfx-soft-airy-wind-gusts-high-above-distant-city-streets-no-whistling-loop.mp3',.18]
].map(([label,name,gain])=>({label,name,gain,level:0}))
function districts(p,live,x,y,z,dt){
 let u=x+3000,spot=(X,Z,r)=>fade(Math.hypot(u-X,z-Z),r),roof=1-fade(Math.max(0,y-6),63),park=fade(Math.hypot(Math.max(0,Math.abs(u+40)-54),Math.max(0,Math.abs(z+213)-51)),59),woods=Math.max(fade(Math.max(0,z+495),103),spot(640,0,72)),river=fade(Math.max(0,Math.abs(u-200)-53),72),pier=spot(400,407,113),rail=spot(320,-53,87),dock=Math.max(spot(320,0,66),spot(400,160,85)),court=spot(-80,-377,73),crowd=spot(-80,20,69),land=fade(Math.max(0,Math.abs(u-240)-442,Math.abs(z+90)-530),45),road=(1-park)*(1-woods)*(1-river)*land
 let weights=[u<200?road*(1-.54*crowd):0,u>=200?road*(1-.7*Math.max(pier,dock)):0,park,woods*land,river*land,rail*(.25+.75*fade(Math.abs(time.now%36-18),10)),pier,dock,court,crowd,roof]
 let playing=[]
 for(let [i,b] of streets.entries()){
 let target=live?(1-(p.tubeLevel||0))*b.gain*weights[i]*(i===10?1:1-.96*roof):0
 b.level=live?target+(b.level-target)*Math.exp(-dt*2.7):0
 if(b.level<.003){if(b.clip){b.clip.stop(.14);b.clip=null}continue}
 if(!b.clip||b.clip.playing===false)b.clip=sound(b.name,null,{gain:b.level,loop:true,group:'sfx'});else b.clip.gain=b.level
 playing.push(b.label)
 }
 p.streetSounds=playing.join(', ')
}
