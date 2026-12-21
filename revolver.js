// Screen-space tracing of the supplied side view. Cosmetic only.
export function sidearm(g,open){
const steel=[.285,.032,255],rim=[.435,.028,249],dark=[.135,.012,260],brass=[.755,.117,83],wood=[.54,.124,53],walnut=[.38,.088,45],brown=[.45,.101,48]
g.save();g.scale(.000555,.000555,.000555);g.translate(0,290,225);g.roughness(.28);g.metalness(.72)
const P=(x,y,d)=>[d,-y,-x], tau=2*Math.PI
function bridge(a,b){for(let i=0;i<a.length;i++){let j=(i+1)%a.length;g.quad(a[i],a[j],b[j],b[i])}}
function disk(x,y,d,r,h,c,n=24){g.color(...c);let last;for(let [f,s] of [[0,1],[.75,1],[1,.78]]){let a=Array.from({length:n},(_,i)=>P(x+r*s*Math.cos(tau*i/n),y+r*s*Math.sin(tau*i/n),d+h*f));if(last)bridge(last,a);last=a}for(let i=0;i<n;i++)g.tri(P(x,y,d+h),last[i],last[(i+1)%n])}
function plate(coords,w,c,b=2){g.color(...c);let x=0,y=0;for(let v of coords){x+=v[0]/coords.length;y+=v[1]/coords.length}let prev;for(let [d,s] of [[-w,.95],[b-w,1],[w-b,1],[w,.95]]){let a=coords.map(([u,v])=>P(x+(u-x)*s,y+(v-y)*s,d));if(prev)bridge(prev,a);if(Math.abs(d)===w)for(let i=0;i<a.length;i++)g.tri(P(x,y,d),a[i],a[(i+1)%a.length]);prev=a}}
function tube(path,r,c,d=0){g.color(...c);let prev;for(let i=0;i<path.length;i++){let [x,y]=path[i],a=path[Math.max(i-1,0)],b=path[Math.min(i+1,path.length-1)],t=Math.atan2(b[1]-a[1],b[0]-a[0]);let ring=Array.from({length:10},(_,k)=>{let h=r*Math.cos(k*tau/10);return P(x-h*Math.sin(t),y+h*Math.cos(t),d+r*Math.sin(k*tau/10))});if(prev)bridge(prev,ring);prev=ring}}
function drum(x,y,len,r,c,d=0,flute=false){g.color(...c);let prev;for(let [u,f] of [[0,.01],[0,.93],[.035,1],[.26,1],[.36,1],[.45,1],[.97,1],[1,.94],[1,.01]]){let ring=Array.from({length:72},(_,i)=>{let a=tau*i/72,R=r*f*(1-(flute?.12:0)*Math.max(0,Math.cos(6*a))*Math.min(1,Math.max(0,(u-.26)*6)));return P(x+len*u,y+R*Math.sin(a),d+R*Math.cos(a))});if(prev)bridge(prev,ring);prev=ring}}
plate([[225,281],[269,273],[297,252],[311,232],[329,232],[330,316],[307,358],[271,343],[233,351]],20,steel)
plate([[300,311],[439,305],[435,344],[389,344],[361,333],[308,341]],19,steel)
plate([[310,230],[457,231],[457,244],[312,244]],17,steel)
plate([[411,233],[452,236],[437,319],[411,317]],23,steel)
plate([[305,219],[329,220],[357,232],[305,233]],13,dark)
plate([[446,232],[494,219],[503,219],[505,233]],6,dark)
plate([[488,222],[500,219],[500,224],[488,226]],7,[.59,.22,26],1)
drum(445,257,65,21,steel);drum(509,257,2,12,dark);drum(441,282,58,7,rim);drum(475,282,27,10,steel)
let offset=open?-58:0;drum(328,279,84,35,rim,offset,true);drum(322,279,8,31,steel,offset);for(let i=0;i<6;i++){let a=i*tau/6;drum(320,279+20*Math.sin(a),3,8,open?dark:brass,offset+20*Math.cos(a))}
if(open)tube([[423,310],[410,323],[373,317]],8,steel,-30)
tube([[302,346],[301,368],[304,380],[312,390],[325,395],[350,395],[369,390],[383,381],[389,370],[389,353],[383,341],[371,334]],4,steel)
tube([[347,331],[339,349],[338,357],[341,369],[349,380],[356,385]],4,[.5,.058,75]);tube([[295,275],[280,259],[274,251],[253,244]],5,[.49,.06,72]);tube([[229,430],[242,382],[253,364],[267,352],[287,351],[304,362]],10,dark)
for(let s of [-1,1]){disk(285,302,20,16,s*2,rim);disk(285,302,22*s,14,s*2,steel);for(let [x,y] of [[312,229],[369,325],[306,324]]){disk(x,y,19*s,5,s*3,rim);tube([[x-3,y-2],[x+3,y+2]],1,dark,22*s)}}
g.metalness(.02);g.roughness(.41);plate([[150,465],[161,417],[180,369],[211,329],[223,306],[229,282],[249,288],[266,306],[269,330],[265,347],[245,371],[234,406],[238,457],[227,469],[179,470]],29,wood,9)
plate([[158,457],[171,410],[190,368],[209,346],[235,365],[225,400],[224,457]],30,walnut,6)
for(let s of [-1,1]){for(let i=0;i<13;i++){let y=365+i*7,x=193-i*2.6;tube([[x,y],[224,y+5]],1.5,brown,s*30);tube([[x,y+5],[222,y]],.8,wood,s*30)}g.metalness(.55);disk(231,340,s*29,10,s*3,brass);disk(197,409,s*30,5,3*s,rim);g.metalness(.02)}g.restore()
}
