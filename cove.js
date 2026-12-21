import {motion,play,stop} from 'lib/motion'
import {bodies} from 'lib/bodies'
const cries=new Map()
function fear(o,j,t,dt,called,a){
 if(!o.motion?.body||t<0)return
 let x=t-.08*(j*7%11),w=Math.min(1,Math.max(0,x*3)),u=x*(1+.038*(j%7))+j*4.23,beat=Math.sin(u*5),rock=Math.sin(u*2.3),scan=Math.sin(u*1.8),flinch=Math.pow(Math.max(0,Math.cos(u*1.35)),8),k=(j*3+Math.floor(j/6))%5
 let q=o.at,dest=called?Math.atan2(q.x-a.x,q.z-a.z):Math.atan2(q.x-326,q.z-285),turn=dest-o.rotation.y
 if(!o.run)o.rotation.y+=Math.atan2(Math.sin(turn),Math.cos(turn))*Math.min(1,dt*6)*w
 if(o.run){if(o.cry){stop(o,o.cry,.18);o.cry=null}return}
 if(x<0||o.cry)return
 let rig=bodies.rest(o)?.rig;if(!rig)return
 let key=rig.id+':'+k
 if(!cries.has(key))cries.set(key,motion(rig,'Beach alarm '+k,3,(m,t)=>{
 let u=t*Math.PI*2/3,beat=Math.sin(u*3),rock=Math.sin(u*2),scan=Math.sin(u),flinch=Math.max(0,Math.cos(u))**8
 let duck=k===0?.65+.23*rock:k===3?.34+.21*flinch:.08+.15*flinch
 m.turn('spine',-.62*duck+.08*beat+(k===4?.17:0),.14*scan,.095*rock)
 m.turn('head',k===0?-.37+.12*rock:.16+.095*beat,.41*scan,.12*rock)
 for(let d of [-1,1]){let side=d>0?'right':'left',lead=d===(k%2?1:-1),up,bend,out
 if(k===0){up=1.76+.13*beat;bend=1.94;out=.38}
 if(k===1){up=2.83+.22*Math.sin(u*6+d);bend=.4+.32*beat;out=.88+.31*rock*d}
 if(k===2){up=lead?1.48+.17*rock:.39+.17*beat;bend=lead?.21:1.42;out=lead?.35+.2*scan:.15}
 if(k===3){up=.91+.14*beat;bend=2.18+.12*rock;out=.08}
 if(k===4){up=1.25+.24*beat+.21*flinch;bend=.74-.46*beat;out=.45+.18*rock}
 m.turn(side+'UpperArm',up,0,-d*out);m.turn(side+'LowerArm',bend,0,k===1?.42*Math.sin(7*u):0)
 m.turn(side+'UpperLeg',duck*.72+.09*d*rock,0,-.13*d);m.turn(side+'LowerLeg',-duck*1.13,0,0)
 }
 },{loop:true,keys:40}))
 o.cry=cries.get(key);play(o,o.cry,{here:true,rate:.75+.08*(j%7),fade:.19})

}

import {level} from 'lib/water'
import {profiles} from './profiles'
function paddler(s,t){
 if(!s.rider){s.rider=item(s,9,326,285,-1);s.arms=[item(s,10,326,285,-1),item(s,10,326,285,-1)]}
 let u=t*4,roll=.043*Math.sin(u),y=level(1,326,285);if(!(y<0&&y>-2))y=-1.38
 s.raft.at.y=y+.025;s.raft.rotation.z=roll;s.rider.at=[1,326,y+.183,285.12];s.rider.rotation.z=roll
 for(let d of [-1,1]){let o=s.arms[(d+1)/2];o.at=[1,326+d*.15-.35*roll,y+.54+d*.15*roll,285.12];o.rotation=[d*.82*Math.sin(u),0,d*(.92+.27*d*Math.cos(u))]}
}
import {radio} from './coveRadio'
import {LevelManager} from './catalog'
import {people} from './locals'
import {column} from './land/ground'
import {sound} from 'lib/sound'
const H=(x,z)=>column(x,z,1),posts=[326,356,296],groups=[310,335,353,332,314,295,318,342,359,338,316,301],lane=[[303,277],[316,284],[328,278],[341,289],[329,298],[315,295],[327,285]]
function voice(s,i){let [name,line,url]=radio[i];s.audio?.stop(.08);s.audio=sound(url,null,{group:'voice'});s.sub.text=name+'    /    '+line;s.until=s.t+4.9}
function add(s,o){let t=spawn(o);s.props.push(t);return t}
function item(s,k,x,z,y=H(x,z)){return add(s,{at:[1,x,y,z],passable:true,exhibit:k,rotation:[0,0,0]})}
function home(p){p.voyage.surfStain=0;p.at=[1,326,H(326,266)+1,266];p.motion.move.x=p.motion.move.z=p.motion.move.vy=0;p.caseCam=null;p.voyage.panic=false;for(let e of having('eye')){e.eye.look.turn=-1.57;e.eye.look.tilt=0}}
function clear(p){let s=p.inquiry;s.audio?.stop(.1);s.music.stop(.3);s.crowd?.stop(.2);for(let t of s.props)destroy(t);home(p);p.inquiry=null;p.voyage.mode=3}
export function startCove(p){let v=p.voyage;if(v.hero!==0||v.story!==2&&!LevelManager.trigger(p,2)){v.mode=3;return}home(p);v.mode=3;let s=p.inquiry={stage:'intro',phase:0,t:0,start:0,n:0,saved:0,props:[],people:[],music:sound('cdn/music-main-title-beach-attacks-uk0lzydc.mp3',null,{group:'music',loop:true,gain:.28})}
for(let x of posts)item(s,5,x,262)
for(let [i,x] of groups.entries())for(let j=0;j<3;j++){let X=x+(j-1)*1.38,Z=267+(i%3)*1.45+j*.6+1.7*Math.sin(i*2+j*5);s.people.push(add(s,{exhibit:0,passable:true,at:[1,X,Math.max(-1.52,H(X,Z))+.86,Z],rotation:[0,3,0],size:[.53,1.72,.53],avatar:{person:people[(i+j)%6],grounded:true}}))}
s.raft=item(s,6,326,285,-1.35);s.fish=add(s,{white:{},size:[8,8,8],passable:true,rotation:[0,0,0],at:[1,326,-2,300]});s.buoy=item(s,7,326,285,-10);s.cover=item(s,8,326,285,-10)
s.mark=add(s,{at:[1,326,4,264],style:'font:900 44px Arial;color:#ffe188;text-shadow:0 3px 6px black;',text:''})
function label(css,text='',press=false){return add(s,{style:'position:absolute;font:900 clamp(13px,2vmin,27px) Arial;white-space:pre-line;text-align:center;color:#ffebbd;padding:10px 16px;background:#071929ed;border-left:5px solid #df4426;'+css,text,...press?{press:{}}:{}})}let mid='left:50%;transform:translateX(-50%);width:max-content;max-width:82%;';s.heading=label(mid+'top:5%;');s.action=label(mid+'bottom:7%;background:#aa3421;','',true);s.sub=label(mid+'bottom:19%;pointer-events:none;');s.pause=label('left:1%;top:5%;','Ⅱ',true);voice(s,0)}
export function cove(p,dt,key){let s=p.inquiry,v=p.voyage,a=p.at
function exit(retry){clear(p);if(retry)startCove(p);else LevelManager.end(p,s.win)}
if(v.mode===4){if(key===0){v.mode=3;s.music.gain=.28;if(s.audio)s.audio.gain=1;if(s.crowd)s.crowd.gain=.22}else if(key===1||key===2)exit(key===1);return}
if(v.pause.pressed||s.pause.press.pressed){v.mode=4;s.music.gain=.04;if(s.audio)s.audio.gain=0;if(s.crowd)s.crowd.gain=0;return}
s.t+=dt;if(s.attack&&profiles.amity.gore)v.surfStain=Math.max(.001,s.t-6);let t=s.t-s.start,i=s.n,f=s.phase,click=v.use.pressed||v.ok.pressed||s.action.press.pressed,b=s.fish,head='',act='';if(s.t>s.until)s.sub.text='';p.caseCam=null
function shot(x,y,z,X,Y,Z,l){p.caseCam={at:[1,x,y,z],r:[Math.atan2(Y-y,Math.hypot(X-x,Z-z)),Math.atan2(x-X,z-Z),0],f:l}}
function phase(k,line){s.phase=k;s.start=s.t;s.n=0;s.mark.text='';s.stage=k>=1&&k<=4?'search':'end';if(line!=null)voice(s,line)}
function finish(win){s.win=win;s.crowd?.stop(.3);phase(5,win?16:17);v.panic=false;if(win){LevelManager.complete(p);page.moment('The cove falls silent',6,5)}}
function target(x,z,y,name,button,r){let d=Math.hypot(x-a.x,z-a.z),angle=Math.atan2(x-a.x,a.z-z)+(mainCamera?.rotation.y||0);s.mark.at=[1,x,y+.13*Math.sin(s.t*4),z];s.mark.text='▼';head+='\n'+['↑','↗','→','↘','↓','↙','←','↖'][(Math.round(angle*4/Math.PI)+8)%8]+'  '+name+'   /   '+Math.ceil(d)+' m';act=d<=r?button+'   /   E':'Reach the marker';return d<=r&&click}
function ping(){sound('cdn/sfx-shrill-lifeguard-whistle-two-short-blasts.mp3',null,{gain:.38})}
b.white.beat+=dt*6
for(let [j,o] of s.people.entries()){let q=o.at;if(f||s.attack)fear(o,j,s.t-(s.attack?6:0),dt,f===2&&Math.floor(j/3)===i,a);if(o.run){q.z=Math.max(246,q.z-dt*(3+j%3*.22));q.y=H(q.x,q.z)+.86;o.rotation.y=0}}
if(f===0){head='02    /    The Boy and The Blood\nAMITY BEACH   •   INDEPENDENCE DAY';act='Skip   /   E';if(t<2.3)shot(311+t*3,5,260,326,0,276,.96);else if(t<5.5)shot(324.6+.19*(t-2),-.23,282.9,326,-.89,285,.61);else shot(322.7-.21*(t-5),1.65,280,326,-1,285,.83);b.at.z=306-2.96*t;b.at.y=-2.45+1.31*Math.exp(-((t-6.31)**2)*6);b.rotation.y=Math.PI;b.white.bite=t>5&&t<6.4?.88:0;s.raft.at.y=-1.37+.09*Math.sin(t*4)+Math.max(0,1-Math.abs(t-6.4)*2)*2;s.raft.rotation.z=Math.min(1.4,Math.max(0,t-6)*3);if(t<6&&!click)paddler(s,t);else if(s.rider){s.rider.at.y=-30;for(let arm of s.arms)arm.at.y=-30}if(t>=6&&!s.attack){s.attack=true;sound('cdn/sfx-huge-ocean-splash.mp3');voice(s,2);s.crowd=sound('cdn/sfx-panicked-beach-crowd-screaming-and-running-loop.mp3',null,{loop:true,gain:.22})}if(t>9.2||click){phase(1,1);b.at.y=-4;b.white.bite=0;s.raft.at.y=-1.4;s.raft.rotation.z=.45;if(!s.crowd)s.crowd=sound('cdn/sfx-panicked-beach-crowd-screaming-and-running-loop.mp3',null,{loop:true,gain:.22})}}
else if(f===1){let k=[0,1,0,2,0,1,0,2,0][i];head='ALARM RELAY    /    '+s.saved+' calls   •   need 6    /    '+Math.ceil(10-t%10)+'s';if(!s.sent&&target(posts[k],264,H(posts[k],264)+5,['Center','East','West'][k]+' post','Sound alarm',4.8)){ping();s.saved++;s.sent=true;s.mark.text='';if(t>4.5)voice(s,[3,4,19,18,3,4,19,18,3][i])}if(s.sent){act='Alarm sent';head+='\nNext call   /   '+['Center','East','West'][[0,1,0,2,0,1,0,2,0][i+1]??0]}if(t>=(i+1)*10){s.n++;s.sent=false;if(i===8){if(s.saved<6)finish(false);else{phase(2,5);s.saved=0}}}}
else if(f===2){head='EVACUATE    /    '+s.saved+' groups   •   need 8    /    '+Math.ceil(10-t%10)+'s';let q=s.people[i*3+1].at;if(!s.sent&&target(q.x,q.z,q.y+2,'Group '+(i+1),'Send to dunes',5)){s.sent=true;s.saved++;ping();s.mark.text='';if(t>4)voice(s,[6,7,8,9][i%4]);for(let j=0;j<3;j++)s.people[3*i+j].run=true}if(s.sent){act='Clear';head+='\n'+(i<11?'Next group   /   '+(groups[i+1]>groups[i]?'east':'west'):'Check the surf')}if(t>=(i+1)*10){s.sent=false;s.n++;if(i===11){if(s.saved<8)finish(false);else{for(let o of s.people)o.run=true;s.crowd.stop(.4);phase(3,10);s.hold=0;s.penalty=0}}}}
else if(f===3){let j=Math.floor(t/15);if(s.sector!==j){s.hold=0;s.sector=j}let [x,z]=lane[Math.min(6,j)],wave=.21*Math.sin(t*3)+.12*Math.cos(t*4.8),left=145-t-s.penalty;v.panic=p.motion.move.swims;if(t>5.4&&!s.inWater){voice(s,11);s.inWater=true}if(t>30&&!s.warn){voice(s,13);s.warn=true}b.at=[1,324+21*Math.sin(t*.28),-1.84+wave,288+10*Math.sin(t*.56)];b.rotation.y=Math.atan2(5.88*Math.cos(t*.28),5.6*Math.cos(t*.56));if(Math.hypot(a.x-b.at.x,a.z-b.at.z)<4&&t>(s.last??-10)+6){s.penalty+=6;s.last=t;sound('cdn/sfx-huge-ocean-splash.mp3');s.sub.text='Close pass   /   lost 6 seconds';s.until=s.t+2}if(v.panic)a.x+=dt*(.48+.75*Math.sin(t*1.5));s.buoy.at=[1,x,-1.35+wave,z];s.buoy.rotation.z=.21*Math.sin(t*2);head='SURF SEARCH    /    '+Math.ceil(left)+'s    •    '+s.n+' fixes   /   need 4';if(j<6){let d=Math.hypot(a.x-x,a.z-z);if(s.fixed!==j){s.hold=d<5?s.hold+dt:0;target(x,z,1,'Sector '+(j+1)+'  •  '+Math.ceil(15-t%15)+'s','Search',5);if(d<5)act='Stay close   /   '+Math.min(100,Math.floor(s.hold*50))+'%';if(s.hold>=2){s.fixed=j;s.n++;s.mark.text='';s.hold=0;ping();if(j===0||j===3||j===5)voice(s,j===0?12:14)}}else{head+='\nNext buoy in '+Math.ceil(15-t%15)+'s   /   '+(lane[j+1][0]>x?'east':'west');act='Sector logged'}}else if(i<4)return finish(false);else{if(target(x,z,1,'Alex Kintner','Recover',5)){phase(4,15);s.limit=left;s.buoy.at.y=-10;b.at.y=-6}}if(left<=0)finish(false)}
else if(f===4){s.cover.at=[1,a.x+Math.sin(p.rotation.y)*1.15,Math.max(-1.37,H(a.x,a.z))+.12,a.z+Math.cos(p.rotation.y)*1.15];s.cover.rotation.y=p.rotation.y;head='RETURN TO SHORE    /    '+Math.ceil(s.limit-t)+'s';if(target(326,264,H(326,264)+5,'Center post','Hand over to medics',5))finish(true);else if(t>s.limit)finish(false)}
else{head=s.win?'02    /    BEACH CLOSED\nAlex Kintner   •   Recovered':'02   /   SEARCH SUSPENDED\n'+(s.saved<6?'Alarm not raised in time':'The rescue window closed');act=s.win?'Return to Amity   /   E':'Retry   /   E     •     Esc to quit';shot(317+t*.18,2.4,271,326,0,264,.85);if(click&&t>.55)return exit(!s.win)}
s.heading.text=head;s.action.text=act}
