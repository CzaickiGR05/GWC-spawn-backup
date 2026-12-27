import {patron} from './parade'
import {sound} from 'lib/sound'
import {fx66} from './bayFoley'
import {poseWard} from './ward66'
import {mark} from './scope66'
import {resetKit} from './shark66'
const {sin:S,cos:C,abs,min,max,hypot:H}=Math,sat=x=>max(0,min(1,x)),spots=[[10,-108],[10,-588],[10,-900],[0,-1208]]
export function setPier(p,s){let {P,art,floor,node}=s;s.carry=true;s.fuse=145;s.check=0;s.idx=0;s.lock(0,5.92,1);s.bomb=art(0,0,7,1);s.trail=s.spark(0);s.trail.at=[s.bomb,.046,.47,0];s.shower=s.spark(2,0,-99,0);s.splinters=[];s.loop=sound('cdn/sfx-hissing-sparking-fuse-crackle-loop.mp3',undefined,{gain:.21,loop:true});s.peri=art(22,0,-25,0);s.light=s.add({wharf:90,at:[s.bomb,0,.58,0],color:[.84,.18,48],'light/lamp':{range:2.5,intensity:1.5,castShadow:false}})
 // Wide boardwalk and cross-berths; shop fronts face into the central lane.
 floor(0,4.65,-588,24,.7,1200);floor(0,4.65,-1200,10,.7,24);art(3,0,5,-1200);art(10,0,5,7,3.14159);floor(0,7.2,7,16,4.4,8)
 for(let i=0;i<50;i++){
 let z=-i*24,x=i%3===1?-10.7:10.7;art(1,0,5,z);let lamp=art(15,x,5,z-5);s.anchors.push([x,11.38,z-5]);if(i%3!==2||i===2||i===24){let type=i===1?5:i===5?6:i===24?9:i===6?7:6+i%5,top=type===5?5.6:4.3;art(type,-8,5,z-3,1.571);floor(-8,5+top/2,z-3,8,top,16);s.anchors.push([-5,7+top,z+2]);if(type===5||type===6){floor(-2.86,8.19,z-3,2.46,.13,14.3);s.anchors.push([-2.4,9.9,z-3])}}
 if(i%6===3){art(17,-2.5,5,z,.07);floor(-2.5,5.9,z,2,1.8,4.5)}
 if(i%4===2){let side=i%8===2?1:-1;for(let j=1;j<=2;j++){art(4,side*(j*24),5,z,1.571);floor(side*j*24,4.66,z,24,.68,16)}art(8,side*47,5,z,side*-1.571);floor(side*47,7.2,z,8,4.4,16);art(19,side*31,.04,z+12).size=[2,2,3.32];s.anchors.push([side*47,11,z]);for(let j=0;j<6;j++)s.model('glastron',6,side*(100+j*4),-.7,z+S(j*4)*9)}
 if(i===7||i===40)art(11,75+(i%3)*15,0,z+5)
 if(i%3===1&&i!==49){let high=i%2===1;let X=high?0:5.6,Y=high?8.68:6.2,Z=z-9;if(high)art(23,0,8.84,Z);node('VALVE',X,Y,Z,23,art(14,X,Y,Z));}
 }
 for(let z of [-153,-252,-346,-463,-529,-692,-786,-966,-1080,-1162]){for(let j=-2;j<=3;j++){let x=j*2;let q=node('CRATE',x,6,z,42,art(12,x,6,z));q.floor=floor(x,6,z,1.92,2,1.94)}if(z!==-153){let q=node('NET',1,8.58,z,23,art(13,1,8.58,z));q.floor=floor(1,8.58,z,8,3.2,.27)}
 for(let j=0;j<(z< -1100?5:3);j++)s.foe(6,j*2.1-2,5,z+5+S(j*6),87)}
 art(16,4.5,5,-135,-.22);floor(4.5,5.92,-135,2.14,1.84,4.5)
 for(let i=0;i<11;i++)s.model('glastron',6,(i%2?1:-1)*(11+i*.87),-.5,-1177-i*3)
 s.pram=art(21);s.row=art(18);s.people=Array.from({length:21},(_,i)=>patron(s,i<9?4+i%5:i<11?2:i<17?3:i===17?1:i===18?6:4));s.ducks=Array.from({length:7},(_,i)=>{let q=art(20);if(i)q.size=[.62,.62,.62];return q});s.horns=Array.from({length:6},()=>s.add({parade:35,at:P(0,-30,0),rotation:[0,0,0]}));s.banner=art(24);s.chant=false
 s.valves=s.nodes.filter(q=>q.kind==='VALVE');s.actorLegs=[-1,1].map(a=>{let leg=s.add({parade:6,at:[s.robin.hip,a*.087,0,0],rotation:[0,0,0]});return [leg,s.add({parade:7,at:[leg,0,-.405,0],rotation:[0,0,0]})]});s.robin.hip.ward66=0;s.add({parade:6,at:[s.robin.hip,0,0,0],size:[1.65,.38,1.32],rotation:[0,0,0]})
}
function crowd(p,s){let t=s.t,a=p.at,P=s.P
 for(let i=0;i<9;i++){let b=i*.39,u=sat((t-7-b)/3.5),r=i%2?1:-1,x=-2+u*(r>0?11:3.6);s.people[i](x,5,-27+i*.59+r*(10*u+4*S(t*.83+b)),r>0?-2.33:-.3,t*10+i,.83)}
 let u=sat((t-(s.rowStart||1e6))/3.2),z=-101-u*8+.65*S(t*.81),x=15+.55*C(t);s.row.at=P(x,.05+S(t*2)*.05,z);s.people[18](x,-.12,z-.82,3.14,t,0,true);s.people[19](x,-.12,z+.76,0,t,0,true)
 let run=4.5*S(t*.62);s.pram.at=P(5.2,5,-112+run);s.people[17](5.2,5,-110.72+run,0,t*6,.4)
 for(let i=0;i<2;i++)s.people[9+i](-2+i*1.16,5,-584+4*S(t*.24)+i,3.14,t*4,.28)
 for(let i=0;i<6;i++){let x=2+i%2*1.56,z=-745+8*S(t*.27)+Math.floor(i/2)*1.4;s.people[11+i](x,5,z,3.14,t*7+i,.55);s.horns[i].at=P(x,6.56,z+.13);s.horns[i].rotation.y=3.14;if(!i){s.banner.at=P(x+.78,6,z+1.15)}}
 if(abs(a.z+745)<26&&!s.chant){s.chant=true;s.band=sound('cdn/sfx-salvation-brass-marching-band-parade.mp3',undefined,{gain:.21})}
 for(let [i,o] of s.ducks.entries()){o.at=P(13.1+i*.54,.095+.035*S(t*3+i),-902+i*.38+1.3*S(t*.6+i*.24));o.rotation.y=.39*S(t+i)}
 let r=s.robin,rz=s.out?-1206:max(-1206,min(-6,a.z-12.4+2*S(t))),rx=s.out?-1.1:8.6;let valve=s.valves.find(q=>q.hp>0&&q.z<rz&&q.z>rz-18);poseWard(r,rx,5.94,rz,s.out?2.5:valve?.63:0,0,0,t,.03,valve?.86:.48+.32*S(5*t));
 if(valve&&!s.out){let [b,c,f]=r.arms[0];b.rotation=[1.61,0,-.42];c.at=[r.body,-.32,.5,-.242];c.rotation=[1.63,0,-.39];f.at=[r.body,-.426,.53,-.474];f.rotation=[1.73,.32,0]}r.hip.at.space=68;s.actorLegs.forEach(([b,c],i)=>{let step=s.out?0:S(t*10+i*3.14);b.rotation.x=.68*step;c.rotation.x=-max(0,-step)*1.23})
}
export function runPier(p,s,d,I,use){let t=s.t,a=p.at,v=p.voyage,P=s.P,m=p.motion.move,cam=s.cam
 if(!s.play){let u=sat(t/9),z=1-18*u;s.lock(0,5.9,z);m.z=-2;if(t<5)cam([2.66-.32*t,6.89,z-4],[0,6.62,z],.84);else cam([6-5*sat((t-5)/7),8,z+4],[-2,6.74,z-5],.99);if(t>=12||s.skip){if(z> -3.5)s.lock(0,5.91,-3.5);s.play=t;s.stage='club';p.caseCam=null}}
 crowd(p,s);if(s.carry){let j=p.dark||{},tuck=j.melee||j.glide||j.down||j.end>time.now;s.bomb.at=s.spine?[s.spine,tuck?-.38:0,tuck?.52:1.076,tuck?.21:-.04]:P(a.x,a.y+1.12,a.z);s.trail.size.z=min(1.7,.28+H(m.x,m.z)*.15)}
 if(s.play&&!s.out){if(!(s.chill>t))s.fuse-=d;let l=-a.z
 if(a.y<5.9&&a.y>3.81&&abs(a.x)<(l<1188?12:5)&&l> -12&&l<1212&&m.vy<=0){a.y=5.9;m.vy=0;m.airborne=false;m.stands=true}
 s.runKit(I,d);if(s.wet<t-2||!s.wet)s.shower.at.y=-100
 for(let b of s.splinters){let u=t-b.t;b.o.at=P(b.x+S(b.i*7)*u*3,u>1?-70:b.y+4*u-5*u*u,b.z+C(b.i*7)*u*3);b.o.rotation.x=u*b.i*2}s.splinters=s.splinters.filter(b=>t-b.t<1.12)
 if(!s.rowStart&&l>76)s.rowStart=t
 if(!s.tip&&l>21){s.tip=true;s.queue.push(3)}
 if(!s.bandCall&&l>682){s.bandCall=true;s.queue.push(6)}
 if(s.idx>0&&s.check===0&&l>390){s.check=1;s.fuse=max(160,s.fuse+67);s.flash('CHECKPOINT   /   MID-PIER • FUSE COOLED');s.shower.at=P(a.x,9,a.z);s.wet=t;v.hp=100;fx66('blink')}
 if(s.idx===3&&s.check===1&&l>1030){s.check=2;s.fuse=56;s.flash('CHECKPOINT   /   FINAL STRETCH');s.queue.push(7);fx66('ping');v.hp=100}
 let [x,z]=spots[s.idx],dist=H(a.x-x,a.z-z),name=['Try the coffee pier railing','Check the fishing lane','Find open water past the band','Reach the deserted ladder'][s.idx]
 s.task=name;s.goal=[P(x,6.6,z),s.idx===3?'LADDER':'CHECK RAIL','#ffde88'];let valve=s.valves.find(q=>q.hp>0&&q.z<a.z-3&&q.z>a.z-69);if(valve)mark(s,9,P(valve.x,valve.y+.5,valve.z),'COOL','#73ffff')
 if(s.idx<3&&dist<10.35&&a.y<9&&a.y>4.6){let i=s.idx++;s.flash(['ROWBOAT   /   TOO CLOSE TO THE COUPLE','SISTERS ON THE DOCK   /   KEEP RUNNING','DUCKLINGS BELOW   /   KEEP RUNNING'][i],3.1);if(i===0)s.queue.push(1);if(i===2)s.queue.push(2);fx66('gong',.31);if(i===2)page.moment('Not the ducklings!',9,7)}
 if(s.idx===3&&s.check===2&&dist<5.5&&a.y>4.9&&a.y<8){s.prompt='THROW CLEAR';if(use){s.out=t;s.carry=false;s.loop.stop(.25);s.voice?.stop(.19);s.queue=[];s.until=t;resetKit(p);s.lock(0,5.91,-1208);page.moment('Some days you just can’t get rid of a bomb!',10,16)}}
 if(s.fuse<=0||v.hp<=0||a.y<1.2||abs(a.x)>68||l< -15||l>1219){s.flash(s.fuse<=0?'FUSE OUT   /   RETRY':'BACK ON THE PIER');fx66('gong');resetKit(p);v.hp=100;s.fuse=[145,160,56][s.check];s.idx=[0,1,3][s.check];s.lock(0,5.92,[0,-391,-1032][s.check]);mainCamera.eye.look.turn=0;s.bomb.at=P(0,7,p.at.z)}}
 if(s.out){let u=t-s.out,h=sat(u/2.7);s.lock(0,5.9+S(3.14*sat((u-.3)/1.37))*.72,-1208+sat((u-.4)/1.2)*4,u<.46?0:3.14);s.diveForCover=S(3.14*sat((u-.3)/1.37));s.dusting=u>5&&u<8.9;s.bomb.at=P(0,h>=1?-80:6.96+6*S(h*3.14)-7*h,-1208-19*h);if(h>=1&&!s.splash){s.splash=true;fx66('boom',.73);for(let i=0;i<5;i++)s.foam(S(i)*2,.21,-1227+C(i)*2,true)}if(u>5&&!s.line){s.line=true;s.queue.push(4)}s.peri.at=P(11-sat((u-8)/6)*14,-3+sat((u-7)/2)*3,-1224);if(u<5.9)cam([12,10,-1197],[0,5,-1217],1.18);else if(u<9)cam([2.9,6.94,-1200],[0,6.49,-1204],.8);else cam([1,2.16,-1217],[s.peri.at.x,1.8,-1224],.71);if(u>15)s.win=true}
}
