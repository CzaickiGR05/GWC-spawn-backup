// Horizontal arclength. The front station faces east; turn north on the lift.
const {sin,cos,PI,atan2,hypot}=Math,R=10,A=17+PI*R,B=A+54,C=B+PI*R
export const lap=C+37
function ramp(t){return .5-.5*cos(PI*Math.max(0,Math.min(1,t)))}
function bend(t){return ramp(t/7)*ramp((PI*R-t)/7)}
export function point(s){s=(s+lap)%lap
 let x,z,bank=0
 if(s<17){x=52+s;z=-12}
 else if(s<A){let t=(s-17)/R;x=69+R*sin(t);z=-22+R*cos(t);bank=.19*bend(s-17)}
 else if(s<B){x=69-(s-A);z=-32}
 else if(s<C){let t=(s-B)/R;x=15-R*sin(t);z=-22-R*cos(t);bank=.61*bend(s-B)}
 else{x=15+s-C;z=-12}
 let y=8.1+25*ramp((s-5)/44)-22*ramp((s-49)/32)+7*ramp((s-81)/21)-10*ramp((s-C)/20)
 return [x,y,z,bank]}
export function pose(s){let [x,y,z,b]=point(s),a=point(s-.18),c=point(s+.18),dx=c[0]-a[0],dy=c[1]-a[1],dz=c[2]-a[2];return {x,y,z,b,yaw:atan2(-dx,-dz),pitch:atan2(dy,hypot(dx,dz))}}
export function platform(B){for(let s=4;s<lap-5;s+=5){let [x,y,z]=point(s);if(y>8.4){B(x,7,z,.76,y-7-.4,.76,17);B(x,7,z,1.45,.66,1.45,25);B(x,y-1,z,1.18,.53,1.18,8)}}
 B(52,7,-8.8,10,1.18,4.1,2);B(52,7,-6.2,10,.63,1.1,5)
 for(let x of [47.4,56.6]){B(x,8,-7,.6,4,.6,9);B(x,11,-7,.81,.8,.81,15);B(x,8,-9,.4,1,3,9)}
 for(let i=-5;i<=5;i++)B(52+i,12,-8.4,1,.46,4,i%2?16:8)
 for(let i=-3;i<=3;i++){B(52+i*.5,10.6+Math.abs(i)*.35,-6.52,.5,.44,.42,21);B(52+i*.52,7.16,-3+Math.abs(i)*.5,.5,.05,.5,21)}
}
