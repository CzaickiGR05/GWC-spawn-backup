import {promptKey,cueGlass as actionGlass} from './interactGlass'
import {standX,breakRoom} from './afterHours'
import {smokedPanel} from './colliderUI'
import {sound} from 'lib/sound'
let context,bank={},master
function tone(type,n,gain){
 if(!context){context=new AudioContext();master=context.createGain();master.gain.value=.55;master.connect(context.destination)}
 let ctx=context;ctx.resume();let id=type*10+n,dt=1/ctx.sampleRate
 if(!bank[id]){
  let kit=type===4,bass=type===2,ac=type===0||type===5,piano=type===3,elec=!kit&&!bass&&!ac&&!piano
  let len=kit?[.55,.44,.23,1.25][n]:piano?3.32:2.13,buf=ctx.createBuffer(1,Math.floor(len/dt),ctx.sampleRate),data=buf.getChannelData(0),rnd=231+n*756
  const noise=()=>((rnd=(rnd*16807)%2147483647)/1073741824)-1,tau=2*Math.PI
  let f=110*2**([0,3,7,10][n]/12)*(bass?.5:piano?2:1),prev=0,slow=0
  if(kit){for(let j=0;j<data.length;j++){
   let t=j*dt,r=noise(),h=r-prev;prev=r;slow+=.33*(r-slow)
   let s=n===0?Math.sin(tau*(48*t+2.8*(1-Math.exp(-t*55))))*Math.exp(-9*t)*1.05+r*.12*Math.exp(-210*t):n===1?Math.sin(tau*185*t)*.45*Math.exp(-25*t)+(r-slow)*Math.exp(-12*t):h*.25*Math.exp(-t*(n===2?35:4))
   data[j]=s*Math.min(1,t*2700)
  }}else if(piano){for(let j=0;j<data.length;j++){let t=j*dt,q=tau*f*t
   let a=(Math.sin(q)+.34*Math.sin(q*1.0031))*.39*Math.exp(-1.34*t)+.21*Math.sin(q*2.00045)*Math.exp(-1.78*t)+.116*Math.sin(q*3.0019)*Math.exp(-2.32*t)+(.113*Math.sin(q*4.006)+.06*Math.sin(q*6.014)+noise()*.054)*Math.exp(-21*t)
   data[j]=Math.min(1,t*375)*a
  }}else{
   let freqs=ac?[f,f*1.4983,2*f]:elec?[f,f*2.003]:[f];for(let [u,hz] of freqs.entries()){
    let period=1/(hz*dt),delay=Math.floor(period),frac=period-delay,offset=Math.floor(u*.019/dt),ring=new Float32Array(delay);let last=0
    for(let j=0;j<delay;j++)ring[j]=.44*noise()+.32*Math.sin(j*tau/delay)+.09*Math.sin(2*j*tau/delay)
    for(let j=offset;j<data.length;j++){
     let t=(j-offset)*dt,i=(j-offset)%delay,v=ring[i],mix=v*(1-frac)+frac*last;last=v;ring[i]=mix*(bass?.984:elec?.997:.994)
     slow+=(v-slow)*(bass?.069:elec?.21:.69);let out=elec?Math.tanh(slow*3.22)*.49:slow
     data[j]+=out*Math.min(1,t*660)*Math.exp(-t*.92)*(u===0?1.08:.57)
    }
   }
  }
  for(let i=1;i<Math.min(data.length,1401);i++)data[data.length-i]*=i/1400;bank[id]=buf
 }
 let player=ctx.createBufferSource(),vol=ctx.createGain();player.buffer=bank[id];vol.gain.value=gain;player.connect(vol);vol.connect(master);player.start()
}
const keyNames=['H','J','K','L'],bindings=['horn','siren','beacons','lamps'],drums=['KICK','SNARE','HAT','CRASH'],chords=['A','C','E','G'],instruments=['Acoustic guitar','Electric guitar','Bass guitar','Upright piano','Drum kit','Acoustic guitar','Electric guitar']
const peek=spawn({press:{},style:'display:none'})
const keys=keyNames.map(()=>spawn({press:{},style:'display:none'})),title=spawn({press:{},style:'display:none'}),panel=spawn({style:'display:none',children:[title,...keys,peek]})
let shoulder=0
let fitting=[],door,pane,angle=0,noteTime=-5,jamIdx=-1,active=-1,seq=0,repeatAt=0,lastAt=0
export function offstage(){panel.style='display:none';jamIdx=-1;fitting=[];door=null;pane=null;angle=0}
export function musicShop(add,block,lamp){
 offstage();let put=(x,y,z,data)=>add(x-165,y,z-47,data),solid=(x,z,w,h,d,y=0)=>block(x-165,y+h/2,z-47,w,h,d)
 for(let k of [0,1])put(0,0,0,{lastSale:k})
 door=put(-8.39,0,-.64,{lastSale:2,rotation:[0,0,0]});pane=put(-7.6,1.34,-.64,{saleGlass:true,size:[1.49,2.42,1],rotation:[0,0,0]})
 for(let [x,w] of [[-9.04,1.29],[1.41,16.39]]){put(x,1.58,-.654,{saleGlass:true,size:[w,3,1],rotation:[0,0,0]});solid(x,-.64,w,3.19,.14)}
 put(-9.64,1.58,-2.55,{saleGlass:true,size:[3.86,3,1],rotation:[0,-Math.PI/2,0]});solid(-9.64,-2.55,.18,3.15,3.85);solid(-7.59,-.64,1.59,.59,.16,2.55)
 for(let x of [-9.65,.85,9.46])solid(x,-.58,.72,3.14,.6);for(let x of [-9.56,.87,9.44])solid(x,1.48,.116,3.13,.116)
 solid(-9.88,-9.19,.35,5.32,9.61);solid(9.84,-7,.26,5.36,14);solid(-7.03,-13.91,5.94,5.39,.26);solid(3.91,-13.91,12.18,5.39,.26);breakRoom(put,solid,lamp);solid(0,-7,19.5,.061,13.36);solid(0,-7,20,.34,14,3.93);solid(0,-.23,20,2.21,.52,3.17);solid(-.75,.31,21.52,.31,3.16,3.12)
 for(let x of [6,-4])solid(x,x===6?-7:-10,2.36,1.16,2.28,4.27)
 for(let z of [-4.38,-6.37])for(let x of [-1.51,1.33])solid(x,z,1.98,1.21,.96)
 for(let row of [[-8.54,-9.22,1.77,1.12,2.11],[7,-6.76,1.91,1.16,1.53],[5.89,-6.99,.72,.6,.58],[7.39,-1.91,2.53,1.26,1.54],[-3.06,-1.48,2.49,.84,.75],[9.19,-7.98,.6,1.9,6.01],[-9.19,-6.14,.49,1.32,2.99],[3.94,-8.45,3.7,1.08,.98],[0,-10.98,3.68,1.13,.93],[-5.32,-7.43,1,.6,.38],[-5.32,-8.39,1.68,1.49,.76],[5.53,-11.14,2.29,1.32,1.69],[-6.816,-13.24,5.24,1.18,.68],[3.625,-13.24,11.51,1.18,.68]])solid(...row)
 function instrument(k,x,y,z){let item=put(x,y,z,{storeGear:k,rotation:[0,0,0]});fitting.push({item,k,x,z,y})}
 put(-4.12,.061,-8.06,{verdict:true});solid(-4.12,-8.06,.34,.38,.285,.061)
 instrument(3,-5.32,.061,-8.39);instrument(4,5.53,.09,-11.14)
 for(let j=-10;j<=10;j++)instrument([1,5,6,0,2][(j+10)%5],standX(j),1.49,-13.32)
 for(let x of [-6,0,6])for(let z of [-3,-7,-11])lamp(x-165,3.42,z-47,9.5,208)
 for(let x of [-8,-3,3,8]){lamp(x-165,2.68,-46.11,4.8,70);lamp(x-165,4.02,-45.5,5.7,71)}
 lamp(-170.3,2.27,-54.56,3.1,55);lamp(-162.8,2.57,-59,5.2,57)
}
function playHit(obj,i,time){obj.hit=time;obj.note=i;obj.ring=true}
export function audition(p,dt){let v=p.voyage,x=p.at.x+165,z=p.at.z+47,t=time.now,near=x>-13&&x<13&&z<5&&z>-17&&p.at.y<8
 if(!door)return 0
 p.shopSide=0;p.binRead=false
 let open=near&&Math.hypot(x+7.6,z+.64)<2.12
 if(!open)for(let guest of having('player','at'))if(guest!==p&&guest.at.space===13&&guest.at.y<8&&Math.hypot(guest.at.x+172.6,guest.at.z+47.64)<1.84)open=true
 let a=angle;angle=Math.min(1,Math.max(0,a+dt*(open?4.21:-2.49)));if(angle!==a){let r=angle*angle*(3-2*angle)*1.59;door.rotation.y=pane.rotation.y=r;pane.at.x=-173.39+.79*Math.cos(r);pane.at.z=-47.64-.79*Math.sin(r);if(near&&a===0)sound('cdn/sfx-metal-latch-click.mp3',null,{gain:.29,rate:1.61})}
 let pick=-1,best=10,ok=near&&z<-.74&&p.at.y<7&&v.mode===3&&!v.seat&&!p.vuPlacement&&!p.showroom
 for(let [i,obj] of fitting.entries()){
  let {item,k,x:X,z:Z,y}=obj
  if(obj.ring){let u=t-obj.hit,f=Math.exp(-7*u)*Math.sin(u*24);if(k===3)item.at.y=4+y-.012*f;else if(k===4)item.rotation.z=.019*f;else item.rotation.z=.106*f;if(u>1){item.rotation.z=0;item.at.y=4+y;obj.ring=false}}
  if(!ok)continue
  if(i>=2&&(z< -13.51||Math.abs(x+3.12)<.98))continue
  let d=Math.hypot(x-X,z-Z);if(d<(i===0?2.31:i===1?2.07:1.96)&&d<best){pick=i;best=d}
 }
 for(let friend of having('player','jam','at')){if(friend===p)continue;let j=friend.jam;if(!j.beat||friend.heardJam===j.beat)continue;friend.heardJam=j.beat;if(friend.at.space!==13||t-j.when>.6||!near)continue;let item=fitting[j.station];if(!item)continue;let d=Math.hypot(x-item.x,z-item.z);if(d<18){tone(j.which,j.note,.63/(1+d*.13));playHit(item,j.note,t)}}
 if(pick!==jamIdx){seq=0;jamIdx=pick;active=-1;repeatAt=0}
 shoulder+=((pick===0||pick===1?1:pick>=2?.55:0)-shoulder)*(1-Math.exp(-dt*7));if(near)p.shopSide=shoulder
 if(pick<0){panel.style='display:none';return near&&t-noteTime<2?.74:0}
 let obj=fitting[pick],k=obj.k,isKit=k===4,notes=isKit?drums:chords
 let w=Math.min(374,canvas.width-30,pointer.touch&&canvas.height<500?canvas.width-310:374),small=w<326
 panel.style=`position:absolute;bottom:${pointer.touch?(canvas.height<500?33:47):13}%;left:50%;transform:translateX(-50%);display:grid;grid-template-columns:repeat(4,1fr);gap:5px;width:${w}px;padding:8px;z-index:15;`+smokedPanel
 title.style=`grid-column:1/5;color:#f6ecd9;text-align:center;font:700 ${small?11:13}px Arial;padding:11px 0 12px;letter-spacing:.3px;`;title.text=instruments[k]+'   ·   '+(pointer.touch?'Hold': 'Hold '+promptKey(v))+(isKit?' for beat':' for riff')
 let nearby=pick===0&&Math.hypot(x+4.12,z+8.06)<1.69
 peek.style=nearby?'grid-column:1/5;text-align:center;border-top:1px solid #d8e8df33;padding:9px 0 3px;color:#d7ebac;font:700 12px Arial':'display:none'
 peek.text=(pointer.touch?'Hold':v.padCheck.label?'Hold ↓':'Hold I')+'   ·   Look inside bin'
 if(nearby&&(p.jam?.peek.held||peek.press.held)){
  p.binRead=true;panel.style+=';opacity:0;';return .6
 }
 let hit=-1;for(let i=0;i<4;i++)if(keys[i].press.pressed||v[bindings[i]].pressed)hit=i
 if(hit<0&&(v.use.pressed||title.press.pressed||(v.use.held||title.press.held)&&repeatAt<=t)){hit=(isKit?[0,2,1,2,0,0,1,3]:k===3?[0,2,1,2,3,2,1,2]:[0,0,2,3,1,1,3,2])[seq++%8]}
 if(hit>=0&&t-lastAt>.045){tone(k,hit,1);active=hit;lastAt=noteTime=t;repeatAt=t+(isKit?.226:k===3?.271:.392);playHit(obj,hit,t);let j=p.jam;if(j){j.when=t;j.which=k;j.station=pick;j.note=hit;j.beat=j.beat%65535+1}}
 for(let [i,key] of keys.entries()){let lit=i===active&&t-noteTime<.19;key.text=(pointer.touch?'':(v[bindings[i]].label||'')+'  ·  ')+notes[i];key.style=`background:${lit?'#8ff0e3':'#152632'};color:${lit?'#102023':'#dbfaf9'};border:1px solid #8fc5bf77;border-radius:5px;text-align:center;font:800 ${small?10:12}px/36px Arial;transform:translateY(${lit?2:0}px)`}
 return t-noteTime<2?1:.5
}
