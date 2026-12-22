import {fightStep} from './combat'
import {draw} from './pad'
export function duty(p,dt){let v=p.voyage,s=p.inquiry,a=p.at,open=v.mode===3&&['search','patrol','block'].includes(s.stage),f=draw(p,null,!open)||{}
if(!open)return
let cast=p.castTime,shot=p.shotAt,clock=p.lastSwing,charge=v.charge
fightStep(p,dt,{fire:!(v.lt.held&&v.rt.held&&v.charge>=100)&&v.fire.pressed||f.fire,reload:v.reload.pressed||f.reload,fight:v.fight.pressed||f.fight,trick:v.trick.pressed||f.trick,ultimate:v.ultimate.pressed||v.lt.held&&v.rt.held&&v.charge>=100||f.ultimate})
s.flare=p.castTime!==cast;let gun=p.shotAt!==shot,bat=p.lastSwing!==clock,boom=charge>=100&&v.charge===0
if(v.hp<=0)s.failure='Brody went down'
if(Math.hypot(a.x-(v.story===1?235:326),a.z-266)>110)s.failure='Abandoned the scene'
function note(text){if(!s.report){s.report=spawn({style:'position:absolute;left:50%;transform:translateX(-50%);top:25%;background:#601f18ed;color:#fff0d1;font:bold 15px Arial;padding:7px 12px;'});s.props.push(s.report)}s.report.text=text;s.hide=time.now+3}
if(s.report&&time.now>s.hide)s.report.text=''
if(s.flare)note(v.story===1?'Flare • evidence marked, bathers warned':'Flare • nearby families moving inland')
if(!gun&&!bat&&!boom)return
let c=mainCamera.at,r=mainCamera.rotation,h=-Math.sin(r.y),z=-Math.cos(r.y),b=Math.sin(r.x),u=Math.cos(r.x)
function hit(q,radius){if(!q)return false;let x=q.x-c.x,y=q.y-c.y,k=q.z-c.z,l=x*h*u+k*z*u+y*b;if(bat)return Math.hypot(q.x-a.x,q.z-a.z)<2.25&&(q.x-a.x)*h+(q.z-a.z)*z>0;if(boom)return Math.hypot(q.x-a.x-14*h,q.z-a.z-14*z)<6;return l>2&&l<85&&Math.hypot(x-l*h*u,k-l*z*u,y-l*b)<radius}
for(let o of [...(s.people||[]),s.person,s.retreat,s.stage==='patrol'?s.target:null,...near(p,50,'locals')])if(hit(o?.at,.85))s.failure='Civilian struck • relieved of duty'
if(v.story===1)for(let i=0;i<4;i++)if(!s.photos?.[i]&&hit(s.props[i]?.at,.7))s.failure=i===3?'Radio destroyed':'Evidence destroyed'
if(s.failure||bat)return
if(s.fish&&hit(s.fish.at,2.8)){s.repel=s.t+12;note('Shark driven off • 12 seconds');v.charge=Math.min(100,v.charge+20);return}
s.strikes=(s.strikes||0)+1;if(s.strikes>=3)s.failure='Reckless fire • badge suspended';else{note('Unsafe discharge '+s.strikes+'/3 • lost 20 seconds');if(v.story===1)s.left-=20;else s.deadline=(s.deadline||445)-20}
}
