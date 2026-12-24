import {submit} from './principal'
import {sound} from 'lib/sound'
import {smokedPanel} from './colliderUI'
export function furnish(add,block,lamp){add(-195,.5,100,{bungalow:true});block(-195,.25,100,11,.5,10);block(-195,3.65,100,11,.27,10)
for(let s of [-1,1]){block(-195+s*5.4,2,100,.27,3.2,10);block(-195,2,100+s*4.91,11,3.2,.26);block(-195+s*3.15,2,100.61,4.47,3,.17);block(-195+s*.86,2,96.19,.17,3,2.2);block(-195+s*3,.98,101,3.7,.96,.59)}
for(let [x,z,w,d,h] of [[-.97,-1.87,.12,1.68,2.7],[-4.4,2.74,1,2.91,1],[-2.52,2.7,.93,1.62,.48],[1.68,-4.25,1.14,1.14,2.29],[3.76,-4.32,3,.94,1.05],[3.52,-1.48,2.51,1.13,.91],[-2.93,-3.21,2.29,2.36,.93],[-2.93,-4.13,2.72,.65,2.99],[-4.82,-3.87,.79,.97,1.43],[-4.64,-2.67,.55,.29,1.38],[-1.03,-3.78,1.23,.91,1.16]])block(x-195,.5+h/2,z+100,w,h,d)
for(let [x,y,z,p] of [[-4.78,1.61,1.66,3.1],[3.52,1.92,-1.48,4.2],[-4.61,1.34,-3.52,2.2],[-.94,1.78,-3.44,1.34]])lamp(x-195,.5+y,z+100,p,63)
add(-193.8,2,97.5,{rotation:[0,-1.57,0],text:'',style:'display:none'})
}
const say=[["Everything's still right where I left it. Come on in—you don't ever have to leave.",'cdn/value.6b16dd2bdbf161b4b0c12b7f4a7f589137395598bbd3895f12311ed3c6d6b2d9.mp3'],["Still stuck on the ending... wait. No. We already fixed the ending, didn't we?",'cdn/value.9ae24dad137c21ce5b5cb843277fdb1de302c7323f8077b6c7d483c204b32a13.mp3'],['Used to write songs in here before I had someone worth writing about.','cdn/value.a9c2533b07bd825279bcea255c7603b633e88d5dd35157154c1777d649ee5554.mp3']]
let quiet=0,loops=[],stamp=0,note=0,lock=0
export function hush(){for(let s of loops)s.stop(.3);loops=[];quiet=0}
export function home(p,hint){let a=p.at,v=p.voyage,x=a.x+195,z=a.z-100,t=time.now,inside=Math.abs(x)<5.4&&Math.abs(z)<4.86&&a.y<7.6;quiet+=((inside?1:0)-quiet)*.055
if(inside&&!loops.length)loops=['cdn/sfx-quiet-bungalow-room-tone-loop.mp3','cdn/sfx-faint-old-refrigerator-motor-hum-loop.mp3','cdn/sfx-gentle-dusty-vinyl-crackle-loop.mp3'].map(n=>sound(n,null,{gain:0,loop:true}));if(loops.length){loops[0].gain=quiet*.13;loops[1].gain=quiet*.115/(1+Math.hypot(x-2,z+4)*.6);loops[2].gain=quiet*(z<0&&x<0?.065:.01)}
if(inside&&p.motion.move.stands&&Math.hypot(p.motion.move.x,p.motion.move.z)>.55&&stamp<t){stamp=t+1.17;sound('cdn/sfx-soft-step-on-creaking-hardwood-floor.mp3',null,{gain:.17,rate:.95+.1*Math.random()})}
let key=inside?(Math.abs(x)<1.23&&z>3?3:x<-.61&&Math.hypot(x+1.03,z+3.77)<2.19?1:Math.hypot(x+4.64,z+2.67)<2.03?2:-1):Math.abs(x)<1.15&&z>5&&z<7.35&&a.y<7?0:-1
if(v.mode!==3||v.seat||p.showroom||p.vuPlacement)key=-1
if(key>=0||note>t&&inside){hint.style='position:absolute;bottom:21%;left:50%;transform:translateX(-50%);padding:12px;font:bold 13px Arial;'+smokedPanel;hint.text=note>t?'TRUE LOVE STORY   /   Unfinished manuscript':'E  /  △    '+["Enter Nikki’s house",'Read manuscript','Strum guitar','Step onto porch'][key];if(key>=0&&t>lock&&(hint.press.pressed||v.use.pressed)){lock=t+.48;note=key===1?t+2.4:0;p.lastHome=key;if(key===0||key===3){p.at=[13,-195,4.52+p.size.y/2,key===0?103.58:106.18];p.motion.move.x=p.motion.move.z=p.motion.move.vy=0;if(mainCamera?.eye)mainCamera.eye.look.turn=key===0?0:Math.PI}
sound(key===1?'cdn/sfx-manual-typewriter-key-clack.mp3':key===2?'cdn/sfx-melancholy-clean-electric-guitar-minor-seventh-chord-strum-resonating.mp3':'cdn/sfx-old-wooden-door-latch-open-and-close.mp3',null,{gain:.52});if(key<3&&v.hero===23)submit(p,23,'emote','bungalow'+key,[say[key][0]],say[key][1])}}
else hint.style='display:none';return quiet}
