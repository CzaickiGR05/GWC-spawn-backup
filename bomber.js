export function bomber(g){
 const {sin,cos,PI,max,min,asin}=Math
 const rows=[[.008,.177,.143,.099],[.048,.184,.148,.089],[.087,.208,.17,.082],[.177,.207,.169,.077],[.29,.229,.181,.076],[.389,.258,.183,.077],[.437,.261,.17,.078],[.474,.225,.148,.073],[.507,.142,.115,.061],[.527,.111,.102,.057],[.555,.099,.094,.052]]
 function sample(u,v,extra=0){let k=v*10,i=min(9,Math.floor(k)),[y,w,d,h]=rows[i].map((p,j)=>p+(rows[i+1][j]-p)*(k-i)),a=asin(h/w),t=a+(2*PI-2*a)*u;let r=extra+(v>.1&&v<.79?(.003+.002*cos(6*t))*sin(47*y+3*cos(4*t))+ .003*sin(98*y+5*sin(t*3))*(1-v):0);return [(w+r)*sin(t),y,-(d+r)*cos(t)]}
 g.save().smooth().roughness(.68)
 for(let [lo,hi,c] of [[0,.1,'#121729'],[.1,.9,'#202337'],[.9,1,'#121729']])g.color(c).parametric((u,v)=>sample(u,lo+(hi-lo)*v),110,Math.round(100*(hi-lo)))
 for(let v of [0,1])g.color('#161728').parametric((u,t)=>sample(u,v,-.032*t),90,3)
 for(let j of [0,1]){let s=j?-1:1,edge=v=>sample(j,v),seq=Array.from({length:101},(_,i)=>edge(i/100));g.color('#101322').tube(seq,.007,12)
 g.color('#171828').parametric((u,v)=>sample(j,v,-.034*u),4,100)
 g.color('#635952').tube(seq.map(([x,y,z])=>[x-s*.002,y,z-.006]),.0026,9)
 g.save().metalness(.65).roughness(.35).color('#aa9883');for(let i=0;i<100;i++){let [x,y,z]=edge(i/100);g.box([x-.003,y-.0014,z-.009],[x+.003,y+.0014,z-.004],.0006)}
 if(j){let [x,y,z]=edge(.025);g.box([x-.007,y-.009,z-.011],[x+.007,y+.01,z-.004],.002);g.tube([[x,y,z-.01],[x-.005,y-.025,z-.018],[x+.004,y-.025,z-.018],[x,y,z-.01]],.002,8)}g.restore()}
 g.restore()
}
