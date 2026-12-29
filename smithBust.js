const {cos,sin,sqrt,abs,max,min,exp,PI}=Math
const G=(x,y)=>exp(-x*x-y*y)
function profile(y){let rows=[[-126,0,0,83],[-124,24,13,78],[-118,40,36,62],[-109,56,53,48],[-94,72,71,30],[-77,80,82,17],[-55,83,91,9],[-30,88,98,3],[0,87,104,-2],[39,89,107,-5],[80,83,99,-6],[115,55,73,-7],[131,0,0,-5]];let i=1;while(i<rows.length-1&&rows[i][0]<y)i++;let a=rows[i-1],b=rows[i];return [1,2,3].map(j=>a[j]+(b[j]-a[j])*(y-a[0])/(b[0]-a[0]))}
function front(x,y,row=profile(y)){let [w,d,z]=row,X=abs(x),r=max(0,1-(X/max(.01,w))**2),f=(a,b,c,h)=>G((X-a)/c,(y-b)/h)
return z+d*sqrt(r)+r*(13*f(52,-23,29,21)+12*f(32,13,27,10)-9*f(35,0,24,8)+3*f(38,-9,22,4)-2*f(40,-14,20,2)+17*f(0,-17,12,29)+18*f(0,-37,15,15)+9*f(0,-43,10,8)+14*f(16,-41,10,8)-5*f(13,-46,6,3)+13*f(0,-65,49,27)-3*f(27-.44*(y+46),-61,3,19)+4*f(6,-56,5,9)+6*f(0,-69,28,5)+7*f(0,-78,23,6)-5*f(0,-86,21,5)+12*f(0,-104,35,16)-3*f(0,-108,4,9)+13*f(57,-85,26,26)-6*f(52,-54,16,18))}
export function smithBust(g,n,dove){g.save().smooth().scale(.001,.001,.001).roughness(.54)
const S='#d59878',C='#999fa9',D='#55332e';function sheet(c,fn,a=48,b=10){g.color(c).parametric(fn,a,b)}function wire(c,p,r){g.color(c).tube(p,r,12)}
if(n===2){sheet(S,(u,v)=>{let t=(u-.5)*PI*2,y=-126+257*v,row=profile(y),x=row[0]*sin(t);return [x,y,cos(t)>0?-front(x,y,row):-row[1]*cos(t)-row[2]]},164,164)
for(let s of [-1,1]){
 function contour(c,x0,x1,curve,width,off=1){sheet(c,(u,v)=>{let x=x0+u*(x1-x0),y=curve(u)+sin(PI*u)**.52*v*width;return [s*x,y,-front(x,y)-off]})}
 contour('#321918',7,22,u=>-47+3*u,3);contour('#553832',10,62,u=>9+9*sin(PI*u),7);contour('#a56550',19,57,u=>-5-6*sin(PI*u),-1);contour('#ad6954',24,39,u=>-46-32*u,-1.3);contour('#aa6652',37,46,u=>-68-12*u,-1)
 for(let j=0;j<3;j++)contour('#9e5c48',49,67,u=>-3-u*j*4,-.86)
}
 // Spun chrome shell, sculpted openings cut directly into its lower edge
 g.metalness(.98).roughness(.105)
 let knots=[[0,6],[.12,7],[.31,15],[.51,19],[.62,17],[.71,10],[.76,-7],[.66+ .14,-29],[.94,-51],[1.2,-46],[1.57,-49],[2.5,-41],[PI,-36]]
 function rim(t){let j=1;while(j<knots.length-1&&t>knots[j][0])j++;let [a,b]=knots[j-1],[c,d]=knots[j];return b+(d-b)*(t-a)/(c-a)}
 function shell(t,y,l=0){let q=max(0,(y-37)/119),k=sqrt(max(0,1-q*q)),r=k*(117+.00052*(y-38)**2)+l;return [sin(t)*r,y,-cos(t)*(r+15*k)-5]}
 sheet(C,(u,v)=>{let t=(2*u-1)*PI,h=rim(abs(t));return shell(t,h+(156-h)*sin(v*PI/2))},224,60)
 wire(C,Array.from({length:225},(_,i)=>{let t=(i/112-1)*PI;return shell(t,rim(abs(t)))}),3.3)
 for(let s of [-1,1]){
 wire(C,Array.from({length:40},(_,i)=>shell(s*i/36,46+51*(i/39)**1.6,1)),2.4)
 let side=[[0,-6,139],[15,-10,136],[41,-14,129],[69,-8,113],[83,5,96]]
 let edge=[[0,-14,141],[20,-28,128],[44,-54,116],[57,-68,107],[94,-44,85]]
 function cheek(u,v){let i=min(3,Math.floor(u*4)),k=u*4-i;let [x,y,z]=side[i].map((p,j)=>(p*(1-k)+side[i+1][j]*k)*(1-v)+(edge[i][j]*(1-k)+edge[i+1][j]*k)*v);return [s*x,y,-z-3*sin(PI*v)]}
 sheet(C,cheek,32,12);for(let a of [0,1])wire(C,Array.from({length:33},(_,i)=>cheek(i/32,a)),2.4)
 wire(C,[cheek(1,0),shell(s*.76,12),shell(s*.8,-26),cheek(1,1)],5)
 wire(C,[shell(s*.14,9),[s*9,0,-139],cheek(.13,0)],4.5)
 g.color(C).torus([s*118,-6,-5],[1,0,0],29,2,48)
 }
 dove(0,85,-134,29,C)
}
if(n===3||n===4)for(let s of [-1,1]){
 function eye(u,v){let x=18+36*u,y=-2+sin(PI*u)**.7*(10*v-4);return [s*x,y,-front(x,y)-1-5*sin(PI*u)]}
 sheet('#c7aa95',eye);for(let j of [0,1])wire(j?D:'#bc7960',Array.from({length:30},(_,i)=>eye(i/29,j)),j?1.5:1)
 if(n===4)g.emissive('#55ddff',3)
 for(let [r,c,z] of [[5.4,'#293849',0],[2.9,'#110f17',1],[1,'#fff5ee',2]])sheet(c,(u,v)=>{let x=36+r*v*cos(2*PI*u)+(z===2?2:0),y=r*v*sin(2*PI*u)+(z===2?1:0);return [s*x,y,-front(x,y)-7-z]},28,6)
}
if(n===2||n===5){let low=n===5;sheet(low?'#bd7667':'#965548',(u,v)=>{let x=76*u-38,y=-72+1.7*(x/38)**2+(low?-7:4.7)*sin(PI*u)**.6*v+(!low?1.2*G((abs(x)-7)/4,0)*v:0);return [x,y,-front(x,y)-1-sin(PI*u)*(1+2*sin(PI*v))]},66,12);if(!low)sheet('#4b2723',(u,v)=>{let x=76*u-38,y=-72+1.7*(x/38)**2-v*1.5*sin(PI*u);return [x,y,-front(x,y)-3.1]},60,4)}
g.restore()}
