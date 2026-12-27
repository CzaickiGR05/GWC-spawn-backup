import {submerged} from 'lib/water'
import {sound} from './heroMix'
import {ringWash} from './wash'
export const schema={power:'f32',quiet:'bool',age:'f32'},vertexCount=6,instances=520,bounds=28,pointerEvents='none'
export function step(t,dt){let e=t.waterEntry;if(!t.startedSplash){t.startedSplash=true;let s=e.power,a=t.at;ringWash(a,s);if(!e.quiet)sound(s<.42?'cdn/sfx-sharp-single-small-plunk-splash.mp3':s<.64?'cdn/sfx-water-splash.mp3':s<1.65?'cdn/sfx-startled-heavy-sea-splash.mp3':'cdn/sfx-huge-ocean-splash.mp3',[a.space,a.x,a.y,a.z],{gain:Math.min(1.25,.28+.38*s),rate:1.28-.17*s})}e.age=1.95-(t.ends-time.now)}
export function waterMove(p,dt,move){
 let m=p.motion.move,a=p.at,h=p.size.y,t=time.now,vy=m.vy,old=m.y,depth=submerged(a.space,a.x,a.y,a.z),air=m.airborne
 if(air&&vy<0&&depth<0){p.dropTop=Math.max(p.dropTop??-Infinity,a.y)}else if(!air||vy>=0)p.dropTop=null
 let q=p.dip;if(!q&&m.swims&&depth>.17&&p.voyage.hero!==17)q=p.dip={space:a.space,start:t,duration:0,speed:6}
 if(q&&(a.space!==q.space||t-q.start>3||vy>2&&!m.swims||depth<0||p.voyage.hero===17))q=p.dip=null
 if(q&&m.swims){let elapsed=t-q.start,down=elapsed<q.duration,sub=depth
 m.y=down?-q.speed*(1-elapsed/q.duration):Math.min(.45+Math.max(0,elapsed-q.duration)*16,q.speed*.62,Math.max(0,sub*5.2))
 if(!down&&sub<.035){m.y=0;p.dip=null}}
 let x=p.strokeX??a.x,z=p.strokeZ??a.z;p.strokeX=a.x;p.strokeZ=a.z
 if(q&&m.swims)p.waterDrive=true;else if(p.waterDrive){m.y=0;p.waterDrive=false}
 if(p.voyage.hero===20&&m.swims){
  // Pull up with held jump, otherwise fight the drag with forward strokes.
  const push=p.walk.jump.held||p.touchWing,stroke=Math.min(1,Math.hypot(m.x,m.z)/1.5)
  m.y=push?2.25:Math.max(-2.65,Math.min(1.12,1.7*(depth-2.08+stroke*1.72)))
  p.waterDrive=true;p.dip=null
 }
 if(p.voyage.story===21&&m.swims){let s=p.inquiry;m.y=p.dark?.hook?Math.max(-9,Math.min(13,p.dark.hook[2]-a.y)):p.walk.jump.held||p.touchWing?4.4:s?.sink?-3.85:Math.max(-1,Math.min(1,(depth-.24)*2.8));p.waterDrive=true;p.dip=null}
 move(p,dt)
 if((p.voyage.hero!==17||!m.swims||(!p.jLeap&&p.jOnBed))&&(m.swims||submerged(a.space,a.x,a.y-h*.5,a.z)>.015)&&!m.airborne&&!p.deck&&!p.voyage.seat){let swim=m.swims&&p.voyage.hero!==17,d=Math.hypot(a.x-x,a.z-z);if(d>.12*dt&&d<1.5){p.stroke=(p.stroke??0)-d;if(p.stroke<=0&&t>(p.nextStroke??0)){p.stroke=swim?1.35:.8;p.nextStroke=t+(swim?.39:.25);p.paddle=!p.paddle;sound(swim?"cdn/sfx-water-splash.mp3":"cdn/sfx-short-footstep-splash-in-surf.mp3",p,{gain:(swim?1:p.walk.footsteps.value)*Math.min(.66,.22+.04*d/dt+.045*h),rate:(p.paddle?1.23:1.08)*Math.sqrt(1.8/h)});ringWash(a,swim?.15:.07)}}}
 if(!air||vy> -1.5||p.voyage.seat||p.deck||t<(p.nextSplash??0))return
 let wet=submerged(a.space,a.x,a.y,a.z)
 if(!(wet>0)||depth>0&&!m.swims)return
 let top=a.y+wet,fall=Math.max(0,(p.dropTop??top)-top),mass=Math.sqrt(p.size.x*h/1.08),energy=Math.min(42,Math.max(-vy,Math.sqrt(19.6*fall)))
 let s=Math.min(3.6,mass*(.22+.075*energy)),duration=.24+.095*s
 p.nextSplash=t+.55;p.dropTop=null
 spawn({at:[a.space,a.x,top,a.z],passable:true,'water/wake':{wide:s*1.4},waterEntry:{power:s},ends:t+1.95})
 if(p.voyage.hero!==17)p.dip={space:a.space,start:t,duration,speed:Math.min(16,energy*.67+mass)}
}
export const shader=`struct VertexOutput{at:vec3f,uv:vec2f,col:vec3f}
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{
 let s=waterEntry_power(k);let n=hash(i,214u);let a=n.x*6.283185;let dir=vec3f(cos(a),0.,sin(a));let t=waterEntry_age(k)-n.w*.085;
 let power=sqrt(s);let crown=i<230u;let thrust=power*select(2.9+5.2*n.z,(4.+1.5*sin(7.*a)+n.z)*n.y,crown);let rise=t*(thrust-6.6*t);let radius=.32*power+t*power*select(.55+3.7*n.y,2.4+.55*sin(5.*a)+.6*n.z,crown);
 let scale=power*select(.012+.048*n.w,.033+.067*n.w,crown)*(1.-smoothstep(.12,1.32,t));
 let extent=select(0.,scale,t>0.&&rise>-.035&&f32(i%230u)<min(230.,24.+115.*s));
 let pos=dir*radius+vec3f(0.,rise+.05,0.)+(camera.right*v.at.x+camera.up*v.at.y*select(1.65,2.3,crown))*extent;
 return VertexOutput(toWorld(pos,k),v.at.xy,select(vec3f(.63,.85,.96),vec3f(.2,.34,.44),camera.space==9u)*(.45+.65*n.z));}
fn keep(c:VertexOutput)->bool{let r=dot(c.uv,c.uv);return r<.24&&hash(u32(c.pixel.x),u32(c.pixel.y)).x>smoothstep(.01,.245,r)*.94;}
fn fragment(c:VertexOutput)->vec4f{return vec4f(c.col*(.87+c.uv.y*.52),1.);}`

export function surfaceSwap(p,from,to){
 if(from!==17||to===17)return
 const a=p.at,m=p.motion.move,d=submerged(a.space,a.x,a.y,a.z)
 if(!(d>0))return
 a.y+=d
 m.x=m.z=m.y=m.vy=0;m.airborne=false;m.swims=true
 p.jLeap=p.dip=p.dropTop=null;p.jOnBed=p.sunkWalk=p.waterDrive=false
 p.strokeX=a.x;p.strokeZ=a.z
}
