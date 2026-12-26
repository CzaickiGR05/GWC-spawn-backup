import {zones,sat,S,C} from './batter'
export const P=(x,y,z)=>[19,x,y,z],down=P(0,-24,0),face=(x,z)=>Math.atan2(-x,-z)
export function setup(s,add){function item(a){return add({...a,at:down,rotation:[0,0,0],size:[1,1,1],passable:true})}
 let part=redline=>item({redline}),bit=huntBits=>item({huntBits}),fx=mode=>item({huntSpray:{mode,power:0,age:0}})
 s.parts=[0,1,2,4,5,7].map(part);s.fish=item({whiteDeath:0});s.barrels=[8,8,8].map(part);s.rope=[0,0,0].map(bit);s.trace=bit(3);s.tangle=bit(2);s.spear=bit(4);s.rubble=Array.from({length:10},(_,i)=>bit(5+i%2));s.wash=[0,0,0,4,1,2,5,6,4].map(fx);s.blaze=zones.map(()=>add({huntSpray:{mode:3},passable:true,rotation:[0,0,0],at:down,color:[.72,.22,45],'light/lamp':{range:4,castShadow:false,intensity:0},'fx/emit':{fire:0,smoke:0,push:[.5,1.4,1.1]}}))}
function ray(o,a,b,w=1){let x=b[1]-a[1],y=b[2]-a[2],z=b[3]-a[3];o.at=a;o.rotation=[Math.atan2(y,Math.hypot(x,z)),face(x,z),0];o.size=[w,w,Math.hypot(x,y,z)]}
function plume(o,at,t,p=1){o.at=p>.01?at:down;o.huntSpray.age=t;o.huntSpray.power=p}
export function squall(s,at,dt){let {t,pitch,roll,y,wash:W,parts:O,sx:x,sy:h,sz:z,yaw:a}=s,intro=s.stage==='intro',end=s.stage==='out',rot=[pitch,0,roll];for(let o of O){o.at=P(0,y,0);o.rotation=rot}
 if(!intro&&!end&&s.z<1.5)O[1].at=down
 O[2].redline=s.broken?3:2;O[4].redline=s.crack?6:5;if(!end||s.age<3)O[5].at=down
 if(s.chair){O[3].at=at(-.85,0,.48);O[3].rotation=[pitch+.07,-.09,roll+.56]}
 s.fish.at=P(x,h,z);s.fish.whiteDeath=s.mouth?1:0;s.fish.rotation=[s.mouth?.14:0,a,.065*S(t*3)]
 for(let i=0;i<3;i++){let d=i-1,r=4.8+i*1.25,xx=x+S(a)*r+d*C(a)*1.57,zz=z+C(a)*r-d*S(a)*1.57
 if(intro){xx=-.45+d*1.65+t*.15;zz=8+i*1.19+.51*S(t)}
 let yy=.19+.22*S(2.3*t+i)-(intro?2*sat(1.65+i*.75-t):0);let o=s.barrels[i];o.at=P(xx,yy,zz);o.rotation=[.25*S(3*t+i),a+.11*C(t+i),.19*C(i+t)];ray(s.rope[i],o.at,P(x,h+.34,z));}
 let q=s.pin;s.tangle.at=q?at(q.x,q.z):down;s.tangle.rotation=rot
 plume(W[0],at(-2,-3),t);plume(W[1],at(2,-3),t+.5);plume(W[2],P(x,h+.63,z),t,s.attacking?1:.54);plume(W[3],at(0,5),t,sat(1-(t-s.slam)*.48));plume(W[4],at(.02,1.7),t,s.beat===2?(end?.42:s.aiming?.26:.72):s.beat?.4:s.spark?.22:.085);plume(W[5],at(s.x,s.z,1.18),t,s.gas>=0?1:0);W[5].rotation=[-.66,s.heading,0];let elapsed=t-s.shot
 if(elapsed<(s.projectile?.081:.36)&&s.tracer){let [X,H,Z]=s.tracer,from=at(s.x,s.z,1.38),to=P(X,H,Z),r=sat(elapsed/.32);ray(s.trace,from,to);if(!s.projectile){s.trace.size.z*=r;plume(W[6],P(from[1]+(X-from[1])*r,from[2]+(H-from[2])*r,from[3]+(Z-from[3])*r),t,1);W[6].rotation=[0,s.heading+Math.PI,0]}}else{s.trace.at=down;W[6].at=down}
 plume(W[7],at(1,-1.28,1.2),t,sat(1-(t-s.smash)*2.5));plume(W[8],P(x,h+.8,z),t,s.done?sat(1-(t-s.peel)*.52):s.stunned>t?.76:0)
 for(let [i,o] of s.blaze.entries()){let k=Math.sqrt(s.fires[i]);plume(o,at(...zones[i].slice(0,2)),t+.3*i,k);o.light.lamp.intensity=k*(7+S(t*21));o.fx.emit.fire=k*.65;o.fx.emit.smoke=k*.28}
 for(let [i,o] of s.rubble.entries()){let r=t-s.smash;if(r<0||r>5){o.at=down;continue}let f=Math.min(1,r);o.at=at(1-f*(1+.6*C(i*41)),-1.3+f*S(i)*1.4,Math.max(.04,1.31+f*2-f*f*6));o.rotation=[f*9+i,roll,f*17]}
 let r=(t-s.spearAt)/1.24;if(r>=0&&r<1){let A=s.spearFrom,B=s.spearTo,tx=A[1]+r*(B[1]-A[1]),tz=A[3]+r*(B[3]-A[3]);s.spear.at=P(tx,A[2]*(1-r)+B[2]*r+S(r*Math.PI),tz);s.spear.rotation=[.05-r*.35,face(B[1]-tx,B[3]-tz),0]}else s.spear.at=down}
