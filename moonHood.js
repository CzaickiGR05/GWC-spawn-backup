// Head local, millimetres. A cut cowl: nested hoops from the knife point to the nape.
const {sin,cos,abs,exp,sqrt,PI,min,max}=Math
const linen=[.795,.012,87],edge=[.86,.016,84],ash=[.59,.018,75],coal=[.235,.015,265]
const clamp=x=>max(0,min(1,x)), gauss=x=>exp(-x*x)
function mix(a,b,t){return a.map((n,i)=>n+(b[i]-n)*t)}
function interp(rows,t){let i=1;while(i<rows.length-1&&rows[i][0]<t)i++;let a=rows[i-1],b=rows[i];return mix(a,b,clamp((t-a[0])/(b[0]-a[0])))}
// horizontal sections of the balaclava, chin forward, temples set back
const skull=[[-138,1,92,-91],[-134,26,104,-62],[-121,45,111,-24],[-99,67,109,20],[-80,77,107,46],[-60,85,109,71],[-30,93,108,98],[-12,99,106,114],[12,100,104,119],[34,98,107,120],[53,98,107,118],[87,94,98,108],[114,76,76,92],[134,40,32,52],[140,1,0,0]]
function face(u,y,d=0){
 const [,w,f,b]=interp(skull,y),a=1.57*u,x=w*sin(a),q=abs(x)
 let nose=(14*gauss((y-7)/30)+18*gauss((y+14)/20))*gauss(x/17)
 let plane=nose+6*gauss((q-49)/26)*gauss((y+9)/21)+9*gauss((q-33)/27)*gauss((y-36-q*.14)/11)-7*gauss((q-40)/23)*gauss((y-19)/13)+5*gauss((y+105)/15)*gauss(x/30)
 return [x+d*sin(a),y,(b-f-(b+f)*cos(a)**.76)/2-plane-d*cos(a)]
}
// edge -> lift of the brow -> shoulder of the vault -> back seam
const cut=[
 [[0,28,-183],[0,127,-165],[0,184,-94],[0,199,2],[0,171,93],[0,108,144]],
 [[15,53,-180],[24,130,-159],[25,182,-91],[25,197,2],[21,169,93],[15,106,144]],
 [[37,78,-174],[46,136,-154],[53,175,-88],[52,189,2],[45,160,92],[31,99,143]],
 [[59,96,-166],[69,132,-147],[78,163,-86],[79,173,0],[65,145,94],[45,87,142]],
 [[76,100,-158],[87,124,-139],[99,145,-84],[101,151,-1],[85,126,93],[57,72,140]],
 [[94,94,-148],[105,108,-130],[116,118,-80],[121,123,1],[105,104,91],[69,57,139]],
 [[110,81,-137],[120,84,-123],[130,88,-78],[133,91,1],[117,80,90],[77,41,137]],
 [[119,63,-126],[130,61,-114],[140,57,-73],[142,58,2],[127,54,90],[82,22,136]],
 [[128,42,-118],[140,35,-106],[145,30,-68],[146,23,4],[130,20,91],[84,4,135]],
 [[145,12,-113],[150,9,-103],[149,2,-65],[145,-8,6],[126,-11,89],[81,-16,134]],
 [[157,-21,-107],[160,-20,-94],[154,-24,-64],[145,-37,5],[122,-42,86],[76,-37,130]],
 [[160,-54,-102],[160,-53,-89],[151,-53,-57],[140,-65,3],[122,-73,86],[75,-55,126]],
 [[151,-89,-101],[153,-90,-88],[150,-89,-59],[143,-97,3],[128,-100,85],[77,-76,126]],
 [[132,-116,-104],[147,-126,-96],[155,-124,-65],[155,-123,1],[134,-121,81],[83,-98,123]],
 [[106,-137,-108],[125,-149,-104],[144,-152,-74],[161,-150,2],[135,-143,79],[80,-119,118]],
 [[74,-149,-114],[89,-160,-109],[110,-164,-76],[118,-169,0],[99,-157,67],[61,-138,112]],
 [[38,-153,-118],[44,-165,-114],[54,-171,-81],[61,-176,1],[51,-164,66],[32,-144,111]],
 [[0,-154,-120],[0,-166,-114],[0,-174,-82],[0,-180,0],[0,-167,66],[0,-146,111]]]
function cloth(s,t,v,h=0){
 let i=min(16,Math.floor(t)),j=min(5,Math.floor(v)),r=t-i
 let p=k=>k===6?[0,-14,148]:mix(cut[i][k],cut[i+1][k],r)
 let [x,y,z]=mix(p(j),p(j+1),v-j),a=t*PI/17
 let k=clamp((t-4)/6)*clamp((17-t)/3),f=t+sin(v*1.5+s)*.48+s*.16
 let wave=k*(5*sin(3.2*f+1.55*v)+3*sin(5*f+2.6*v)+s*3*sin(f+v))+1.4*sin(4*t+v*4)*sin(a)
 let u=clamp(v/2.35),w=clamp((v-3)/3),R=(wave+h)*(1-w)
 return [s*(x+sin(a)*R*(.42+.58*u)),y+cos(a)*R*u,z+h*(u-1+w)+wave*(1-u)]
}
export function hood(g){
 g.save();g.scale(.001,.001,.001);g.metalness(0);g.roughness(.85);g.emissive(0,0,0,0);g.smooth(1.18)
 function paint(c){g.color(...c)}
 function grid(nx,ny,point,tint){let prev=[];for(let j=0;j<=ny;j++){let row=[];for(let i=0;i<=nx;i++){row.push(point(i/nx,j/ny));if(i&&j){if(tint)paint(tint((i-.5)/nx,(j-.5)/ny));g.quad(prev[i-1],row[i-1],row[i],prev[i])}}prev=row}}
 function line(c,n,fn,r){let p=[];for(let i=0;i<=n;i++)p.push(fn(i/n));paint(c);g.tube(p,r,5)}
 const fine=g.sides(100,32)>=22,N=fine?32:20
 let levels=[-138,-134,-121,-110,-99,-80,-60,-45,-30,-21,-12,0,10,19,28,34,43,53,72,87,114,134,140]
 grid(N,levels.length-1,(u,v)=>face(u*2-1,levels[Math.round(v*(levels.length-1))]),(u,v)=>v<.46?[.386,.012,78]:coal)
 paint(coal);grid(12,skull.length-1,(u,v)=>{let [y,w,f,b]=skull[Math.round(v*(skull.length-1))];return [w*cos(u*PI),y,(b-f+(b+f)*sin(u*PI))/2]})
 // Biased, lapped bindings. Each has a turned selvage and a sunken seam.
 function bind(centre,width,height,c,start=-1,end=1){
  function point(t,v){let u=start+(end-start)*t,y=centre(u)+width*(v-.5)+.61*sin(18*u+height+v),d=height+1.45*sin(v*PI)+.47*cos(5*v*PI+u*4)+.34*sin(19*u+v*3);return face(u,y,d)}
  grid(N,fine?5:3,point,(u,v)=>mix(ash,c,clamp(1.4-abs(v-.6)*1.6)*(.8+.2*sin(5*u+height))))
  line(c,N,u=>point(u,.96),.91);if(fine)line([.45,.015,79],N,u=>point(u,.02),.76)
 }
 bind(u=>-119+62*abs(u),25,2,ash)
 bind(u=>-89+56*u*u,26,3,linen)
 bind(u=>-66+42*u*u,24,4,linen)
 bind(u=>-44+43*u*u,24,5,edge)
 bind(u=>-24+37*u*u,22,6,linen)
 bind(u=>-77-85*u+42*u*u,25,7,linen,-1,.57)
 bind(u=>-107+105*u+18*u*u,23,8,linen,-.12,1)
 bind(u=>-87+102*u+14*u*u,24,10,edge,-.29,1)
 bind(u=>-65+85*u+17*u*u,22,12,linen,-.49,1)
 bind(u=>-1-32*abs(u)+46*u*u,18,14,edge)
 bind(u=>51+45*abs(u)-11*u*u,20,6,ash)
 bind(u=>69+43*abs(u)-22*u*u,19,7,linen)
 for(let s of [-1,1]){
  bind(u=>-19+98*(s*u-.46)*2,17,15,ash,s===1?.42:-.99,s===1?.99:-.42)
  // Swept almond lenses set inside a second vaulted socket.
  function eye(u,v,w,h,depth){let a=2*u-1,x=s*(40+a*w),b=sqrt(max(0,1-a*a)),y=19+a*w*.13+b*h*(2*v-.82)
   return [x,y,-104+(.25*w*a)-depth*b*sin(v*PI)]}
  paint([.135,.008,271]);grid(12,4,(u,v)=>eye(u,v,24,12,2))
  for(let v of [0,1])line([.303,.014,268],12,u=>eye(u,v,21,10,1),1.5)
  g.emissive(1,0,0,.34);paint([.65,.015,245]);grid(12,4,(u,v)=>eye(u,v,17,7.8,4))
  g.emissive(1,0,0,12);paint([1,0,0]);grid(12,4,(u,v)=>{let p=eye(u,v,15.6,6.45,5);p[2]-=1.25;return p});g.emissive(0,0,0,0)
  // Inside lining returns to a dark inset roll, not a paper thin edge.
  const M=fine?34:17,V=fine?24:12
  grid(M,V,(u,v)=>cloth(s,u*17,v*6),(u,v)=>mix(linen,ash,.08+.28*gauss((u-.77)/.14)+.09*sin(39*u+14*v)))
  function lining(t,v){let p=cloth(s,t,v,-5);p[0]*=.955;p[1]=p[1]*.96;p[2]+=3;return p}
  paint([.258,.016,260]);grid(M,8,(u,v)=>lining(u*17,v*3))
  paint(ash);grid(M,1,(u,v)=>mix(lining(u*17,0),cloth(s,u*17,0),v))
  line(edge,M,u=>cloth(s,17*u,0),2.2)
  line([.41,.016,78],M,u=>cloth(s,17*u,.14,.8),.94)
  // Pleats swept from the temple across the cowl; cut on the bias at the throat.
  function welt(t0,t1,base,tilt,width){
   function point(u,v){let t=t0+(t1-t0)*u,b=base+tilt*u+width*v+.052*sin(6*u+base);return cloth(s,t,b,1.7+1.7*sin(v*PI))}
   let n=Math.ceil((t1-t0)*2);grid(n,3,point,(u,v)=>mix(ash,linen,.66+.25*v));line(edge,n,u=>point(u,0),1.1)
  }
  welt(0,7,.38,.95,.32);welt(0,6,1.03,.86,.24);welt(0,7,1.46,1.12,.25)
  welt(12,17,.24,1.07,.34);welt(11,17,.75,1.19,.37)
  line(ash,18,u=>cloth(s,1.4+u*1.4,1.9+u*3.72,1),1.44)
  if(fine)for(let i=0;i<41;i++)line(ash,1,u=>cloth(s,(i+.5+u*.48)*17/41,.07,1),.49)
 }
 // Raised crescent follows the sloping peak, open to the wearer's left.
 function seal(u,v,d){let a=(.27+1.46*u)*PI,r=31-12*sin(PI*u)*v,x=cos(a)*r,y=121+sin(a)*r,t=abs(x)/17.6,s=x<0?-1:1
  let p=cloth(s,t,0),q=cloth(s,t,1),k=y>q[1]?1+(y-q[1])/(cloth(s,t,2)[1]-q[1]):(y-p[1])/(q[1]-p[1]);let z=cloth(s,t,k)[2];return [x,y,z-d]}
 paint([.43,.016,76]);grid(28,4,(u,v)=>seal(u,v,7))
 for(let v of [0,1]){paint(ash);grid(28,1,(u,w)=>seal(u,v,6+w*9))}
 grid(28,4,(u,v)=>seal(u,v,15+3*sin(PI*v)*sin(PI*u)),(u,v)=>mix(ash,edge,.94-.58*v))
 g.restore()
}
