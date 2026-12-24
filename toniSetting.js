const slab=new OffscreenCanvas(512,256),paper=new OffscreenCanvas(256,256),pie=new OffscreenCanvas(256,256)
export const textures={toniVein:{source:slab},toniList:{source:paper},toniPie:{source:pie}}
let seed=7341
const r=()=> (seed=seed*16807%2147483647)/2147483647
const v=slab.getContext('2d');v.fillStyle='#eee6d8';v.fillRect(0,0,512,256)
for(let j=0;j<44;j++){
 let x=r()*730-210;v.beginPath();v.moveTo(x,0);let a=r()*1.3
 for(let y=0;y<270;y+=3){x+=a*3+r()*10-5;v.lineTo(x,y)}
 for(let w of [15,5,.76]){v.lineWidth=w;v.strokeStyle=w>1?'#88796b0a':'#634b4830';v.stroke()}}
const c=paper.getContext('2d');c.fillStyle='#faedd5';c.fillRect(0,0,256,256);c.fillStyle='#88261e';c.textAlign='center';c.font='italic bold 37px Georgia';c.fillText("Little Toni’s",128,49);c.strokeStyle='#982726';c.lineWidth=3;c.strokeRect(8,9,240,239);c.font='bold 14px Georgia';c.fillText('•   DINNER   •',128,75)
for(let i=0;i<2;i++)for(let j=0;j<12;j++){c.fillStyle=j%4?'#382224':'#982726';c.fillRect(22+i*115,92+j*12,65+23*r(),j%4?2:6)}
const p=pie.getContext('2d');p.fillStyle='#ba3815';p.fillRect(0,0,256,256)
function dot(x,y,d,color){p.beginPath();p.arc(x,y,d,0,7);p.fillStyle=color;p.fill()}
for(let j=0;j<860;j++)dot(r()*256,r()*256,r()*12,['#ffdc77','#f6bd59','#e47530','#ffea98'][j%4])
for(let i=0;i<19;i++){let a=i*2.4,x=128+25*Math.sqrt(i)*Math.cos(a),y=128+25*Math.sqrt(i)*Math.sin(a);dot(x,y,15,'#8a2710');dot(x-1,y,12,'#ca3513');for(let j=0;j<9;j++)dot(x+r()*14-7,y+r()*14-7,r()*2,'#ff9c60')}
for(let i=0;i<360;i++)dot(r()*256,r()*256,r()*3,i%4?'#934416':'#436016')
for(let i=0;i<4;i++){p.translate(128,128);p.rotate(Math.PI/4);p.fillStyle='#6d3019';p.fillRect(-1,-128,2,256);p.translate(-128,-128)}
export function dinner(g,k,lod,at,b){
 const near=lod<3,mid=lod<5,n=near?16:9,pi=Math.PI,bistro=k===2,silver='#d8d5c6',ivory='#fff6df',red='#922126'
 const coat=(c,m=0,h=.28)=>g.surface(null).color(c).metalness(m).roughness(h)
 const lat=(c,P,m=0,N=n)=>coat(c,m).lathe(P,N)
 function plate(meal){
 lat(ivory,[[.085,0],[.139,.022],[.141,.027],[.101,.014],[0,.014]])
 if(!mid||!meal)return
 lat(meal===1?'#d4581d':'#59813a',[[.092,.014],[.078,.037],[0,.052]],0,9)
 for(let i=0;i<(near?12:5);i++){
 let x=.059*Math.cos(i*2.4),z=.059*Math.sin(i*2.4)
 if(meal===1&&i<3)coat('#913814').sphere([x,.05,z],.025,7)
 else if(meal===1&&near){coat(i%3?'#ffc85d':'#ffdc78');g.torus([x*.61,.035+i*.002,z*.61],[.3,1,.15],.043,.006,8)}
 else coat(['#abc949','#e83a16','#2b6726','#fff1c7'][i%4]).sphere([x,.045,z],[.026,.016,.023],5)
 }
 }
 function glass(){lat('#c3b6a1',[[.032,0],[.032,.004],[.004,.01],[.004,.089],[.028,.097],[.041,.124]],.59,8);lat('#67141e',[[.041,.124],[.039,.154],[0,.154]],.27,10);lat('#bcae98',[[.039,.154],[.034,.187]],.68,10);if(near)lat(ivory,[[.034,.187],[.032,.189]],.45,10)}
 for(let s of [-1,1])for(let j of [-1,1])at(s*(bistro?.334:.403),0,j*.27,j>0?0:pi,()=>{
 plate(!k?0:(s===j?1:2));if(!mid)return
 at(.12,0,-.173,0,glass)
 at(-.199,0,0,.044,()=>{b(0,0,0,.086,.012,.221,k===1?red:ivory,.005);b(-.02,.012,0,.042,.006,.217,k===1?'#ae2229':'#fffee8');if(near){coat(silver,.78);g.cylinder([0,.021,.102],[0,.022,-.053],.006,.003,6);for(let i=-1;i<=1;i++)g.cylinder([0,.022,-.047],[i*.009,.027,-.094],.003,.001,4)}})
 if(near){coat(silver,.83);g.box([.162,.001,-.112],[.176,.005,.033]);g.box([.164,.001,.009],[.175,.011,.113])}
 })
 if(!k){lat('#965227',[[.187,0],[.192,.021],[0,.021]]);lat('#e49434',[[.176,.02],[.182,.035],[.17,.046],[.158,.039]],0,24);g.save().texture('toniPie').color('#fff');g.cylinder([0,.024,0],[0,.04,0],.16,.162,24);g.restore()}
 else if(mid){lat('#773822',[[.072,0],[.108,.066],[0,.066]]);for(let i=-1;i<=1;i++)coat('#e69a47').sphere([i*.054,.084,0],[.036,.045,.072],9)}
 if(!bistro)at(-.73,0,0,pi/2,()=>{
 b(0,0,0,.292,.019,.157,'#411d17');b(0,.014,-.041,.264,.275,.025,'#381818')
 for(let j of [-1,1]){g.save().texture('toniList').color('#fff');let x=j*.064;g.quad([x-.059,.043,-.027,0,1],[x+.059,.043,-.027,1,1],[x+.059,.282,-.027,1,0],[x-.059,.282,-.027,0,0]);g.restore();at(j*.044,.019,.031,0,()=>{lat(j>0?ivory:'#8d3116',[[.031,0],[.03,.093]],.12,8);lat(silver,[[.032,.093],[.031,.112],[0,.119]],.72,8)})}
 });if(mid&&!bistro)at(-.57,0,.012,pi/2,()=>{lat('#17251b',[[.041,0],[.041,.178],[.016,.214],[.016,.29],[0,.29]],.33,10);lat('#e5c592',[[.042,.051],[.042,.143]],0,10);lat(red,[[.017,.243],[.017,.292],[0,.292]],.21,10)})
}
