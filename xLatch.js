export function latch(g){
const ink='#151820',edge='#363c46',alloy='#737981',gold='#c79b3e'
const box=(c,x,y,z,w,h,d)=>g.color(c).box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],3)
g.scale(.001,.001,.001);g.roughness(.62).metalness(.06)
for(let a of [-1,1]){
 const P=[[a*205,162,-59],[a*158,191,-107],[a*73,265,-162],[0,324,-201],[-a*91,406,-172],[-a*134,477,-106],[-a*143,502,-35],[-a*148,479,81],[-a*88,397,159],[0,337,165],[a*165,198,106],[a*205,162,36],[a*205,162,-59]]
 g.color(ink).tube(P,[[ -22,-7],[22,-7],[23,6],[-23,6]],12,false,[0,0,1]);for(let i of [-1,1])g.color(edge).tube(P.map(([x,y,z])=>[x+i*12,y+i*a*11,z+(z<0?-6:6)]),3,7)
 for(let [x,y,z]of [[-a*106,430,-161],[a*121,223,-148]]){g.save();g.translate(x,y,z);g.rotate(0,0,a*.74);g.metalness(.64);box(alloy,0,0,0,62,38,11);box(ink,0,0,-6,46,24,8);box(edge,0,0,-12,52,6,4);g.restore()}
}
g.roughness(.32).metalness(.74)
for(let a of [-1,1]){let r=a>0?109:42,z=a>0?142:194,y=a>0?337:324
 for(let [c,w,h] of [[ink,1,20],[alloy,.94,5],[edge,.86,10],[ink,.69,4],[edge,.51,6]]){g.color(c).cylinder([0,y,z*a],[0,y,(z+h)*a],r*w,r*w,48);z+=h}
 for(let j=0;j<12;j++){let t=j*Math.PI/6,x=Math.sin(t)*r*.79,b=y+Math.cos(t)*r*.79;g.color(alloy).sphere([x,b,(z-9)*a],r*.042,10);if(a>0){g.save();g.translate(x*1.19,y+(b-y)*1.19,166);g.rotate(0,0,-t);box(edge,0,0,0,31,24,35);g.restore()}}
 if(a>0){g.color(gold).torus([0,y,188],[0,0,1],43,3,36);box(ink,0,y,189,58,25,8);for(let i=-1;i<=1;i++)box(i?'#a63022':gold,i*14,y,195,8,11,4)}}
g.metalness(.12);g.save();g.translate(144,367,-155);g.rotate(0,-.6,0);box('#beb69a',0,0,0,56,32,6);for(let i of [-1,1])box('#873b30',i*22,0,-4,11,31,3);box('#973b2e',0,0,-5,11,16,3);g.rotate(0,0,.78);box('#973b2e',0,0,-6,14,14,2);g.restore()
}
