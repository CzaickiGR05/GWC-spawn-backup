import {sound} from './heroMix'
import {raycast} from 'lib/ray'
import {foes,realmHit} from './realm'
import {wound} from './damage'
import {plates} from './birch'
import {pavement} from './chassis'
const {sin,cos,abs,min,max,hypot,PI}=Math,hide='display:none',ui=(press=false)=>spawn({style:hide,text:'',...(press?{press:{}}:{})}),buttons=Array.from({length:6},()=>ui(true)),aim=ui(),dots=Array.from({length:8},()=>ui()),radar=ui(),tach=ui(),needle=ui(),all=[...buttons,aim,...dots,radar,tach,needle],items=[]
let active,lamps=[],held=[0,0],tap=false,shot=0,delay=0,smoke=0,oil=0,cut=0
const servo='cdn/sfx-robotic-servo-hydraulic-whir.mp3',clack='cdn/sfx-heavy-mechanical-gear-shift-thunk.mp3',hiss='cdn/sfx-pneumatic-pressure-release-hiss.mp3'
function fx(at,life,emit){spawn({at,color:[.93,.16,65],passable:true,'fx/emit':emit,ends:time.now+life})}
function prop(rolling,at,life,yaw=0,pitch=0){return spawn({rolling,passable:true,at,rotation:[pitch,yaw,0],ends:time.now+life})}
function airborne(id,at,yaw,vy,d){let o=prop(id,at,2*vy/15,yaw);items.push({o,at,vy,d,start:time.now})}
export function step(dt){let now=time.now
 for(let i=items.length-1;i>=0;i--){let {o,at,vy,d,start}=items[i];if(!o.at){items.splice(i,1);continue}let u=now-start;o.at=[at[0],at[1]+d*u,at[2]+u*(vy-7.5*u),at[3]+u*2];o.rotation.x=u*4}
 let p;for(let b of having('player','voyage'))if(b.player===me)p=b
 let v=p?.voyage,t=v?.mode===3?v.seat:null,q=t?.dbFive
 if(active!==t){for(let b of lamps)destroy(b);lamps=[];if(active?.dbFive){active.dbFive.port=active.dbFive.hatch=active.dbFive.door=0}active=t;held=[0,0];tap=false;oil=smoke=0}
 if(!q||!p.dbKeys){for(let b of all)b.style=hide;return}
 let a=t.at,r=t.rotation.y,s=sin(r),c=cos(r),pt=(x,y,z)=>[a.space,a.x+x*c+z*s,a.y+y,a.z+z*c-x*s],play=(name,gain=.65)=>sound(name,t,{gain}),down=i=>buttons[i].press.held,press=i=>buttons[i].press.pressed,approach=(x,y,d)=>x+min(d,max(-d,y-x)),speed=abs(t.roadV||0),targets=foes()||[]
 if(!lamps.length)for(let h of [-1,1])lamps.push(spawn({at:[t,h*.661,.665,-2.222],rotation:[-.075,0,0],size:[.16,.16,.026],color:[1,.05,83],passable:true,runningLight:{power:0},'light/lamp':{intensity:0,range:53,angle:.5,castShadow:false}}))
 for(let b of lamps){b.runningLight.power=q.lights?5:0;b.light.lamp.intensity=q.lights?75:0}
 if(v.siren.pressed||press(1)){q.shield=!q.shield;play('cdn/sfx-heavy-steel-armor-plate-slide-clank.mp3')}
 if(p.dbKeys.cut.pressed||press(3)){q.spin=!q.spin;play(servo)}
 for(let i=0;i<2;i++){let b=i?v.lamps:v.beacons;if(b.held||down(i?4:2)){if(held[i]>=0){held[i]+=dt;if(held[i]>.46){held[i]=-1;if(i){q.plate++;play(clack)}else{oil=now+1.45;play(hiss)}}}}else{if(held[i]>0){if(i){q.lights=!q.lights;play(clack,.32)}else{smoke=now+1.4;play(hiss)}}held[i]=0}}
 let combo=v.umL.held&&v.umR.held,age=q.launch?now-q.launch:10
 if(age>4&&(p.dbKeys.eject.pressed||press(5)||combo&&!tap)){q.launch=now;age=0;play(hiss);t.toLaunch=true}tap=combo
 if(t.toLaunch&&age>.24){t.toLaunch=false;airborne(161,pt(.36,1.33,.2),r,17,2);play('cdn/sfx-ejector-seat-pneumatic-cannon-pop.mp3');page.moment('I touched the red button')}
 q.hatch=approach(q.hatch,age<2.6?1:0,dt*6);q.angle=approach(q.angle,q.plate*2*PI/3,dt*7);q.rise=approach(q.rise,q.shield?1:0,dt*2);q.blade=approach(q.blade,q.spin?1:0,dt*3)
 let fire=v.fire.held||down(0);if(fire&&!q.port)play(servo);q.port=approach(q.port,fire?1:0,dt*5)
 for(let b of near(t,120,'boulevards007'))if(b.boulevards007>=60){let slip=b.dbSlip||0;if(slip>now){b.rotation.y+=(slip-now)*5;b.brake007=now+.12}if(smoke>now&&hypot(a.x-b.at.x,a.z-b.at.z)<18)b.brake007=now+1.6}
 if(smoke>now||oil>now){if(now>delay){delay=now+.16;let b=pt(0,.4,3.6);if(smoke>now)fx(b,2.6,{mist:8,smoke:1,out:2,lasts:4,push:[s*2,.43,c*2]});if(oil>now){b[2]=pavement(b[1],b[3],a.y)+.19;prop(162,b,9,r)}}}
 for(let o of near(t,120,'rolling'))if(o.rolling===162){for(let b of near(o,3.1,"boulevards007"))if(b.boulevards007>=60&&(!b.dbSlip||b.dbSlip<now-9))b.dbSlip=now+1.3;for(let b of near(o,2.75,'motorArt'))if(b!==t){b.oilUntil=now+.77;if(b.traffic)b.rotation.y+=dt*6}for(let b of targets)if(b.at&&hypot(o.at.x-b.at.x,o.at.z-b.at.z)<2.8){b.qBlind=now+1;b.rotation.y+=dt*6}}
 if(smoke&&smoke+4>now)for(let o of targets)if(o.at&&(o.at.x-a.x)*s+(o.at.z-a.z)*c>0)o.qBlind=now+.6
 if(q.spin&&speed>3&&now>cut){cut=now+.18;for(let h of [-1,1])for(let z of [-1.245,1.245]){let b=pt(h*1.08,.4,z),hit=realmHit(p,b[1],b[2],b[3],.8,24,true,false);for(let u of near(b,1.27,'motorArt'))if(u!==t){wound(u,28,0,h);u.flats=(u.flats||0)|3;hit=true}if(hit)fx(b,.14,{glow:4,dust:2,out:6,lasts:.25})}}
 if(fire&&q.port>.94&&now>shot){shot=now+.105;play('cdn/sfx-short-sharp-machine-gun-burst.mp3',.47);for(let h of [-1,1]){let b=pt(h*.661,.465, -2.47),pitch=t.rotation.x+.016,D=[-s*cos(pitch),sin(pitch),-c*cos(pitch)],hit=raycast(b,D,110,o=>o===t||o.at?.parent===t||o===p||o.passable),len=hit?.distance??110,victim
 for(let o of targets){if(!o.at)continue;let x=o.at.x-b[1],z=o.at.z-b[3],d=-x*s-z*c;if(d>0&&d<len&&abs(x*c-z*s)<1&&abs(o.at.y+.72-b[2]-d*D[1])<1.5){len=d;victim=o}}
 let end=b.map((x,i)=>i?x+D[i-1]*len:x);if(victim||hit){let u=hit?.thing;if(!victim&&u?.motorArt!==undefined)wound(u,8,-1);else realmHit(p,end[1],end[2],end[3],1.1,13,true,false,false,victim);fx(end,.08,{glow:2,dust:1,out:3,lasts:.18})}
 let beam=prop(163,b.map((x,i)=>(x+end[i])/2),.047,r,pitch);beam.size=[1,1,len];fx(b,.066,{glow:6,fire:1,out:1,lasts:.09});airborne(164,b,r,3.4,h*2)}}
 let [x,y,w,H]=canvas.safeArea,touch=pointer.touch,pad=v.padCheck.label,small=w<630,bw=min(106,(w-18)/(small?3:6)),css='position:absolute;z-index:38;text-align:center;color:#cffaff;font:600 11px Arial;',top=y+(touch?63:16),names=['GUNS','SHIELD','SMOKE / OIL','SLASHERS','LAMPS / ID','EJECT'],states=[fire,q.shield,smoke>now||oil>now,q.spin,q.lights,age<4]
 buttons.forEach((b,i)=>{b.text=(touch?'':(pad?['R2','→','←','○','↑','L1+R1']:['LMB','J','K','G','L','Q'])[i]+'  ')+(i===5&&age<4?Math.ceil(4-age)+'s':names[i]);b.style=css+`left:${x+w/2+bw*(i%(small?3:6)-(small?1.5:3))}px;top:${top+Math.floor(i/(small?3:6))*43}px;width:${bw-3}px;line-height:${touch?40:30}px;background:${states[i]?'#ad3d39':'#081622e6'};border:1px solid #80dafa80;border-radius:7px;`})
 aim.text='⊕';aim.style=css+'left:50%;top:50%;transform:translate(-50%,-50%);font-size:24px;text-shadow:0 1px 3px black;pointer-events:none;'
 let X=x+w*(touch&&!small?.35:.5)-74,Y=y+H-99;radar.text=plates[q.plate%3];radar.style=css+`left:${X}px;top:${Y}px;width:66px;height:66px;border:2px solid #b6bcb9;border-radius:50%;background:repeating-radial-gradient(#072b24 0 8px,#228955 9px 10px);color:#afffcf;font:9px monospace;line-height:148px;pointer-events:none;`
 dots.forEach((b,i)=>{let o=targets[i]?.at;b.style=hide;if(o){let dx=o.x-a.x,dz=o.z-a.z,f=.29*min(1,97/hypot(dx,dz));b.style=css+`left:${X+31+(dx*c-dz*s)*f}px;top:${Y+31+(dx*s+dz*c)*f}px;width:5px;height:5px;background:#8cffad;border-radius:50%;box-shadow:0 0 6px lime`}})
 tach.text='RPM';tach.style=css+`left:${X+78}px;top:${Y}px;width:66px;height:66px;border-radius:50%;border:3px solid #bbb;background:radial-gradient(#10171c 56%,transparent 57%),repeating-conic-gradient(#ffd 0deg 2deg,#15181a 3deg 15deg);line-height:88px;font-size:9px;pointer-events:none;`;needle.style=css+`left:${X+110}px;top:${Y+8}px;width:2px;height:25px;background:coral;transform-origin:bottom;transform:rotate(${min(130,-130+(t.crankRPM||840)*.04)}deg)`
}
