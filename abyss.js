// Stromberg's marine station. Origin at the axis, zero on the tender gallery.
export function atlantis(g,l){
 const {sin,cos,PI:p,sqrt}=Math,near=l<4,N=near?80:40,F='#45454a',M='#54545b',D='#171922',K='#22252e',S='#93969b',G='#829bb5',W='#ffe6b3'
 function coat(c=F){return g.surface(c===F||c===M?'oceanSteel':null,6).color(c).metalness(c===G?.66:.47).roughness(c===G?.105:.39).emissive(c,c===W?1.4:0)}
 function spin(a,f){g.save().rotate(0,a,0);f();g.restore()}
 const tube=(a,b,r,c=S)=>coat(c).cylinder(a,b,r,r,8),disc=(y,r,h,c=F,b=r)=>coat(c).cylinder([0,y,0],[0,y+h,0],r,b,N),band=(y,r,t=.09,c=K)=>coat(c).torus([0,y,0],[0,1,0],r,t,N),ball=(x,y,z,r,h,c)=>coat(c).sphere([x,y,z],[r,h,r],near?32:16)
 function rail(y,r,n){band(y+1,r,.068,S);band(y+.35,r,.06,S);for(let i=0;i<n;i++){let x=r*sin(i*2*p/n),z=r*cos(i*2*p/n);tube([x,y,z],[x,y+1,z],.063,S)}}
 // Flooded ballast chamber, circular tender platform, split elevator shrouds
 disc(-18,11,16,K,15);disc(-2,15,2,F,20);band(-.28,19.33,.19,M)
 for(let s of [-1,1]){coat(F).parametric((u,v)=>{let a=-p/4+s*(.28+u*(p-.28)),r=19.18-.6*sin(v*p);return [r*sin(a),v*13,r*cos(a)]},N/2,12)}
 disc(10.8,18.4,2.4,K,16);for(let i=0;i<6;i++)band(11+i*.47,18.35-i*.43,.23,M)
 // Flared pressure bowl
 coat(F).smooth().lathe([[0,13],[12,13],[15,13.4],[17,14.4],[19,16],[22,18.7],[25.5,21],[27.6,23],[28.25,24.4],[28.4,25.4],[28,26.4],[27.65,26.65],[27.1,26.45],[26.8,25.9],[26,25.5],[0,25.5]],N)
 disc(25.49,26.8,.1,K);band(24.5,28.22,.055);band(26.6,27.6,.065,S)
 // Cut-away crown: four true open ovals, with a continuous rim above and below.
 function point(a,h){let r=28*sqrt(Math.max(0,1-h*h));return [r*sin(a),26+16*h,r*cos(a)]}
 for(let j=0;j<4;j++)spin(j*p/2,()=>{
 for(let k=0;k<2;k++)coat(M).parametric((u,v)=>{let a=(u-.5)*p/2,h=sqrt(Math.max(0,1-(a/.711)**2)),lo=.44-.361*h,hi=.44+.361*h;return point(a,k?hi+(1-hi)*v:lo*v)},near?64:32,12)
 if(near)coat(K).tube(Array.from({length:96},(_,i)=>point(.711*cos(i*p/48),.44+.361*sin(i*p/48))),.099,6,true)
 // observation blister
 g.save().translate(0,25.55,20.3);disc(0,6,.58,M);band(.68,5.63,.17);ball(0,.44,0,5.5,5.18,G)
 if(near)for(let a of [0,p/2])spin(a,()=>coat(K).tube(Array.from({length:33},(_,i)=>[0,.5+5.2*sin(i*p/32),5.51*cos(i*p/32)]),.072,6));g.restore()
 spin(p/4,()=>{ball(0,25.3,28.34,.8,.81,S);ball(0,25.3,28.54,.68,.68,K);for(let s of [-1,1])ball(s*5,19.55,23,.96,.69,M)})
 })
 // elevated control room and observation galleries
 disc(25.5,5,12,M);disc(32,11,.67,S);disc(32.67,9,4,D);disc(36.67,10,.62,M);disc(37,8,4,K)
 if(near){rail(32.67,10.9,36);rail(25.6,12,44);for(let i=0;i<28;i++)spin(i*p/14,()=>{tube([0,33,9],[0,37,9],.2,M);tube([0,35.8,9],[1.85,35.8,8.8],.066,W)})}
 for(let j=0;j<4;j++)spin(j*p/2,()=>{
 // swept webs: rounded outer shoulder and a deep concave underside
 coat(F).parametric((u,v)=>{let a=2*p*v,r=10+41*u,top=27+11*(u**7)+.9*cos(2*p*u),bottom=11+13*(1-(1-u)**3.8),w=4.2+5*(1-u)**4+1.8*u**6;return [w*Math.tanh(2*sin(a)),(top+bottom+(top-bottom)*Math.tanh(2.4*cos(a)))/2,r]},36,24)
 tube([0,-11,9],[0,-11,64],1.7,K)
 g.save().translate(0,0,61).rotate(-.245,0,0)
 coat(F).lathe([[0,-32],[11,-32],[11,-22],[8,-17],[7.5,-14],[7.5,-2],[7.25,0],[6.86,16],[6.42,24],[6.3,28],[5.8,33],[4.65,38],[4.2,39],[0,39]],near?48:24)
 for(let y of [-14,0,26,38])band(y,y===38?4.63:y===26?6.37:7.45,.135)
 ball(0,38.7,0,4.13,3.85,K);if(near){rail(37.8,4.78,26);tube([0,40,0],[0,41,6],.12);for(let i=0;i<7;i++)band(1+i*4,7.24-i*.133,.045)}
 for(let a of [0,p/2,-p/2])spin(a,()=>{coat(D).parametric((u,v)=>{let b=(u-.5)*1.18,r=7.24-.68*v;return [sin(b)*r,6+19*v,cos(b)*r]},16,2);for(let i=-4;i<=4;i++)spin(.147*i,()=>tube([0,6,7.22],[0,25,6.58],.16,M))})
 g.restore()
 })
}
