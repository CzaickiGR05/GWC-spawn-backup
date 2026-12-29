export function rod86(g,k){
const C='#b9dfcf',E='#22fa84',G='#00824b',D='#101c21',W='#edf7fa',P=Math.PI
function paint(c){g.color(c).metalness(c===C?.91:c===D?.21:.45).roughness(c===D?.59:c===C?.17:.25).emissive(c,c===E?2.1:0);return g}
function box(c,x,y,z,a,b,d,r=.02){paint(c).box([x-a/2,y-b/2,z-d/2],[x+a/2,y+b/2,z+d/2],r)}
function bar(c,a,b,r){paint(c).cylinder(a,b,r,r,16)}
function ring(c,a,v,r,w){paint(c).torus(a,v,r,w,36)}
function wheel(){let A=[1,0,0];bar(D,[-.244,0,0],[.244,0,0],.5);for(let s of [-1,1]){ring(D,[s*.214,0,0],A,.452,.053);ring(C,[s*.251,0,0],A,.319,.026);ring(E,[s*.253,0,0],A,.376,.008);bar(G,[s*.24,0,0],[s*.254,0,0],.3);for(let n=0;n<10;n++){let a=n*P/5;bar(C,[s*.29,0,0],[s*.264,.287*Math.sin(a),.287*Math.cos(a)],.028)}bar(D,[s*.27,0,0],[s*.317,0,0],.119);ring(E,[s*.32,0,0],A,.077,.014)}}
function prop(r){bar(C,[0,-.1,0],[0,.09,0],.14);for(let s of [-1,1]){bar(C,[0,0,0],[s*.62,0,0],.052);box(D,s*(r+.43)/2,0,0,r-.43,.055,.228);box(E,s*(r+.43)/2,.002,s*.109,r-.43,.049,.026,.007);box(W,s*(r-.19),0,0,.16,.058,.233)}}
if(k===241)return wheel();if(k===242)return prop(3.69);if(k===243){g.rotate(0,0,P/2);return prop(.84)}if(k===244){box(D,0,0,0,.64,.16,.58,.07);box(G,0,.27,.25,.64,.56,.16,.066);return}if(k===245){bar(C,[0,-.26,-.19],[0,0,0],.04);box(D,0,0,0,.45,.06,.068);for(let s of [-1,1])bar(E,[s*.22,-.1,0],[s*.22,.11,0],.033);return}
if(k===240){for(let s of [-1,1])for(let z of [-1.88,1.55]){g.save().translate(s*1.02,.5,z);wheel();g.restore()}g.save().translate(0,2.94,.83).rotate(0,.39,0);prop(3.69);g.restore();g.save().translate(.19,1.85,3.39).rotate(.48,0,0);prop(.84);g.restore()}
box(D,0,.48,-.17,1.35,.26,4.42,.09);for(let z of [-1.88,1.55])bar(C,[-1,.5,z],[1,.5,z],.09)
for(let s of [-1,1]){for(let y of [.41,.64])bar(E,[s*.662,y,-2.53],[s*.662,y,1.92],.043);for(let i=0;i<7;i++)bar(G,[s*.66,.41,-2.52+i*.6],[s*.66,.64,-2.22+i*.6],.036)}
// bowed vertical radiator
paint(G).sphere([0,.86,-2.52],[.57,.74,.235],40);paint(D).sphere([0,.86,-2.57],[.501,.681,.212],40)
for(let j=-10;j<=10;j++){let x=.046*j,h=.635*Math.sqrt(1-(x/.501)**2);paint(j%3?C:E).tube(Array.from({length:15},(_,i)=>{let y=h*(i/7-1);return [x,.86+y,-2.588-.216*Math.sqrt(Math.max(0,1-(x/.501)**2-(y/.681)**2))]}),.011,7)}
box(D,0,.94,-1.47,.82,.73,1.38,.1);box(C,0,1.29,-1.51,.58,.34,1.12,.11);for(let j=0;j<10;j++)box(j%2?C:G,0,1.38,-1.98+j*.1,.61,.206,.038,.012)
box(G,0,1.62,-1.63,.68,.24,.74,.096);box(D,0,1.63,-2.001,.583,.159,.04);for(let x of [-.175,0,.175])ring(E,[x,1.63,-2.024],[0,0,1],.062,.01)
for(let s of [-1,1]){g.save().translate(s*.44,1.16,-1.43).rotate(0,0,-s*.58);box(G,0,0,0,.33,.33,1.3,.06);for(let i=-2;i<=2;i++)box(i?C:E,i*.052,.167,0,.02,.024,1.19,.006);g.restore();for(let j=0;j<4;j++){let z=-1.45+j*.245;paint(C).tube([[s*.43,1,z],[s*.69,.79,z+.07],[s*.9,.72,z+.22],[s*1.13,1.08,z+.53]],.079,16);bar(D,[s*1.13,1.08,z+.53],[s*1.14,1.095,z+.543],.064)}
bar(C,[s*.59,1,-2.22],[s*.59,1,-2.38],.14);bar(E,[s*.59,1,-2.38],[s*.59,1,-2.4],.114)}
paint(W).sphere([0,.75,.78],[.866,.348,1.43],36);paint(G).sphere([0,.675,.78],[.88,.3,1.45],32);paint(W).sphere([0,1.37,1.61],[.762,.865,.561],36);paint(G).sphere([0,1.41,1.69],[.78,.693,.57],32)
for(let s of [-1,1]){bar(C,[s*.44,1.8,1.72],[0,2.61,.83],.09);ring(E,[s*.79,1.46,1.68],[1,0,0],.192,.032);for(let y of [1.25,1.67])box(E,s*.79,y,1.68,.05,.04,.375)}
bar(D,[0,2.42,.83],[0,2.93,.83],.13);for(let y of [2.49,2.59,2.78])ring(E,[0,y,.83],[0,1,0],.14,.022);paint(W).cylinder([0,1.28,1.89],[0,1.83,3.46],.32,.11,24);bar(E,[0,1.48,3.29],[0,2.27,3.52],.084);box(G,0,1.58,3.08,1.45,.066,.31)
}
