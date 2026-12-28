// The survey is traced in reference coordinates. One chart unit spans two metres.
export const key='nacho_libre_oaxaca', S=22
const {sin,cos,min,max,abs,hypot,sqrt,floor}=Math,cl=x=>max(0,min(1,x)),smooth=x=>cl(x)**2*(3-2*cl(x)),mix=(a,b,t)=>a+(b-a)*t
export const xy=([u,v])=>[2*u-1024,2*v-576]
export const coast=[[86,242],[108,206],[135,200],[125,142],[167,112],[219,93],[254,111],[256,73],[302,52],[338,72],[395,46],[439,76],[492,72],[521,55],[559,75],[587,38],[656,26],[671,51],[725,49],[776,75],[812,63],[892,133],[911,237],[881,305],[917,356],[928,414],[882,436],[852,493],[812,527],[770,509],[716,542],[655,507],[598,488],[499,494],[421,506],[375,539],[310,511],[275,500],[225,516],[238,480],[219,450],[182,425],[143,439],[122,412],[143,352],[96,350],[122,288],[85,270],[86,242]].map(xy)
// Uniform cells limit the work per column, including in the shared vehicle solver.
const shoreGrid={},lanes={},cell=(x,z)=>floor(x/64)+256*floor(z/64)
function index(g,a,b,w,kind=0,y=0,Y=0){let [x,z]=a,[u,v]=b,L=u-x,D=v-z,e=[x,z,L,D,1/(L*L+D*D||1),kind,y,Y-y];for(let i=floor((min(x,u)-w)/64);i<=floor((max(x,u)+w)/64);i++)for(let j=floor((min(z,v)-w)/64);j<=floor((max(z,v)+w)/64);j++)(g[i+256*j]??=[]).push(e)}
const bands={}
for(let i=1;i<coast.length;i++){let a=coast[i-1],b=coast[i];index(shoreGrid,a,b,134);for(let j=floor(min(a[1],b[1])/64);j<=floor(max(a[1],b[1])/64);j++)(bands[j]??=[]).push([a[0],a[1],b[0],b[1]])}
const none=[]
export function shore(x,z){let d=134**2,inside=false
 for(let [a,b,c,e] of bands[floor(z/64)]||none)if((z>b)!=(z>e)&&x<a+(c-a)*(z-b)/(e-b))inside=!inside
 for(let [a,b,c,e,f] of shoreGrid[cell(x,z)]||none){let t=cl(((x-a)*c+(z-b)*e)*f);d=min(d,(x-a-t*c)**2+(z-b-t*e)**2)}
 return (inside?1:-1)*sqrt(d)+4*sin(x*.061+z*.037)+2.3*cos(x*.128-z*.105)+sin(x*.34+z*.19)}
export const routes=[
[1,[[144,328,10],[147,370,7],[167,391,6],[219,395,6],[250,412,6],[292,469,5],[320,480,5],[357,488,6],[382,483,6],[422,456,6],[455,447,6],[665,447,6],[693,468,6],[725,478,7],[745,467,10],[758,436,14],[780,418,17],[811,447,18]]],
[1,[[457,447,6],[457,382,6],[477,355,6],[546,355,6],[569,349,6],[655,349,6],[669,373,6],[669,447,6]]],
[1,[[457,382,6],[412,331,10],[394,298,12],[362,283,15],[308,292,16],[276,276,18],[265,279,18],[256,281,18]]],
[2,[[256,281,18],[240,280,18],[226,269,18],[219,248,18],[224,196,25],[249,160,24],[284,152,19],[313,180,14],[346,208,12],[406,176,19],[456,189,18],[492,221,14],[512,269,11],[556,331,6],[558,354,6]]],
[2,[[147,370,7],[143,283,15],[138,198,19],[166,157,21],[211,141,23],[249,160,24],[292,100,29],[368,85,31],[428,111,32],[456,189,18]]],
[2,[[250,412,6],[283,386,7],[322,391,7],[348,406,6],[396,432,6],[422,456,6]]],
[2,[[276,276,18],[261,310,16],[288,356,10],[322,391,7],[345,373,8],[395,369,9],[412,331,10]]],
[2,[[362,283,15],[432,260,12],[512,269,11],[590,267,10],[638,293,9],[632,349,6]]],
[2,[[638,293,9],[679,304,9],[729,315,9],[740,320,9],[780,319,10],[836,306,15],[854,374,16],[780,418,17]]],
[2,[[669,373,6],[709,347,7],[729,315,9],[724,309,9],[726,302,10],[777,253,14],[834,247,17],[855,183,23],[819,147,30],[816,127,30],[814,102,30],[814,93,30]]],
[2,[[638,293,9],[669,244,13],[705,226,16],[752,241,18],[761,224,21],[731,199,24],[762,184,27],[798,183,30],[819,147,30]]],
[2,[[492,221,14],[540,210,18],[584,219,21],[622,156,30],[683,143,31],[731,199,24]]],
[2,[[584,219,21],[627,223,16],[669,244,13]]],
].map(([id,pts])=>[id,pts.map(([u,v,h])=>[u*2-1024,v*2-576,h])])
for(let [id,r] of routes)for(let i=1;i<r.length;i++)index(lanes,r[i-1],r[i],35,id,r[i-1][2],r[i][2])
// Give the whole mesa, not just its centre or four samples, a clear shoulder.
export function clearShoulder(x,z,r){
 for(let [a,b,c,e,f,k] of lanes[cell(x,z)]||none){let t=cl(((x-a)*c+(z-b)*e)*f);if((x-a-t*c)**2+(z-b-t*e)**2<(r+(k===1?7.5:5.8))**2)return false}
 return true
}
export function loose(x,z){if((x>22&&x<325&&z>100&&z<318)||(x> -114&&x<22&&z>144&&z<310))return 0
 for(let [a,b,c,e,f,k] of lanes[cell(x,z)]||none){let t=cl(((x-a)*c+(z-b)*e)*f);if((x-a-t*c)**2+(z-b-t*e)**2<(k===1?37:20))return k===1?0:.32}return .92}
// Ground levels in metres, also used by the footprints and map pins.
export const pads=[[ -510,-37,49,55,18],[-28,222,61,57,6],[604,-404,49,66,30],[168,224,166,103,6],[588,356,42,34,18],[366,184,22,22,6],[438,48,26,20,9],[-345,-185,19,18,13],[-334,165,40,36,8],[-569,263,26,21,5],[-40,-4,163,26,11],[30,348,152,14,5.7]]
const levels={};for(let p of pads){let [x,z,w,d]=p;for(let i=floor((x-w-40)/64);i<=floor((x+w+40)/64);i++)for(let j=floor((z-d-40)/64);j<=floor((z+d+40)/64);j++)(levels[i+j*256]??=[]).push(p)}
export function riverX(t){return -350-141*t-10*sin(t*11)}
function nestCoast(x,z){
 // A sheer outcrop down to the tide mark, the older foothills end inland of it.
 let u=x-604,v=z+431,n=sin(x*.27+z*.18)+.47*cos(x*.48-z*.31)
 let apron=max((abs(u+1.5)-42.5),-v-26)
 let back=max(abs(u+9)-20,-v-37),flute=max(abs(u-13)-11,-v-35)
 let rim=min(apron,back,flute)+n*1.31
 return max(-35,min(30,30-6.8*max(0,rim)))
}
export function height(x,z){if(abs(x)>1100||abs(z)>700)return -35
 if(x>492&&x<716&&z< -360&&z> -534){let q=nestCoast(x,z),blend=smooth((z+534)/36)*smooth((-z-360)/38)*smooth((112-abs(x-604))/42);if(blend===1)return q}
 let d=shore(x,z),idx=cell(x,z),bad=smooth((-z-54)/150),west=smooth((-x-250)/230),east=smooth((x-430)/230),high=max(bad,west*.68,east*.61)
 let n=sin(x*.023+z*.017)+.56*cos(z*.056+x*.026)+.24*sin(x*.107-z*.092),h=11-.014*z+east*7+high*(11+15*n+6*cos(x*.048-z*.009))+1.1*n+.12*sin(z*.23)*sin(x*.18)
 h=max(5,h)-4.2*smooth(1-abs(z-57-19*sin(x*.02))/12)*smooth((x-272)/80)
 let cliffs=max(bad,east),coastal=d*mix(.133,1.85,cliffs);h=d<0?max(-35,d*.52):mix(min(h,coastal),h,smooth((d-24)/74))
 let minD=1e5,rh=0,width=0
 for(let [a,b,c,e,f,k,y,l] of lanes[idx]||none){let t=cl(((x-a)*c+(z-b)*e)*f),q=(x-a-t*c)**2+(z-b-t*e)**2;if(q<minD){minD=q;rh=y+l*t;width=k===1?8:5.8}}
 if(minD<1225)h=mix(rh,h,smooth((sqrt(minD)-width)/(35-width)))
 for(let [u,v,w,l,Y] of levels[idx]||none){let q=max(abs(x-u)-w,abs(z-v)-l);h=mix(Y,h,smooth(max(0,q)/36))}
 if(z< -176&&x< -307&&x> -540){let t=cl((-z-185)/280),q=abs(x-riverX(t));let bed=12.48-t*13.3+1.1*smooth((q-3.7)/3.5),wet=smooth((t+.022)*19)*smooth((38-q)/32);let track=smooth((sqrt(minD)-5.75)/12);h=mix(h,bed,wet*track)}
 if(x>492&&x<716&&z< -360&&z> -534){let blend=smooth((z+534)/36)*smooth((-z-360)/38)*smooth((112-abs(x-604))/42);h=mix(h,nestCoast(x,z),blend)}
 if(x>490&&x<722&&z< -486)h=min(h,-(abs(z)-486)*.45)
 if(z< -455&&x< -300&&x> -540)h=min(h,d*.55)
 return h}
export const entries=[[-497,-4,'Oaxaca Monastery Orphanage',.51],[-28,247,"Ramses' Ring"],[604,-390,'Eagle Nest Cliff'],[144,234,'Oaxaca Town Center & Mercado',.9],[588,378,"Ramses' Mansion & Party Villa"],[366,195,'Back-Alley Lucha Ring'],[438,58,"Esqueleto's Camp"],[-342,-173,'Baptismal River'],[-334,173,'Agave Ranchos'],[-569,276,'Puerto Oaxaca Fishing Cove'],[-23,-6,'Central Oaxacan Valley'],[191,-262,'Northern Red-Rock Badlands'],[27,375,'Southern Beaches'],[700,84,'Eastern Sea Bluffs'],[-621,-26,'Western Foothills']].map(([x,z,n,r=0])=>[x,z,n,r,height(x,z)+1.15])
export const sites=entries.map(([x,z,name,r,y],i)=>({x,z,name,r,y,at:[S,x,y,z],profileKey:key,playSpaceId:S,category:i<3?'OWL':i<10?'Area':'Region'}))
