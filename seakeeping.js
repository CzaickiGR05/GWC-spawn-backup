import {logWash} from './wash'
import {level} from 'lib/water'
import {sound} from './heroMix'
export const schema={swell:'range'}
const tune=spawn({seakeeping:{swell:{value:1,min:.4,max:1.65}}})
const {sin,cos,abs,min,max,exp}=Math
export function floatHull(t,dt,v,yaw,l,w){
 let b=t.at,r=t.rotation,c=cos(r.y),s=sin(r.y),m=abs(v),f=t.hydro||(t.hydro={up:0,pitch:0,bank:0,last:v,wash:0,acc:0})
 let bow=0,stern=0,port=0,star=0
 for(let i of [-1,1])for(let j of [-1,0,1]){
 let x=w*i*(j<0?.49:.77),z=l*j*.76,y=level(b.space,b.x+x*c+z*s,b.z+z*c-x*s)
 if(!(y>-3&&y<.1))y=-1.35
 if(j<0)bow+=y*.5;if(j>0)stern+=y*.5;if(i<0)port+=y/3;else star+=y/3
 }
 let gain=tune.seakeeping.swell.value,run=min(1,m/12),height=-1.35+((port+star)*.5+1.35)*gain+.084*run*run
 f.acc+=(max(-6,min(6,(v-f.last)/max(.001,dt)))-f.acc)*(1-exp(-dt*4));f.last=v
 let trim=Math.atan2(bow-stern,l*1.52)*gain+run*.048+f.acc*.009
 let heel=Math.atan2(star-port,w*1.35)*gain+max(-.23,min(.23,-yaw*v*.038))
 let n=Math.ceil(dt*100),d=dt/n
 for(let k=0;k<n;k++){
 f.up+=((height-b.y)*32-6.1*f.up)*d;b.y+=d*f.up
 f.pitch+=((trim-r.x)*24-5.6*f.pitch)*d;r.x+=d*f.pitch
 f.bank+=((heel-r.z)*15-3.6*f.bank)*d;r.z+=d*f.bank
 }
 t.pace=m;logWash(t,v,yaw,w,l)
 if(m<1.2||time.now<f.wash)return
 f.wash=time.now+.065
 for(let i of [-1,0,1]){
 let x=i*w*.65,z=(i?-.63:.93)*l*Math.sign(v),X=b.x+x*c+z*s,Z=b.z+z*c-x*s,Y=level(b.space,X,Z)
 if(!(Y>-3&&Y<0))continue
 spawn({at:[b.space,X,Y+.1,Z],passable:true,'water/wake':{wide:(i?.38:.85)*(.41+run)},strikeFX:{shape:2,speed:[0,-1.45,0],life:.28},ends:time.now+.28})
 if(i&&run>.3)for(let j=0;j<5;j++){
 let q=i*run*(1.6+Math.random()*2),h=run*(.68+Math.random()*2.15),u=.29*v
 spawn({at:[b.space,X,Y+.06,Z],passable:true,size:[.018,.046,.019],color:[.94,.022,221],strikeFX:{shape:4,life:.56,speed:[q*c-u*s,h,-q*s-u*c]},ends:time.now+.56})
 }
 }
 if(run>.45&&time.now>(f.slap||0)&&f.up<-.12){sound('cdn/sfx-short-footstep-splash-in-surf.mp3',t,{gain:.32*run,rate:.56});f.slap=time.now+1.2}
}
