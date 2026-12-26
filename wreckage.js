const S=Math.sin,C=Math.cos,PI=Math.PI
export const P=(x,y,z)=>[20,x,y,z],sat=(n,a=0,b=1)=>Math.max(a,Math.min(b,n)),mix=(a,b,f)=>a+(b-a)*f,E=x=>sat(x)**2*(3-2*sat(x)),face=(x,z)=>Math.atan2(-x,-z),blend=(a,b,k)=>P(...a.slice(1).map((v,i)=>mix(v,b[i+1],k))),down=P(0,-50,0)
export function fit(s,add){function item(a){return add({...a,at:down,rotation:[0,0,0],passable:true})}
 s.boat=[0,1,3,6].map(redline=>item({redline}));s.stays=item({stays:0});s.fish=item({whiteDeath:0});s.tank=item({lastGear:1});s.floats=[0,1,2].map(()=>item({redline:8}));s.lash=[0,1].map(()=>item({stays:2}));s.drift=Array.from({length:14},()=>item({stays:1}));s.glint=add({at:down,passable:true,color:[.92,.08,80],'light/lamp':{range:1.5,castShadow:false,intensity:8}})}
export function place(o,a,r){o.at=a;if(r)o.rotation=r}
export function mount(s){let {t,beat:b,age:u,h,water:w}=s,intro=s.stage==='intro',out=s.stage==='out',f=E(u/6),k=h/12
 let fall=intro?mix(.32,-.87,f):!b?-.87-w*.42:b===1?-1.29-2.11*k:-3.4-.92*sat(u/175)
 let tilt=intro?.05+.28*f:!b?.33+.07*w:b===1?.4+.19*k:.59+.085*sat(u/175)
 if(out){fall=s.depth-E(u/9)*6.6;tilt=s.dip+.53*E(u/10)}
 let pitch=s.pitch=tilt+.022*S(1.71*t)+.029*s.impact,roll=s.roll=(.06+.052*k)*C(t*1.16)+.028*S(2.35*t)+.21*s.impact*S(t*14),y=s.y=fall+.083*S(t*1.92)
 const A=s.A=(x,h,z)=>{let n=x*S(roll)+h*C(roll);return P(x*C(roll)-h*S(roll),y+n*C(pitch)-z*S(pitch),z*C(pitch)+n*S(pitch))}
 for(let o of [...s.boat,s.stays])place(o,A(0,0,0),[pitch,0,roll])
 if(!b&&!intro||intro&&u>10.96){place(s.boat[1],down);place(s.stays,down)}
 s.stern=A(0,.4,5.5)
 let bob=i=>.15+.11*S(t*1.93+i)
 for(let [i,o] of s.drift.entries()){let a=i*2.4,r=4.6+i*.81;place(o,P(S(a)*r,bob(i)-.11,2+r*C(a)),[.17*S(i+t),a+t*.06,.13*C(i+t)])}
 for(let [i,o] of s.floats.entries()){let a=out&&i<2?s.swim(i):P((i%2?1:-1)*(3.6+i+.36*C(t+i)),bob(i),-1.8+i*3+.82*S(.48*t+i));place(o,a,[.14*S(t+i),.09*C(i+t),.22*C(i+2*t)]);if(out&&i<2)place(s.lash[i],a)}
 if(out){place(s.fish,down);place(s.tank,down);place(s.glint,down);return}
 let [_,x,Y,z]=s.shark,a=s.yaw,l=s.lift
 s.mouth=P(x-3.04*S(a)*C(l),Y+3.04*S(l)-.2,z-3.04*C(a)*C(l));place(s.fish,s.shark,[l,a,.05*S(3*t)]);s.fish.whiteDeath=s.wide||b?1:0
 let loc,rot=[pitch,0,roll],slide=intro?E((u-5)/4):1
 if(b){loc=s.mouth;rot=[l,a,.16]}
 else if(s.air){let q=sat((t-s.air.time)/.8);loc=blend(s.air.from,s.air.ok?s.mouth:s.air.to,q);loc[2]+=3.4*S(q*PI);rot=[3*q,s.yaw,.6*S(PI*q)]}
 else if(!s.carry){loc=s.loose=A(.37-.56*slide,.23+.67*slide+.074*S(t*3),-1.65+1.67*slide);rot=[pitch+2.3*slide,-.44+.17*S(t),roll]}
 else loc=down
 place(s.tank,loc,rot);place(s.glint,P(loc[1],loc[2]+.27,loc[3]));s.glint.light.lamp.intensity=1.7+1.4*C(t*5)
}
export function rig(s){let k=s.h,A=s.A;if(k<2.69)return A(.7,k,-3.51);if(k<6){let f=(k-2.69)/3.31;return A(.7*(1-f),2.69+.5*f,-3.51+3.39*f)}return A(0,3.19+.987*(k-6),-.12+E((k-10.65)/1.35)*.76)}
export function shot(s,a,b,f,roll=0){let dx=b[1]-a[1],dy=b[2]-a[2],dz=b[3]-a[3],pitch=Math.atan2(dy,Math.hypot(dx,dz)),yaw=face(dx,dz),ratio=canvas.width/canvas.height
 let shake=.027*s.impact+.016*sat(1-s.fired*6);pitch+=shake*S(39*s.t);roll+=shake*C(34*s.t)
 s.cam={at:a,r:[pitch,yaw,roll],f};s.project=q=>{let x=q[1]-a[1],y=q[2]-a[2],z=q[3]-a[3],d=-x*S(yaw)-z*C(yaw),u=x*C(yaw)-z*S(yaw),v=y*C(pitch)-d*S(pitch),D=2*Math.max(.01,d*C(pitch)+y*S(pitch))*Math.tan(f/2);return {x:.5+(u*C(roll)+v*S(roll))/D/ratio,y:.5-(v*C(roll)-u*S(roll))/D,scale:1/D}}}
export function frame(s){let {stage:g,t,age:u,A,foot:a,beat:b,x,z,h,aim}=s,port=canvas.width<canvas.height,cam=(...args)=>shot(s,...args),plus=(a,x,h,z)=>P(a[1]+x,a[2]+h,a[3]+z)
 s.marker=null
 if(g==='intro'){
 if(u<4.9)return cam(P(14-u,4.7-.31*u,12+u),P(0,1.55,1.45),port?1.55:.96)
 if(u<8.6)return cam(A(.49,1.61,.42),A(-.1,1.13,-1.34),port?1.43:1.2,s.roll)
 if(u<11)return cam(P(-1.86,1.1,5.2),s.shark,1.03)
 let f=E((u-11)/3);return cam(blend(A(.2,1.97,.75),P(0,4.8,2.05),f),A(.04,.75,-1.23),1.2,s.roll*.3)}
 if(g==='out'){
 if(u<4.85)return cam(plus(s.blast,9+u,3.36+.4*u,-11),plus(s.blast,0,3.5,0),port?1.51:1.18)
 if(u<8.4)return cam(P(-7,2.8,1),P(1,.47,4.2),port?1.68:1.04)
 if(u<13)return cam(plus(s.swim(0),.03+.13*(u-8.4),1.38,-2.64+.12*(u-8.4)),plus(s.swim(0),.74,.33,.49),port?1.63:.8)
 return cam(plus(s.swim(0),1.1+.32*(u-13),1.5+.53*(u-13),4+.89*(u-13)),plus(s.swim(0),1.4,.67,-1.25),port?1.42:.98)}
 if(!b){if(aim){cam(plus(a,-.16,2.12,-1.41),P(5.4,.32,1.84),port?1.5:1.08,s.roll*.44);return}
 let q=sat((-z-1.4)/2);cam(P(x*.59,4.8+q,2.05-2.03*q),A(.07+.46*q,.75,-1.23-2.25*q),port?1.45:1.2,s.roll*.3);if(!s.carry)s.marker=s.project(s.loose);else if(z> -3)s.marker=s.project(A(.69,.76,-2.89));return}
 if(b===1){let k=E((h-1.8)/3.4),d=E((h-8)/4);cam(plus(a,3.58+1.32*k,1.86+1.49*k,-2.86+4.6*d),plus(a,0,1.21,0),port?1.56:1.22,s.roll*.51);return}
 let off=aim?1.22:1.54,back=aim?.54:2.24,base=plus(a,off,aim?1.67:2.06,-back),l=s.final?1:0
 cam(base,P(0,l?1.34:.35,l?14:21),aim?(l?port?1.05:.64:port?1.38:.86):port?1.5:1.19,s.roll*(s.focus?.08:.43))
}
