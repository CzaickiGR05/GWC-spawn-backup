export function runner(at,r,skin){let o=spawn({at,rotation:[0,r,0],fitting:true,passable:true});o.subject=true;o.cut007=skin?.slot||1;o.bits=[];return o}
function pose(o,p,d){let n=0,j=p?.lab||{},t=time.now,m=p?.motion.move,b=p?.voyage.seat,e=j.em>t?j.sign:-1,speed=b?0:Math.min(1,Math.hypot(m?.x||0,m?.z||0)/5),k=p&&mainCamera?mainCamera.rotation.x:0,f=Math.max(0,(j.flash||0)-t)*6,h=Math.sin(8*Math.max(0,(j.bash||0)-t)),l=Math.max(0,(j.land||0)-t)*2
function put(i,parent,x,y,z,a=0,r=0,c=0){let q=o.bits[n]??=spawn({ceramic:i,at:[parent,x,y,z],rotation:[a,r,c],passable:true});n++;q.ceramic=i;q.at=[parent,x,y,z];q.rotation=[a,r,c];return q}
const S=Math.sin,C=Math.cos,clamp=x=>Math.max(-1,Math.min(1,x)),smooth=(key,target,rate)=>o[key]=(o[key]||0)+(target-(o[key]||0))*(1-Math.exp(-d*rate))
const pace=b?0:Math.hypot(m?.x||0,m?.z||0),yaw=p?.rotation.y||0,run=smooth('stride',Math.min(1,pace/4.6),16),air=smooth('aloft',m?.airborne&&!b?1:0,15),weight=run*(1-air),flex=p?.walk.runFlex.value||1
const forward=smooth('direction',(-(m?.x||0)*S(yaw)-(m?.z||0)*C(yaw))/Math.max(.1,pace),19),side=smooth('drift',((m?.x||0)*C(yaw)-(m?.z||0)*S(yaw))/Math.max(.1,pace),19)
const turn=smooth('bank',clamp(S(yaw-(o.prevYaw??yaw))/Math.max(.001,d)*.24),9);o.prevYaw=yaw
const phase=o.strideTime=((o.strideTime||0)+d*Math.min(2.13,pace/(1.14+.36*pace))*(1-air))%1,A=phase*6.283185,beat=C(2*A-1.84),swing=C(A)*weight*flex,lean=run*(.145+.046*Math.min(1,pace/7))*forward*flex
const roll=(turn*.105-side*.115)*run+.036*S(A+.62)*weight*flex,twist=-.128*swing*forward,down=.018+.034*beat
let hip=put(1,o,.021*S(A+.64)*weight,b?.84:.797-down*weight+.005*S(t*3)-.145*l,0,-lean-.29*l+.025*beat*weight,h*.45+twist,roll)
let head=put(2,hip,0,.596,-.012,k*.26+lean*.84-.02*beat*weight,e===2?.28*S(t*8):.096*S(t)*(1-run)-twist*.88,-roll*.76)
put(3,head,0,0,0).size.y=Math.min(1,.07+Math.abs((t%4)-2)*14)
put(4,head,0,.045,.103,-.49*run+.17*S(2*A-1)*weight+.09*S(t*5),0,.22*swing+.31*turn*run)
// Contact, loading, push-off, heel recovery and knee drive. Periodic cubic interpolation.
function cycle(v,u){let x=u*v.length,i=Math.floor(x),r=x-i,N=v.length,a=v[(i+N-1)%N],b=v[i],c=v[(i+1)%N],e=v[(i+2)%N];return b+.5*r*(c-a+r*(2*a-5*b+4*c-e+r*(3*(b-c)+e-a)))}
// Keep the rear cuff at the elbow and solve the opposite arm to a fixed palm seat.
const pitch=Math.max(-1.12,Math.min(1.15,k*.88+.13*f+lean*.81-.115-.052*run+.028*swing)),gunYaw=.115-twist*.65,cp=C(pitch),sp=S(pitch),cy=C(gunYaw),sy=S(gunYaw)
const raise=.73+pitch*.65+.065*swing+.12*h,elbow=[.203+.012*run,.407-.26*C(raise),-.26*S(raise)+.026*f]
function grip(x,y,z){let w=sp*y+cp*(z-.188);return [elbow[0]+cy*x+sy*w,elbow[1]+cp*y-sp*(z-.188),elbow[2]+cy*w-sy*x]}
function bone(id,a,b,len){let x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],L=Math.hypot(x,y,z),q=put(id,hip,...a,Math.atan2(-z,-y),0,Math.atan2(x,Math.hypot(y,z)));q.size=[1,L/len,1];return q}
for(let s of [-1,1]){
 let u=(phase+(s<0?.5:0))%1,reach=cycle([.32,.09,-.21,-.49,-.59,-.47,-.16,.19,.51,.61,.54,.43],u),bend=cycle([.39,.59,.61,.42,.58,1.04,1.48,1.69,1.64,1.28,.84,.48],u)
 let knee=.1*(1-weight)+bend*weight*(.76+.24*flex),push=reach*weight*(.81+.19*flex)
 put(5,hip,.033*s,.01,-.163,.13*swing+.2*beat*weight-.21*run,0,.28*s+.12*S(A-.5)*weight)
 let leg=put(8,hip,s*.089,0,.019*s*swing*forward,b?1.45:lean+.5*knee+push*forward+.9*l+air*(.49+.28*s)+(j.combo===2&&s>0?h*1.68:0),-twist,push*side-roll*.8)
 put(9,leg,0,-.383,0,b?-1.26:-knee-1.4*l-air*(.74+.26*s))
 if(b){let arm=put(6,hip,s*.178,.407,0,1,0,s*.12);arm.size=[1,1,1];put(7,arm,0,-.261,0,.44,0,-s*.19).size=[1,1,1]}
 else if(s>0){bone(6,[.178,.407,0],elbow,.265);bone(12,elbow,grip(0,0,-.07),.254)}
 else{
   let a=[-.178,.407,0],w=grip(-.082,-.107,-.022),v=w.map((x,i)=>x-a[i]),L=Math.hypot(...v),u=v.map(x=>x/L),pole=[-.5,-1,.28],dot=u.reduce((n,x,i)=>n+x*pole[i],0),axis=pole.map((x,i)=>x-u[i]*dot),bend=Math.sqrt(Math.max(.0006,.265**2-(L*.5)**2))/Math.hypot(...axis),joint=a.map((x,i)=>x+v[i]*.5+axis[i]*bend)
   bone(6,a,joint,.265);bone(12,joint,w,.254)
 }
}
let gun=put(10,hip,...grip(0,0,0),pitch,gunYaw,0);gun.size=b?[.001,.001,.001]:[1,1,1];put(j.orange?15:14,gun,0,0,0);for(let a of [0,2.094,4.189])put(11,gun,-.078*Math.sin(a),.078*Math.cos(a),-.374,j.hold?.39:f*.31,0,a)}
export function step(d){for(let o of having('fitting'))if(o.subject&&!o.live)pose(o,null,d);for(let p of having('voyage','walk')){let o=p.testRig;if(p.voyage.hero!==41||!p.voyage.inGame||p.crossing){if(o){for(let k of o.bits)destroy(k);destroy(o);p.testRig=null}continue}if(!o){o=p.testRig=runner([p,0,-.9,0],0);o.live=true}pose(o,p,d)}}
