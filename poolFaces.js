// Head local, mm. Surface coordinates shared by skin, lid margins, wounds and whiskers.
const {sin,cos,abs,sqrt,exp,PI,min,max}=Math
const clamp=x=>min(1,max(0,x)), bell=(x,w)=>exp(-(x*x)/(w*w))
// y, half breadth, forward depth, occiput, front curvature
const skull=[[-132,3,88,-81,.46],[-129,22,99,-65,.43],[-122,36,105,-40,.41],[-110,50,107,-11,.39],[-98,62,104,12,.39],[-88,72,101,28,.38],[-76,78,103,45,.38],[-62,80,105,62,.39],[-45,82,105,82,.4],[-28,86,103,98,.39],[-13,89,102,108,.36],[1,90,102,114,.36],[12,89,102,118,.36],[26,88,106,121,.37],[38,88,108,122,.38],[55,90,105,121,.4],[77,91,101,117,.42],[94,89,94,111,.44],[111,82,82,101,.46],[126,68,66,86,.48],[139,47,42,63,.5],[146,26,19,41,.5],[149,2,-8,13,.5]]
function section(y){let i=1;while(i<skull.length-1&&y>skull[i][0])i++;let a=skull[i-1],b=skull[i],f=clamp((y-a[0])/(b[0]-a[0]));return a.map((v,j)=>v+(b[j]-v)*f)}
export function face(g,id,near){
 const xi=id===6,long=id===8,skin=xi?[.685,.042,39]:[.685,.087,49],dark=[.18,.017,36],hair=[.298,.042,49],flesh=[.574,.091,33],wine=[.375,.098,21],shadow=[.495,.067,38]
 let seed=19;function rand(){seed=seed*16807%2147483647;return seed/2147483647}
 const mix=(a,b,f)=>a.map((v,i)=>v+(b[i]-v)*clamp(f))
 function paint(c,r=.56){g.color(...c);g.roughness(r)}
 function oval(c,p,r,n=near?12:8){paint(c);g.sphere(p,r,n)}
 function stroke(c,p,r,n=near?5:3){paint(c);g.tube(p,r,n)}
 function grid(nx,ny,point,color){let prev=[];for(let j=0;j<=ny;j++){let row=[];for(let i=0;i<=nx;i++){row.push(point(i/nx,j/ny));if(i&&j){if(color)paint(color((i-.5)/nx,(j-.5)/ny));g.quad(prev[i-1],row[i-1],row[i],prev[i])}}prev=row}}
 g.save();g.metalness(0);g.emissive(0,0,0,0);g.smooth(1.22)
 function depth(x,y,sec=section(y)){
  let [,w,d,b,p]=sec,u=abs(x),a=max(0,1-(u/w)**2),z=(b-d)*.5-(b+d)*.5*a**p
  if(!a||y>86||y< -128)return z
  let eye=bell(u-36,23),m=bell(u,33)
  let relief= -12*eye*bell(y-12,15)+8*bell(u-34,29)*bell(y-32-u*.094,10)+4*bell(x,10)*bell(y-30,20)
   +7*bell(u-47,24)*bell(y+11,17)-5*bell(u-58,17)*bell(y+47,24)+5*m*bell(y+60,23)+3*bell(u-6,4)*bell(y+54,10)
   -3*bell(u-28+(y+54)*.38,4)*bell(y+53,20)+3*bell(u-12,15)*bell(y+108,12)-3*m*bell(y+87,6)
   +(15*bell(y,29)+17*bell(y+23,17))*bell(x,11.7)+9*bell(u-14,7)*bell(y+31,8)
  if(xi)relief+=.62*sin(x*.43+sin(y*.2))*cos(y*.34)+.42*sin(y*.66+x*.37)
  return z-relief*clamp(a*3)*clamp((y+128)/10)
 }
 const pt=(x,y,h=0)=>[x,y,depth(x,y)-h]
 function facial(x,y){let u=abs(x),eye=bell(u-36,25)*bell(y-10,19),tone=mix(skin,flesh,.26*bell(u-49,27)*bell(y+20,25))
  if(xi){let scab=.07*sin(x*.51+y*.25)+.049*cos(y*.59-x*.23);tone=mix(tone,wine,clamp(eye*1.48+scab)+.32*bell(x+39,12)*bell(y-36,16));return mix(tone,dark,.47*eye)}
  const beard=clamp((-y-86+.86*u)/15)*clamp((u-19-y*.22-12)/14+clamp((-y-88)/15))
  return mix(mix(tone,shadow,.44*eye),hair,beard*(long?.73:.31)*(.9+.2*rand()))
 }
 const bands=[];for(let i=1;i<skull.length;i++){let y=skull[i-1][0],d=skull[i][0]-y,n=Math.ceil(d/(near&&y<60?5:11));for(let j=0;j<n;j++)bands.push(y+j*d/n)}bands.push(149)
 for(let back of [false,true]){
 function coords(t,v){let y=bands[Math.round(v*(bands.length-1))],s=section(y),a=PI*(t-.5),x=s[1]*sin(a)*(back?-1:1);return [x,y,back?(s[3]-s[2]+(s[3]+s[2])*cos(a))*.5:depth(x,y,s)]}
 paint(skin);grid(back?(near?20:12):(near?52:30),bands.length-1,coords,back?null:(t,v)=>facial(...coords(t,v)))
 }
 for(let y of [-132,149]){let [,w,d,b]=section(y);oval(skin,[0,y,(b-d)/2],[w,1,(b+d)/2])}
 // Alae, columella, nostril rims.
 oval(skin,[0,-25,-128],[11,9,9],16);oval(skin,[0,-35,-117],[5,7,8]);
 for(let s of [-1,1]){
  oval(mix(skin,flesh,.19),[s*13,-32,-112],[8.2,7.3,9]);oval([.299,.065,29],[s*11,-36.5,-118.6],[4,2.15,2.7]);
  // Helix rolls around a deeply shaded concha.
  oval(skin,[s*91,-10,0],[13,31,16]);oval(flesh,[s*97,-9,-8],[9,22,10]);oval(shadow,[s*97,-11,-15],[5,12,4]);
  stroke(skin,[[89,8,-11],[95,18,-11],[104,18,-8],[107,10,-6],[104,-8,-8],[99,-26,-10],[93,-36,-9]].map(([x,y,z])=>[s*x,y,z]),[2,4,4,4,3,3,4],7)
  stroke(skin,[[s*100,8,-16],[s*96,0,-18],[s*101,-9,-17],[s*95,-21,-15]],[1,2.5,2,1]);oval(skin,[s*91,-32,-7],[8,10,8]);
  // Eye follows orbital surface. Iris and pupil clipped by both lids.
  let ey=11+(long?s*.85:0),open=xi?7.6:long?4.3:5.15
  const edge=(t,top)=>ey+2*t+(top?open*(1.03-.19*t):-.77*open)*max(0,1-t*t)**.75
  function eye(t,y,h=0){return pt(s*(36+t*17.5),y,1.7+(1-t*t)*7.6-(y-ey)**2*.034+h)}
  function line(top,h,dy=0){return Array.from({length:near?15:9},(_,i)=>{let t=2*i/(near?14:8)-1;return eye(t,edge(t,top)+dy*(1-t*t),h)})}
  paint([.806,.019,60],.31);grid(near?14:8,4,(u,v)=>{let t=u*2-1;return eye(t,edge(t,false)*(1-v)+edge(t,true)*v)})
  const center=ey+(xi?2.7:1)
  for(let [r,h,col] of [[7.7,.66,dark],[6.5,1.04,xi?[.432,.059,237]:[.414,.044,138]],[3.6,1.42,[.098,.009,246]]]){
   paint(col,.29);grid(near?12:7,3,(u,v)=>{let a=PI*(u-.5),t=(r*sin(a)-.8)/17.5;return eye(t,min(edge(t,true),max(edge(t,false),center+r*cos(a)*(2*v-1))),h)})
  }
  let glint=eye((s*2-.8)/17.5,center+1.6,1.94);oval([.98,.003,90],glint,[1.12,1.03,.59],7)
  for(let top of [true,false]){
   let lid=xi?wine:mix(skin,flesh,.41)
   paint(lid);grid(near?14:8,3,(u,v)=>{let t=u*2-1,y=edge(t,top)+v*(top?9:-8)*(1-.6*t*t),a=eye(t,y);return mix(a,pt(a[0],y,-.5),v)})
   stroke(top?dark:xi?wine:shadow,line(top,.54),top?1.19:.72)
   if(near)stroke(xi?wine:shadow,line(top,-1.1,top?4:-5),.56)
  }
  if(!xi){
   let brow=[[13,27],[21,29],[31,31],[42,34],[49,34],[56,31],[63,26]].map(([x,y])=>pt(x*s,y+(long?2+s*1.5:-2+ .16*(x-20)),.8));
   stroke(hair,brow,[1,4.3,4,3.9,3.3,2.6,.55],7)
   if(near)for(let i=0;i<30;i++){let a=rand()*5.85,j=Math.floor(a),[x,y]=mix(brow[j],brow[j+1],a-j);y+=rand()*6-3;stroke(rand()<.6?dark:hair,[pt(x,y-1,2.8),pt(x+s*5,y+2-a*.4,3.7)],[.75,.16],3)}
  }
 }
 const mouth=x=>-69-1.42*bell(abs(x)-9,6)+(long?5:-1.7)*(x/29)**2+x*(long?.048:.015)
 function lip(x,v){let q=max(0,1-(x/30)**2),y=mouth(x)+v*q*(v>0?6+2*bell(abs(x)-8,5):9);return pt(x,y,q*(4.4*(1-v*v)+3*sin(PI*abs(v)))-.34)}
 if(!xi){
  for(let s of [-1,1]){paint(s>0?[.536,.084,25]:[.612,.094,27]);grid(near?22:12,4,(u,v)=>lip(60*u-30,s*v))}
  stroke([.32,.068,27],Array.from({length:17},(_,i)=>lip((i-8)*3.72,0)),1)
  for(let s of [-1,1]){
   let stash=[2,8,15,21,26,31].map(x=>pt(x*s,-55-x*.27,1.2));stroke(long?hair:shadow,stash,long?[1,4,5,5,4,1]:[.6,2,2,2,1,.3],6)
   if(near)for(let i=0;i<(long?260:126);i++){
    let x=rand()*69,y=-23-rand()*95
    if(i<50){x=rand()*28;y=-53-rand()*7-x*.25}
    else if(y> -87+x*.84||x<30&&y> -84||x>section(y)[1]-4)continue
    stroke(rand()<.28?shadow:hair,[pt(x*s,y,1.5),pt((x+1)*s,y-(long?5:2.4),1.1)],[long?1.06:.61,.13],3)
   }
  }
 }else{
  // No vermilion or lip opening. A puckered graft and buried stitches.
  let scar=[.57,.071,27],pale=[.747,.035,39]
  function cut(c,xy,r,h=1.1){stroke(c,xy.map(([x,y])=>pt(x,y,h)),r)}
  for(let i=-6;i<=6;i++){let x=i*4.5,y=-69+rand()*3;cut(rand()<.5?pale:scar,[[x-1,y+7],[x+1,y],[x-2,y-8]],[.3,1.57,.24]);if(i%2===0)cut([.425,.057,22],[[x-2,y+3],[x,y],[x+1,y-3]],.66,2.2)}
  cut(scar,[[-30,-66],[-22,-68],[-12,-67],[-4,-69],[9,-67],[21,-69],[29,-66]],.86)
  cut(wine,[[-35,23],[-42,36],[-41,48],[-39,63]],[3,3.5,2,.54]);
  for(let i=0;i<5;i++){let y=31+i*5;cut(dark,[[-51+i,y],[-44,y-1],[-39,y],[-31-i,y+1]],.96,2)}
  for(let s of [-1,1]){
   cut(wine,[[17*s,10],[24*s,-2],[21*s,-10],[28*s,-24]],[2,1.7,.85,.2]);
   cut(scar,[[69*s,-30],[54*s,-52],[51*s,-65],[28*s,-89]],[.35,1.6,1.1,.18]);
   if(near)for(let i=0;i<63;i++){let x=s*(20+rand()*51),y=rand()*158-77;cut(rand()<.5?pale:scar,[[x,y],[x+rand()*6-3,y-4],[x-3,y-9]],[.2,rand()+.2,.1])}
  }
 }
 if(!xi){
  // Receded temples and widow's peak. Combed locks follow the cap up to the tie.
  function cap(a,f,h=0){let t=abs(Math.atan2(sin(a),cos(a))),y0=88+9*bell(t-.46,.25)-61*clamp((t-.63)/.74)-68*clamp((t-1.37)/.95)+(long?0:5*sin(16*a));let u=1-f,y=149-(149-y0)*u*u,[,w,d,b]=section(y),r=6+(long?4:9)*sin(PI*f)+h
   return [(w+r*u)*sin(a),y+(long?9:15)*f+h*f,(b-d)/2-((b+d)/2+r*u)*cos(a)]}
  paint(hair);grid(near?52:30,12,(a,f)=>cap(a*2*PI,f))
  oval(hair,[0,long?152:159,10],[24,8,28]);
  let count=near?62:33
  for(let i=0;i<count;i++){
   let a=i*2*PI/count,drift=rand()*.19-.065,h=rand()*4,shade=mix([.208,.025,37],[.386,.055,52],rand()),path=[]
   for(let j=0;j<=8;j++){let t=j/8;path.push(cap(a+drift*t+(long?.03:.09)*sin(t*11+i),t,h+(long?0:4*sin(t*14+i))))}
   stroke(shade,path,[1,6,7,8,8,7,6,4,.8]);
   if(near)stroke(mix(shade,[.5,.064,55],.35),path.map(([x,y,z],j)=>[x+sin(a)*6,y+j*.87,z-cos(a)*6]),1.08,3)
  }
  for(let s of [-1,1])stroke(hair,[[s*86,49,-40],[s*88,27,-30],[s*86,6,-27],[s*85,-8,-24]],[10,12,8,2],7)
  if(long){
   oval(dark,[0,143,69],[28,23,31]);oval(hair,[-6,164,71],[34,24,33],16)
   for(let i=-3;i<=3;i++){let x=i*8;stroke(mix(hair,dark,rand()),[[x,149,44],[x-6,173,47],[x-9,185-abs(i)*2,68],[x,172,96],[x,145,93]],[4,7,7,8,5],6)}
   // Hair falls behind the neck, split outward at the shoulders.
   for(let i=-13;i<=13;i++){
    let t=i/13,x=t*104,k=rand()*24,len=242+rand()*72,shade=mix(dark,[.384,.054,46],rand()),path=[]
    for(let j=0;j<=10;j++){let f=j/10;path.push([x*(.77+.48*f)+8*sin(i+f*9)+14*f*f,68-len*f,105-64*t*t+f*82+k+9*cos(f*12+i*.7)])}
    stroke(shade,path,[9,20,22,20,18,17,14,13,10,6,1],near?7:4)
    if(near)for(let s of [-1,1])stroke(mix(shade,[.51,.058,51],.33),path.map(([x,y,z],j)=>[x+s*5,y,z+s*(17-j*1.3)]),[1,3,2,2,2,2,2,2,2,1,.2],4)
   }
  }
 }
 g.restore()
}
