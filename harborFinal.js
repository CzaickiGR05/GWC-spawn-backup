import {cast} from './catalog'
import {equip} from './outfits'
import {sound} from 'lib/sound'
import {fx66} from './bayFoley'
import {dialogue} from './harborLines'
import {makeWard,dropWard,poseWard} from './ward66'
import {actor} from './disguise'
import {lock66,frame66} from './flight66'
import {nightKit} from './nightKit'
import {panel66,mark} from './scope66'
import {draw} from './pad'
import {resetKit} from './shark66'
import {setPier,runPier} from './coffeeRun'
import {setBay,runBay} from './finaleBay'
import {melee,contact} from './seaDuel'
const {abs,min,max,sin:S,cos:C,hypot:H,atan2:A}=Math
export function beginHarbor(p,num){
 let v=p.voyage,e=mainCamera.eye.look,pier=num===24,space=pier?68:66,P=(x,y,z)=>[space,x,y,z];resetKit(p)
 let s=p.inquiry={num,space,P,stage:'pilot',pilot:!pier,task:pier?'Find an empty railing':'Pursue Penguin',phase:0,t:0,props:[],nodes:[],anchors:[],targs:[],fx:[],before:v.activeSkinIds,look:[e.turn,e.tilt],queue:pier?[0,5]:[15,8,12],until:0,hit:0,freeze:0,robin:makeWard(),song:fx66('score',.14,true),sea:fx66('surf',.19,true)}
 v.story=num;v.mode=3;v.hp=100;v.singlePerspective=true;v.charge=v.hit=v.cool=0;equip(p,cast[32],cast[32].skins.find(o=>o.id==='adam_west'));e.turn=e.tilt=0
 s.add=o=>{let q=spawn({passable:true,...o});s.props.push(q);return q}
 s.model=(key,k,x=0,y=0,z=0,r=0)=>s.add({[key]:k,at:P(x,y,z),rotation:[0,r,0],size:[1,1,1]})
 s.art=(...args)=>s.model('wharf',...args);s.sub=(...args)=>s.model('iceberg69',...args);s.spark=(...args)=>s.model('fuseTrail',...args)
 s.floor=(x,y,z,w,h,d)=>{let floor=s.add({channel66:true,at:P(x,y,z),passable:false,size:[w,h,d]});s.targs.push({floor});return floor}
 s.flash=(msg,d=2)=>{s.msg=msg;s.ex=s.t+d};s.hurt=(n,tag)=>{if(s.hit>s.t||s.out||!s.play)return;v.hp=max(0,v.hp-n);v.hit=.31;s.hit=s.t+1.41;p.impactTime=time.now;s.flash(tag+'   −'+n,1.25);sound('cdn/sfx-heavy-leather-punch-impact.mp3',p,{gain:.51})}
 s.foam=(x,y,z,big=false)=>{let o=s.model(big?'fuseTrail':'spritz66',big?1:0,x,y,z);s.fx.push({o,t:s.t,len:big?2.74:1.25});return o}
 s.node=(kind,x,y,z,hp,o)=>{let q={kind,x,y,z,hp,max:hp,o};s.nodes.push(q);return q}
 s.foe=(n,x,y,z,hp)=>{let q=s.node(['','','JOKER','PENGUIN','RIDDLER','CATWOMAN','G.O.O.N.'][n],x,y+.9,z,hp);q.n=n;q.home=z;q.boss=n!==6;q.next=s.t+1.7+n*.32;q.actor=actor(s,n,x,y,z);q.actor.body.at.space=space;q.area=s.sub(13,x,-100,z);q.area.size=[1.6,1,1.6];if(q.boss){let a=q.actor;a.body.rotation.y=3.14;q.weapon=s.sub(n===2?5:n===3?7:n===4?8:9);q.weapon.at=[a.body,.32,.41,-.43];if(n===2){q.tank=s.sub(4);q.tank.at=[a.body,0,.23,.269];q.beam=s.sub(6,0,-90,0)}if(n===3||n===4)q.smoke=s.spark(n,0,-90,0)}return q}
 s.contact=(pt,r,n,u,pull)=>contact(p,s,pt,r,n,u,pull)
 s.stun=()=>{s.freeze=s.t+2.5;if(pier){s.chill=s.t+9;s.flash('BAT-CRYO   /   FUSE FROZEN',2.5)}else{s.breachShield=s.t+9;s.flash('PREP TIME   /   SHIELD DOWN')}}
 s.aimAt=(O,D,hook)=>{let best=null,m=1.42,a=p.at;function goal(x,y,z,tag,bias){let u=x-O[1],v=y-O[2],w=z-O[3],l=H(u,v,w),dot=(D[0]*u+D[1]*v+D[2]*w)/l,err=(1-dot)*l/(1+l*.031)*bias+.002*l;if(l<=(hook?90:85)&&dot>.36&&err<m){best=P(x,y,z).concat([l,tag]);m=err}}
 if(hook&&s.phase&&a.y>1.7&&!pier&&a.y<8.44&&H(a.x,a.z-s.deckZ+7)>4){let x=-a.x,z=s.deckZ-7-a.z,l=H(x,z);if((x*D[0]+z*D[2])/l>.66&&D[1]>-.45){s.towerHook=true;return P(0,11.7,s.deckZ-7).concat([H(l,11.7-a.y),'tower'])}}
 if(hook){s.towerHook=false;if(!pier&&(a.y<1.7||p.motion.move.swims)){let z=max(-21,min(21,a.z-s.deckZ))+s.deckZ,x=a.x>0?4:-4,l=H(x-a.x,5-a.y,z-a.z);if(l<90)return P(x,6,z).concat([l,'deck'])}
 for(let q of s.anchors)if(H(q[0]-a.x,q[2]-a.z)>3)goal(...q,'deck',pier?.48:.21)}
 for(let q of s.nodes)if(q.hp>0&&(!hook||q.actor))goal(q.x,q.y,q.z,'',hook?2:q.kind==='VALVE'?.33:1);return best}
 s.runKit=(I,d)=>{p.caseCam=null;nightKit(p,d,I,[],null,()=>{});let m=p.motion.move;if(m.swims&&p.dark?.hook&&p.at.y>-.25){m.swims=false;m.airborne=true;m.vy=10;p.at.y=.44}melee(p,s,d)}
 s.cam=(a,b,f)=>frame66(p,P(...a),P(...b),f)
 s.lock=(x,y,z,r=0)=>lock66(p,P(x,y,z),r)
 s.guide=(pier?'Check three drop sites, then use the ladder at the breakwater. Shoot cyan valves for 20 seconds each. Grapnel to shop roofs and cut into a glide, or break the G.O.O.N. blockades. Prep freezes the fuse.':'Steer, throttle and boost in the Batboat. Dive to follow Penguin. Hold Fire within 110 m facing each sonar lock. Evade mines and torpedoes. On deck, interrupt attacks with Batarangs. Grapple to the tower or back out of the water. Hit Catwoman with a final punch or dive.')+'   •   F / □ Strike or air dive   •   G / ○ Grapnel   •   Space / ✕ Glide   •   RMB / L2 Aim   •   LMB / R2 Throw   •   Q / L1 + R1 Prep   •   E / △ Use.'
 panel66(s);if(pier)setPier(p,s);else setBay(p,s)
}
function leave(p,s,k){draw(p,null,true);resetKit(p);dropWard(s.robin);for(let o of s.props.reverse())if(o.at||o.style!==undefined)destroy(o);for(let q of s.fx)if(q.o.at)destroy(q.o);for(let a of [s.voice,s.song,s.sea,s.loop,s.band])a?.stop(.12);let v=p.voyage;v.activeSkinIds=s.before;v.mode=3;v.story=v.hit=v.cool=0;v.singlePerspective=false;p.inquiry=p.caseCam=null;p.touchWing=false;mainCamera.eye.look.turn=s.look[0];mainCamera.eye.look.tilt=s.look[1];if(k===1)beginHarbor(p,s.num)}
export function harborStory(p,d,k){let s=p.inquiry,v=p.voyage;s.hide();if(v.mode===4){if(s.hold)s.lock(...s.hold);if(k===0){v.mode=3;if(s.hold){s.lock(...s.hold);s.hold=null}}else if(k===1||k===2)leave(p,s,k);return}
 let use=v.use.pressed||s.ui[4].press.pressed;if(s.win){if(use||v.ok.pressed){leave(p,s,0);p.returnDesk=true;return}hud(p,s);return}
 let I=draw(p,null,!!s.out);if(v.pause.pressed||I.pause){s.hold=[p.at.x,p.at.y,p.at.z,p.rotation.y];v.mode=4;draw(p,null);return}
 let t=s.t+=d;s.prompt=s.alert=s.hint='';s.goal=null;s.cradling=false;v.hit=max(0,v.hit-d);p.shoulder=!s.pilot&&(v.lt.held||v.focusGun.held||I.aimHeld||!!(pointer.buttons&2));s.sink=p.skyKeys.sink.held||v.magDown.held||v.umR.held&&!v.umL.held||s.ui[5].press.held
 if(t>s.until&&s.queue.length){let [name,text,url,len]=dialogue[s.queue.shift()];s.caption=name+'   '+text;s.voice=sound(url,undefined,{gain:mainCamera.eye.dialogueLevel.value,group:'voice'});s.until=t+len+.27}s.song.gain=t<s.until?.068:.155
 s.skip=use||v.ok.pressed||p.walk.jump.pressed||I.fire||I.fight||v.fire.held||v.fight.pressed||abs(p.walk.move.forward)+abs(p.walk.move.right)>.18
 if(s.num===24&&pointer.touch&&s.ui[6].press.pressed)s.running=!s.running;if(s.num===24)runPier(p,s,d,I,use);else runBay(p,s,d,I,use)
 for(let f of s.fx){let u=(t-f.t)/f.len;if(u>=1)destroy(f.o);else f.o.size.y=max(.001,u)}s.fx=s.fx.filter(f=>t-f.t<f.len)
 if(s.win){v.cleared|=1<<(s.num-1);page.breather()}hud(p,s)
}
function hud(p,s){let t=s.t,v=p.voyage,[x,y,w,h]=canvas.safeArea,small=w<715,touch=pointer.touch,pad=v.padCheck.label,pier=s.num===24,top=y+(small?66:14),center='left:50%;transform:translateX(-50%);',hot='#ff845a',cy='#97f6ff',pane='background:linear-gradient(115deg,#061326ee,#0a2439df);border:1px solid #b3eaff70;border-radius:5px;padding:8px 13px;',put=(i,text,style)=>{let b=s.ui[i];b.text=text;b.style=`position:absolute;z-index:55;pointer-events:none;color:white;white-space:pre-line;text-align:center;font:700 ${small?11:14}px/1.36 Arial;width:max-content;max-width:88%;text-shadow:0 2px 4px #00182a;`+style}
 if(s.win){put(4,(pier?'04    /    HARBOR CLEAR\nSOME DAYS YOU JUST CAN’T GET RID OF A BOMB\n\nNext   ·   Submarine Showdown':'05    /    CAMPAIGN COMPLETE\nBATMAN   •   1966\n\nSecurity Council recovered')+'\n\n'+(touch?'TAP':pad?'✕':'ENTER')+'    /    RETURN TO LEVELS',center+pane+'top:31%;font-size:17px;line-height:1.7;pointer-events:auto;cursor:pointer;padding:21px;border-top:3px solid #78ecff;');return}
 if(!s.play&&!s.out){s.prompt='SKIP';if(t<4.4)put(0,pier?'04    /    GOTHAM WATERFRONT':'05    /    SUBMARINE SHOWDOWN',`left:5%;top:16%;color:#ffe082;font:italic 900 ${small?18:30}px Arial;text-shadow:2px 3px #061836;`)}
 if(!s.out&&s.play){let sec=Math.ceil(s.fuse||0),timer=Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0'),boss=s.target,header=pier?(s.chill>t?'FROZEN':'FUSE')+'   '+timer:s.pilot?'BATBOAT    /    '+Math.round(-s.b.y)+' m   •   '+s.kills+' / 3':boss?boss.kind+'    '+Math.ceil(100*boss.hp/boss.max)+'%':'UNITED UNDERWORLD';let color=pier&&sec<28?hot:cy
 put(0,header+'\n'+s.task,center+pane+`top:${top}px;border-top:2px solid ${color};color:${color};`)
 if(s.goal)mark(s,1,...s.goal);if((s.alert||s.ex>t)&&!(small&&touch&&t<s.until&&!s.alert))put(3,s.alert||s.msg,center+pane+`top:${top+(small?55:65)}px;color:${s.alert?'#ffc470':cy};`)
 if(s.hint&&!touch)put(7,s.hint,center+pane+`bottom:${s.pilot?18:59}px;font-size:12px;color:#b3faff;`)
 if(touch&&(s.pilot||p.motion.move.swims))put(5,'DIVE',pane+'right:124px;bottom:105px;pointer-events:auto;padding:14px;')
 }
 if(touch&&s.play&&pier&&!s.out)put(6,s.running?'RUN  •  ON':'RUN',pane+'left:6%;bottom:43%;pointer-events:auto;padding:12px;');if(s.prompt)put(4,(touch?'':pad?'△   ':'E   ')+s.prompt,center+pane+`bottom:${touch?'37%':'20%'};border-left:4px solid ${hot};pointer-events:auto;cursor:pointer;padding:12px 16px;`)
 if(s.until>t&&!v.hideDialogue&&!(touch&&small&&s.alert))put(12,s.caption,center+pane+`${touch&&small&&s.play&&!s.out?'top:20%;':'bottom:'+(!s.play||s.out?'5%':touch?'16%':'26%')+';'}max-width:${small?'72%':'58%'};`)
}
