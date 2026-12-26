import {bulletContact,closeContact,blastContact} from './fieldDamage'
import {sound} from './heroMix'
import {raycast} from 'lib/ray'
import {realmHit,foes} from './realm'
import {damageCrate,damageShark} from './umRate'
import {landed} from './principal'
import {smash,breakable} from './fracture'
const {sin,cos,min,max,hypot}=Math
export function fieldKit(p,dt,I,boxes,fish,remove){
 const j=p.mi6??={},v=p.voyage,a=p.at,s=a.space,t=time.now,m=p.motion.move,r=mainCamera.rotation.y,c=mainCamera.at,k=mainCamera.rotation.x,x=-sin(r),z=-cos(r),floor=a.y-.938
 const rp=v.hero===29,laz=v.hero===28,capacity=laz?34:7;j.ammo??=capacity;j.combo??=0;j.shot??=-10
 const at=(X,Y,Z)=>[s,X,Y,Z],hand=()=>at(a.x+x*.61-z*.24,a.y+.48,a.z+z*.61+x*.24),prop=(qHardware,at,d)=>spawn({qHardware,at,rotation:[0,r,0],passable:true,ends:t+d}),fx=(qPulse,at,w,d,h=w)=>spawn({qPulse,at,size:[w,h,w],passable:true,ends:t+d}),snd=(n,gain=.6,rate=1)=>sound(n,p,{gain,rate})
 function nearby(R){let L=[...foes(),...boxes.map(b=>b.t),fish];if(s===15)for(let o of near(p,R,'royale'))if(o.valeHP>0&&!L.includes(o))L.push(o);return L.filter(o=>o?.at&&o.at.space===s&&!o.valeDead)}
 function strike(o,n,stun=0,um=false,push=0){let b=boxes.find(b=>b.t===o),u=o.at
 if(o===fish){damageShark(v,um?v.boss<=5?0:max(1,v.boss-15):max(0,v.boss-n/10),um);o.white.pain=1;if(!v.boss)j.victory=t+1.5}
 else if(b){if(damageCrate(v,b,n,um)<=0){remove(o);b.t=null;b.resp=13}}
 else {if(um&&s===4&&o.jewel===22&&o.valeHP>25)n=min(n,75,max(0,o.valeHP-1));if(!realmHit(p,u.x,u.y+.8,u.z,1,n,true,um,false,o))return
 if(s===15&&!um)v.charge=min(100,v.charge+6);if(o.valeDead&&!o.royale)j.victory=t+1.5}
 if(!b&&o.at&&!o.valeDead&&stun){o.silkStop=t+stun;if(s===14)o.next=max(o.next||0,t+stun)
 if(push&&o.jewel!==22&&(o.riot||o.jewel>=16)){let dist=push*.035;o.silkAir={start:t,span:.55,height:push*.021,floor:o.floorY??u.y};if(!raycast(at(u.x,u.y+.7,u.z),[x,0,z],dist+.35,p)){u.x+=x*dist;u.z+=z*dist}}}
 landed(p);j.hit=t+.23
 }
 function area(A,R,n,stun,um=false,push=0){for(let o of nearby(28)){let b=o.at;if(hypot(b.x-A[1],b.y-A[2],b.z-A[3])<=R+(o===fish?2:0))strike(o,n,stun,um,push)}}
 function launch(hot){let d=hot?5:10,aim=raycast(hand(),[x,min(.2,sin(k)),z],d,p);if(aim)d=max(.65,aim.distance-.12)
 let X=a.x+x*d,Z=a.z+z*d,Y=raycast(at(X,a.y+1,Z),[0,-1,0],12,p)?.y??floor
 if(hot){let D=10;for(let o of nearby(15)){let u=o.at,l=hypot(a.x-u.x,a.z-u.z);if(l<D){X=u.x;Z=u.z;Y=o===fish?0:u.y;D=l}}}
 let A=at(X,Y+(hot?.052:.09),Z),B=hand(),life=hot?.48:.5;j.flight={A,B,start:t,life,hot,o:prop(hot?2:1,B,life+1.4)}
 }
 if(j.flight){let {A,B,start,life,hot,o}=j.flight,u=min(1,(t-start)/life)
 if(A[0]!==s||!o.at)j.flight=null
 else {o.at=at(B[1]+(A[1]-B[1])*u,B[2]+(A[2]-B[2])*u+sin(u*Math.PI)*(hot?1.3:.55),B[3]+(A[3]-B[3])*u);o.rotation.x=u*(hot?6.04:1.53)
 if(u>=1){j.flight=null;let R=hot?8:4.6;blastContact(p,A,R,hot?2:0);area(A,R,hot?600:14,hot?1.35:3,hot);j.cloud={A,hot,start:t,R,ring:fx(hot?2:3,A,.25,hot?1.37:.32),puffs:[]}
 for(let i=0;i<16;i++){let b=i*2.4,d=.13+.7*(i%7)/7;j.cloud.puffs.push({o:fx(hot?7:6,A,.1,hot?1.37:2.1),dx:d*sin(b),dz:d*cos(b)})}
 snd(hot?'cdn/sfx-arcane-electric-spell-crack-burst.mp3':'cdn/sfx-sharp-car-tire-blowout-pop-with-short-air-hiss.mp3',.65);snd(hot?'cdn/sfx-hot-steam-hiss.mp3':'cdn/sfx-pressure-steam-hiss.mp3',.45)
 if(hot)spawn({at:A,passable:true,color:[.76,.24,29],'light/lamp':{range:8,intensity:310,castShadow:false},ends:t+1.24})
 }}}
 if(j.cloud){let {A,hot,start,R,ring,puffs}=j.cloud,u=t-start,w=min(1,u*3.5)*R;if(ring.at)ring.size=[2*w,1,2*w]
 if(hot&&u<1.28&&!(j.arc>t)){j.arc=t+.095;let o=prop(4,A,.1);o.rotation.y=u*23;o.size=[w/8,1,w/8]}
 for(let i=0;i<puffs.length;i++){let {o,dx,dz}=puffs[i],l=u/(hot?1.37:2.1),W=max(.02,min(1,l*5,(1-l)*3))*3.15;if(o.at){o.at=at(A[1]+dx*w,A[2]+.14+l*(.8+i%4*.45),A[3]+dz*w);o.size=[W,W,W]}}
 if(u>2.1||A[0]!==s)j.cloud=null}
 if(j.tags&&t>=j.scan)j.tags=null
 if(j.scan>t){let u=4-(j.scan-t),w=min(1,u)*23;if(j.radar?.at)j.radar.size=[w*2,1,w*2];for(let [o,b,h] of j.tags||[])if(b.at){if(!o.at||o.valeDead)b.ends=t;else if(hypot(o.at.x-a.x,o.at.z-a.z)<w+1){b.at=at(o.at.x,o.at.y+h,o.at.z);b.size=h>1.3?[.38,.38,.38]:[.94,1.2,1]}}}
 if(j.shell?.at){let u=t-j.eject,A=j.origin;j.shell.at=at(A[1]-z*u,A[2]+1.25*u-5*u*u,A[3]+x*u);j.shell.rotation.z=u*19}
 if(j.clink&&t>=j.clink){j.clink=0;snd('cdn/sfx-small-brass-shell-casing-clink-on-stone.mp3',.28)}
 if(j.reload&&j.reload<=t){j.reload=0;j.ammo=capacity}
 if(I.ultimate&&v.charge>=100&&!(j.um>t)){v.charge=0;p.umLeft=75;j.um=t+2.6;j.sayAt=t+1.2;j.cast=true;j.drop=false;j.wind=j.press=j.reload=0;j.flight=null;snd('cdn/sfx-short-dramatic-sixties-spy-brass-chord-sting.mp3',.62)}
 if(rp&&j.um>t){let age=t+2.6-j.um
 if(j.cast){j.cast=false;j.volley=0;j.pierced=new Set();snd('cdn/sfx-glass-tube-metallic-slide-click.mp3');j.rail=spawn({sanRail:0,at:[p,.21,.49,-.79],passable:true,ends:j.um,size:[1,1,.01]})}
 if(j.rail?.at)j.rail.size=[1,1,max(.01,min(1,age*2,(j.um-t)*3))]
 if(j.volley<7&&age>.73+.19*j.volley){j.volley++;j.shot=t;snd('cdn/sfx-echoing-pistol-crack.mp3',.7);prop(3,at(a.x+x*2.22-z*.21,a.y+.49,a.z+z*2.22+x*.21),.105)
 for(let o of nearby(90)){let b=o.at,X=b.x-a.x,Z=b.z-a.z,d=X*x+Z*z;if(d>0&&d<85&&Math.abs(X*z-Z*x)<1.25+.04*d&&Math.abs(b.y-a.y)<3&&!j.pierced.has(o)){j.pierced.add(o);strike(o,600,1.6,true,104);if(o.at)fx(3,o.at,2,.25)}}
 let A=hand(),D=[x,0,z],hit=raycast(A,D,85,p);if(hit){bulletContact(p,{space:s,x:A[1],y:A[2],z:A[3]},D,hit);if(j.volley===1){blastContact(p,at(A[1]+x*hit.distance,A[2],A[3]+z*hit.distance),3,1);snd('cdn/sfx-glass-shattering-wood-splinters.mp3')}}}
 return}
 if(laz&&j.um>t){
 let u=2.6-j.um+t;if(u<.32)return
 if(j.cast){j.cast=false;j.plow={x,z,r,targets:new Set(),start:[a.x,a.z],mist:[],last:0};snd('cdn/sfx-two-second-roaring-rotary-snowblower-engine-crushing-ice.mp3',.83);for(let rotary of [0,1])j.plow[rotary]=spawn({at:at(a.x,floor+.65,a.z),rotation:[0,r,0],rotary,passable:true,ends:j.um})}
 let b=j.plow,d=1.7+min(1,(u-.32)/1.86)*18,X=b.start[0]+b.x*d,Z=b.start[1]+b.z*d,Y=(raycast(at(X,floor+2,Z),[0,-1,0],5,p)?.y??floor)+.65
 for(let i of [0,1])if(b[i]?.at){b[i].at=at(X,Y,Z);b[i].rotation=[i*u*21,b.r,0]}
 for(let o of nearby(27)){let h=o.at;if(!b.targets.has(o)&&hypot(h.x-X,h.y-Y,h.z-Z)<(o===fish?6:4)){b.targets.add(o);strike(o,600,1.5,true,99)}}
 if(t>b.last&&u<2.22){b.last=t+.051;if(!(b.thump>t)){b.thump=t+.22;blastContact(p,at(X,Y,Z),3,1);}for(let i=0;i<6;i++)b.mist.push({o:fx(i%3?8:7,at(X,Y,Z),.2,1.3),a:t,X,Y,Z,k:i})}
 for(let f of b.mist){if(!f.o.at)continue;f.o.ends=min(f.o.ends,j.um);let l=(t-f.a)/1.3,h=.57+l*(6+f.k),w=.68+(1+f.k*.47)*l;f.o.at=at(f.X-b.z*h+b.x*(l*(5+f.k)-.84),f.Y+1.78+l*(18+f.k)-26*l*l,f.Z+b.x*h+b.z*(l*(5+f.k)-.84));f.o.size=[w,w,w]}
 return}
 if(j.um>t){if(j.cast&&j.um-t<=1.88){launch(true);j.cast=false}return}
 if(j.drop&&!m.airborne){if(rp){spawn({sanRail:1,at:at(a.x,a.y+1.12,a.z),rotation:[0,r,0],passable:true,ends:t+.54});snd("cdn/sfx-silk-parachute-billowing-snap.mp3")}j.drop=false;j.land=t+.39;let A=at(a.x,floor+.09,a.z);blastContact(p,A,laz?3.5:3.4,1);area(A,laz?3.5:3.4,64,1,false,rp?62:laz?68:64);fx(3,A,6.8,.31);snd('cdn/sfx-heavy-swing-whoosh-thud.mp3',.9,.77)}
 if(j.wind&&t>=j.wind){j.wind=0;closeContact(p,x,z,j.combo);area(at(a.x+x*1.14,a.y-.3,a.z+z*1.14),1.62,[23,34,56][j.combo],.49,false,j.combo===2?72:0);if(j.hit>t){j.freeze=t+(j.combo===2?.075:.035);snd('cdn/sfx-heavy-swing-whoosh-thud.mp3',.8,1.2-j.combo*.18)}}
 if(j.end>t||j.land>t||j.drop||j.toss>t)return
 if(I.fight){j.reload=j.press=0;if(m.airborne){j.drop=true;j.hang=t+.165}else{j.combo=t-j.end<.72?(j.combo+1)%3:0;j.end=t+(laz?.36:.46);j.wind=t+(laz?.14:.18);p.rotation.y=r}snd('cdn/sfx-low-swirling-whoosh-quick-fabric-snap.mp3');return}
 if(laz&&I.trick&&!v.cool&&!m.airborne){j.slide=t+.52;p.spSafe=t+.43;v.cool=2.6;j.tripped=new Set();snd('cdn/sfx-ski-edge-scraping-ice-fast-whoosh.mp3')}
 if(j.slide>t){fx(7,at(a.x-z*.28,floor+.17,a.z+x*.28),.55,.28);for(let o of nearby(4))if(!j.tripped.has(o)&&hypot(a.x-o.at.x,a.y-o.at.y,a.z-o.at.z)<1.95){j.tripped.add(o);strike(o,24,1,false,38)}}
 if(!laz&&(I.trick||I.holding&&!j.press&&!(j.scan>t))&&!v.cool)j.press=t
 if(rp&&j.magnet>t){for(let o of near(p,7,'gannoid')){let u=min(1,dt*7);o.at.x+=(a.x-o.at.x)*u;o.at.z+=(a.z-o.at.z)*u;o.at.y+=(a.y-o.at.y)*u}}
 if(rp&&j.press){let pulse=t-j.press>=.37;if(!pulse&&(I.holding||I.trick))return
 j.press=0;j.gadget=t+.43;v.cool=pulse?5:1.4
 if(pulse){j.magnet=t+1.65;fx(1,at(a.x,a.y,a.z),13,.8);area(at(a.x,a.y,a.z),6,8,1.35);snd('cdn/sfx-sci-fi-electromagnetic-pulse-hum.mp3')}
 else{snd('cdn/sfx-silent-air-dart-thwip.mp3');let best=raycast(hand(),[x,0,z],38,p)?.distance??38,target
 for(let o of nearby(38)){let X=o.at.x-a.x,Z=o.at.z-a.z,d=X*x+Z*z;if(d>0&&d<best+.6&&Math.abs(X*z-Z*x)<1.08&&Math.abs(o.at.y-a.y)<2){best=d;target=o}}
 if(target)strike(target,16,2.2);fx(4,at(a.x+x*best,a.y,a.z+z*best),.42,.3)}return}
 if(j.press){if(t-j.press>=.37){j.press=0;j.scan=t+4;v.cool=5;j.radar=fx(1,at(a.x,floor+.14,a.z),.1,1.15);j.tags=[];let L=nearby(23);if(s===1)for(let name of ['strand','cape'])for(let o of near(p,23,name))if(breakable(o))L.push(o)
 for(let o of L.slice(0,48)){j.tags.push([o,fx(4,o.at,.01,4),o===fish||o.tackle!==undefined?0:.88]);if(o.riot||o.jewel>=16||o.royale===5||o===fish)j.tags.push([o,fx(5,o.at,.01,4),1.56])}
 snd('cdn/sfx-single-analog-submarine-sonar-ping.mp3');return}
 if(!I.holding&&!I.trick){j.press=0;j.toss=t+.45;v.cool=3.8;launch(false);snd('cdn/sfx-heavy-brass-latch-click.mp3');return}}
 if(j.reload>t)return
 if(I.aim||I.fire){j.aim=t+.21;p.rotation.y=r}
 if(j.ammo<capacity&&(I.reload||!j.ammo&&t-j.shot>.31)){j.reload=t+1.2;snd('cdn/sfx-pistol-magazine-reload-metallic-slide-rack.mp3');j.origin=hand();j.shell=prop(6,j.origin,.62);j.eject=t;return}
 if(!I.fire||!j.ammo||t-j.shot<(laz?.095:.235))return
 j.ammo--;j.aim=t+.46;j.shot=t;snd(laz?'cdn/sfx-single-submachine-gun-shot-metallic-clack.mp3':'cdn/sfx-single-suppressed-pistol-pfft-snap.mp3',.72);j.origin=hand();prop(3,j.origin,.066);j.shell=prop(5,j.origin,.65);j.eject=t;j.clink=t+.21
 let D=[x*cos(k),sin(k),z*cos(k)],raw=raycast(c,D,120,p),hit=raw?{...raw}:null,best=hit?.distance??120,target,crit=false
 for(let o of nearby(120)){let b=o.at,X=b.x-c.x,Z=b.z-c.z,crate=boxes.some(B=>B.t===o),Y=b.y+(crate||o===fish?0:.98)-c.y,u=X*D[0]+Y*D[1]+Z*D[2],off=hypot(X-u*D[0],Z-u*D[2]),dy=u*D[1]-Y
 if(u<=0||u>best+(hit?.thing===o?1:.05)||off>(o===fish?2.4:.5+min(.22,u*.006))||Math.abs(dy)>(crate?.59:1.02))continue
 target=o;best=u;crit=!crate&&dy>.39}
 if(target){strike(target,laz?(crit?42:19):crit?78:32);if(crit){j.crit=t+.32;snd('cdn/sfx-sharp-metal-target-ping.mp3',.35)}}else bulletContact(p,c,D,hit)
}
