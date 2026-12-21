import {messages} from './dispatch'
import {LevelManager} from './catalog'
import {people} from './locals'
import {column} from './land/ground'
import {sound} from 'lib/sound'
let H=(x,z)=>column(x,z,1),sites=[[220,266,'Striped shirt'],[232,266,'Blood in the sand'],[245,266,'Bite arc & tooth'],[256,266,'Beach radio']]
function say(s,i){s.audio?.stop(.08);let [who,line,name]=messages[i];s.caption=who+'    /    '+line;s.until=s.time+4.8;s.audio=sound(name,null,{group:'voice'})}
function box(style,text=''){return spawn({style:'position:absolute;pointer-events:none;'+style,text})}
function clear(s){for(let o of s.props)destroy(o);s.audio?.stop(.1);s.music.stop(.3)}
export function startCase(p){let v=p.voyage;if(v.hero!==0||(!v.story&&!LevelManager.trigger(p,1)))return
let s=p.inquiry={props:[],time:0,left:180,index:0,stage:'intro',since:0,music:sound('cdn/music-suspenseful-seventies-detective-noir-slow-strings-piano-loop.mp3',null,{gain:.27,loop:true,group:'music'})};v.mode=3;p.at=[1,211,H(211,266)+.94,266];p.rotation.y=-Math.PI/2;for(let c of having('eye')){c.eye.look.turn=-Math.PI/2;c.eye.look.tilt=-.1}
for(let [i,[x,z]] of sites.entries())s.props.push(spawn({at:[1,x,H(x,z)+.055,z],passable:true,exhibit:i+1}))
s.heading=box('top:7%;left:50%;transform:translateX(-50%);background:#081d2eef;border-top:3px solid #ec5139;padding:9px 17px;color:#ffe2ad;font:900 clamp(13px,2.3vmin,28px) Arial;text-align:center;width:max-content;max-width:93%;white-space:pre-line;');s.sub=box('bottom:20%;left:50%;transform:translateX(-50%);font:bold clamp(14px,2.15vmin,28px) Arial;text-align:center;background:#061724dc;max-width:84%;width:max-content;');s.action=spawn({press:{},style:'position:absolute;bottom:8%;left:50%;transform:translateX(-50%);background:#ab3823;border:2px solid #ffd79a;padding:10px 16px;font:900 15px Arial;text-align:center;width:max-content;max-width:78%;'});s.frame=box('');s.exit=spawn({press:{},text:'×',style:'position:absolute;left:3%;top:6%;padding:10px;background:#031423aa;font:24px Arial;'});s.props.push(s.heading,s.sub,s.action,s.frame,s.exit);say(s,0)}
export function investigate(p,dt){let s=p.inquiry,v=p.voyage,a=p.at;s.time+=dt;let age=s.time-s.since,[x,z,name]=sites[s.index],d=Math.hypot(x-a.x,z-a.z),stage=s.stage,click=s.action.press.pressed||v.use.pressed||v.ok.pressed,back=v.pause.pressed||s.exit.press.pressed
function set(k){s.stage=k;s.since=s.time}
function leave(){clear(s);LevelManager.end(p,s.win);p.inquiry=null;p.caseCam=null;p.at=[1,0,.94,1];p.motion.move.vy=0;return}
function shot(X,Y,Z,u,h,w,f){p.caseCam={at:[1,X,Y,Z],r:[Math.atan2(h-Y,Math.hypot(X-u,Z-w)),Math.atan2(X-u,Z-w),0],f}}
let y=H(x,z),head='FIRST LIGHT     /     '+s.index+' OF 3     •     '+Math.floor(s.left/60)+':'+String(Math.floor(s.left%60)).padStart(2,'0'),action='',frame='display:none';p.caseCam=null
if(v.hero!==0)return leave();if(back){if(stage==='photo'){set('search');return}return leave()}
if(stage==='intro'){head='01   /   FIRST LIGHT\nAMITY   •   SOUTH BEACH   /   05:17';action='Skip   /   E';if(age<5)shot(209+age*2,2.2,268,235,0,277,.79);else shot(219+age*.13,1.15,268,220,y,266,.83);if(age>8||click)set('search')}
else if(stage==='end'){head=s.win?'CASE  01    /    FILED\nBeach closure requested   •   3 photographs':'CASE  01    /    SUPPRESSED\nThe council filed a boating accident.';action=s.win?'Return to Amity   /   E':'Retry   /   E      •      Esc to leave';shot(257+Math.sin(age*.28)*2,1.6,270,254,1,266,.72);if(click&&age>.4){if(s.win)return leave();clear(s);startCase(p);return}}
else{
s.left-=dt;if(s.left<=0){set('end');return}
if(d>65||a.y< -1){p.at=[1,x-6,H(x-6,z)+1,z];p.motion.move.vy=0}
if(stage==='photo'){let focus=Math.max(0,1-age*1.45);shot(x+.29,y+1.98+focus,z+1.41,x,y+.05,z,.99);frame='position:absolute;inset:14% 12%;border:2px solid #fffa;box-shadow:0 0 0 100vmax #03111c67;pointer-events:none;';head='35 MM    /    '+name.toUpperCase()+'    •    '+(focus?'FOCUSING':'IN FOCUS');action='Photograph   /   R1 · click · E';if(!focus&&(click||v.fire.pressed||v.rt.pressed)){sound('cdn/sfx-analog-camera-shutter-click-film-wind.mp3');s.flash=s.time+.17;s.index++;say(s,[0,1,2,5][s.index]);set('search');if(s.index===3)page.moment('First Light • The bite arc',4,3)}}
else if(stage==='block'){let o=s.person,b=o.at;b.z=Math.min(z-1.2,b.z+dt*1.45);b.y=H(b.x,b.z)+.88;o.rotation.y=Math.atan2(b.x-a.x,b.z-a.z);head+='\nKeep the scene clear';action='Order back   /   E';if(click){say(s,4);s.retreat=o;set('search')}else if(age>6){s.left-=15;s.since=s.time;s.caption='Interference   /   Lost 15 seconds';s.until=s.time+3}}
else{if(s.retreat){let b=s.retreat.at;b.z-=dt*2;s.retreat.rotation.y=0;b.y=H(b.x,b.z)+.88;if(b.z<z-12){destroy(s.retreat);s.props.splice(s.props.indexOf(s.retreat),1);s.retreat=null}}
let angle=Math.atan2(x-a.x,a.z-z)+(mainCamera?.rotation.y||0),dir=['↑','↗','→','↘','↓','↙','←','↖'][(Math.round(angle*4/Math.PI)+8)%8];head+='\n'+dir+'   '+name+'    /    '+Math.ceil(d)+' m';action=d>3.6?'Search the shoreline':s.index===3?'File evidence   /   E':'Inspect   /   E';if(!s.marker||s.mark!==s.index){if(s.marker)destroy(s.marker);s.marker=spawn({at:[1,x,y+1.9,z],style:'font:bold 42px Arial;color:#ffd895;text-shadow:0 2px 6px black;',text:'▼'});s.mark=s.index}if(s.marker)s.marker.at.y=y+1.94+.09*Math.sin(s.time*3)
if(s.index>0&&s.index<3&&s.blocked!==s.index&&d<7){s.blocked=s.index;set('block');say(s,s.index===1?3:6);s.person=spawn({passable:true,exhibit:0,at:[1,x,H(x,z-4)+.88,z-4],rotation:[0,3,0],size:[.55,1.76,.55],avatar:{person:people[s.index===1?1:3],grounded:true}});s.props.push(s.person)}else if(s.index===3&&!s.tooth&&age>4.5){say(s,7);s.tooth=true}else if(click&&d<=3.6){if(s.index===3){s.win=true;v.cleared|=1;say(s,8);page.moment('First Light • Case filed',3,5);set('end')}else set('photo')}}}
if(s.marker&&s.stage!=='search'){destroy(s.marker);s.props.splice(s.props.indexOf(s.marker),1);s.marker=null}if(s.marker&&!s.props.includes(s.marker))s.props.push(s.marker)
s.heading.text=head;s.action.text=action;s.sub.text=s.time<s.until?s.caption:'';s.frame.style=s.time<s.flash?'position:absolute;inset:0;background:#fff9;pointer-events:none;':frame}
