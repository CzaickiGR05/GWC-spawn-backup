// Aperture clipped to both lids; the iris continues underneath them.
export function gaze(g,slot,front){
const real=slot===13||slot>=15,aged=slot>=17,open=aged||slot===5||slot===11,ray=({3:'#bdeaff',4:'#bcffff',6:'#ebff89',8:'#defff5',9:'#ff3122',10:'#fffffd'})[slot]
g.save();g.scale(.001,.001,.001)
for(let s of [-1,1]){
let w=real?14:17,lit=slot===14?s<0?'#ffdf41':'#ff2811':ray
function surface(x,v,offset=0){let q=1-x*x, y=(aged?106:108)+x*(real?1.3:3.6)+q*(v*(real?7:8.3)-(real?3:4)),z=aged?-86:open?-88:slot===14?-97:-103;if(front){let X=32+w*x;return [s*X,y,front(X,y)-2.7+offset]}return [s*((aged?31:33)+w*x),y,z+(open?7:4)*x+3*x*x+offset]}
function strip(col,a,b,from,to,depth){g.color(col).roughness(.37);g.parametric((u,v)=>surface(a+(b-a)*u,from+(to-from)*v,depth),24,5)}
if(lit)g.emissive(lit,slot===14?2:1.25)
strip(lit||(real?'#bcae98':open?'#c9bea9':'#deede9'),-1,1,0,1,0)
g.emissive('#000000',0)
if(!lit&&(open||real)){
strip(aged?'#493625':'#26382f',-.44,.36,0,1,-.48);strip('#120f0c',-.245,.17,0,1,-.8);g.color('#faf1db');let p=surface(s*.1,.63,-1.35);g.sphere(p,[.68,.65,.45],10)
}
for(let top of [0,1]){g.color(real?(top?'#5f3b2b':'#99664b'):'#141c1f').roughness(.72);let p=[],r=[];for(let j=0;j<=18;j++){let x=j/9-1;p.push(surface(x,top,-.82));r.push(.21+(top?real?1.25:1.65:.63)*(1-x*x))}g.tube(p,r,8)}
}g.restore()}
