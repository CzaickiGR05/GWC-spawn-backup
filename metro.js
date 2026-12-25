export const stops=[['Beta Force HQ',330,-218],['Burning Building and Jewelry Store',192,47],['DevTech Building',342,390],['Edna’s Mansion',520,-490],['Movie Theater',-226,46],['Municiberg Chapel',-50,-25],['New Parr Home',932,-351],['Nomanisan Island',1020,540],['Parr Family Home',-741,18],['School & Stadium',-448,-123],['Insuricare HQ',544,216],['Municiberg Bank',-174,221],['Rail Yard',-510,425],['Everjust Harbor',-60,356]]
// Survey units: 2 m per plan unit, east and south positive. Door positions, not label centers.
const P=([x,z])=>[2*x-1100,2*z-720],M=p=>p.map(P)
export const coast=M([[53,373],[78,328],[93,289],[131,247],[121,196],[87,163],[117,109],[128,83],[198,69],[227,82],[311,43],[350,48],[379,77],[429,78],[449,100],[455,133],[542,151],[615,151],[649,106],[687,86],[745,89],[788,62],[859,67],[904,104],[916,139],[960,151],[999,125],[1071,151],[1115,219],[1086,258],[1043,276],[1036,344],[990,360],[942,352],[906,377],[881,411],[898,479],[860,540],[757,580],[688,588],[674,554],[541,536],[473,599],[408,631],[336,689],[318,675],[289,688],[223,678],[198,639],[124,624],[99,573],[118,513],[95,449],[72,423]])
export const isle=M([[946,604],[992,557],[1015,520],[1052,507],[1086,538],[1135,522],[1163,550],[1220,501],[1269,543],[1240,589],[1270,623],[1264,675],[1201,707],[1159,695],[1141,659],[1100,666],[1068,698],[995,682],[972,646]])
const {min,max,hypot,sin,cos}=Math,S=x=>{x=min(1,max(0,x));return x*x*(3-2*x)}
function shore(x,z,row){let d=1e9,inside=false;for(let i=0,j=row.length-1;i<row.length;j=i++){let [a,b]=row[i],[c,e]=row[j];if((b>z)!=(e>z)&&x<a+(z-b)*(c-a)/(e-b))inside=!inside;let u=c-a,v=e-b,t=min(1,max(0,((x-a)*u+(z-b)*v)/(u*u+v*v)));d=min(d,(x-a-u*t)**2+(z-b-v*t)**2)}return Math.sqrt(d)*(inside?1:-1)}
export function height(x,z){if(x< -1100||x>1570||z< -750||z>800)return -50
let n=sin(x*.028+z*.016)*5+sin(z*.071)*2+sin(x*.13-z*.08)*2
if(x>740&&z>220){let d=shore(x,z,isle)+n,r=hypot(x-1140,z-410);let lagoon=S((46-hypot(x-1140,z-607))/21)*S((z-575)/12);return (1-lagoon)*(max(-50,min(5,d*.25))+S(d/62)*S((hypot(x-1020,z-540)-26)/33)*((147+n*1.4+12*sin(Math.atan2(z-410,x-1140)*13+r*.026))*S((179-r+n*1.8)/129)-49*S((37-r)/13)+38*S((74-hypot(x-1140,z-553))/36)+34*S((86-hypot(x-1310,z-407))/48)+S((520-z)/90)*max(0,n)))-lagoon*3}
let d=shore(x,z,coast)+n*(z>320?.25:1),h=5+S((-x-350)/250)*(2+2*sin(z*.019)+1.6*cos(x*.023))+31*Math.max(S((-z-120)/104),S((109-hypot(x-330,z+240))/51))*S((x-48)/214)+11*S((-877-x)/68);h+=(5-h)*S((132-Math.max(Math.abs(x+450),Math.abs(z+234)))/25);h+=(7.35-h)*S((28-Math.abs(x+741))/8)*S((26-Math.abs(z-11))/7);return max(-50,min(h,d*.29+S((h-6)/20)*max(0,d)*.74))}
function survey(){const streets=[]
function curve(p){let a=[];for(let i=0;i<p.length;i++){let [x,z]=p[i],b=p[(i+1)%p.length],c=p[(i+2)%p.length];for(let j=0;j<10;j++){let t=j/10,u=1-t;a.push([x*u*u/2+b[0]*(.5+t*u)+c[0]*t*t/2,z*u*u/2+b[1]*(.5+t*u)+c[1]*t*t/2])}}return [...a,a[0]]}
const loop=curve(M([[284,406],[302,343],[451,230],[628,234],[714,137],[835,181],[945,178],[1016,234],[990,309],[890,313],[852,358],[852,492],[743,533],[646,467],[494,468],[398,520]]))
const road=(...p)=>streets.push(M(p)),ring=(...p)=>streets.push(curve(M(p)))
for(let z of [355,392,423,476,503])road([410,z],[850,z]);for(let x of [455,492,555,584,630,675,717,760,804,850])road([x,x<630?314:355],[x,x===850?485:x===717?503:523])
for(let z of [190,230,268,314])road([470,z],[614,z]);for(let x of [492,534,584])road([x,190],[x,314]);road([630,314],[759,314],[827,254],[922,325],[850,389]);road([760,355],[851,269]);road([804,355],[875,283]);road([830,355],[886,301]);road([760,314],[804,355]);road([614,190],[614,314],[630,314],[630,355]);road([614,268],[675,268],[702,258],[732,258],[760,282],[760,314]);road([614,190],[689,133],[779,164],[810,134],[810,123]);road([779,164],[916,189],[1009,208],[1000,187]);road([916,189],[916,225]);
ring([144,162],[140,96],[226,106],[326,57],[359,107],[239,206],[206,242],[156,203]);ring([175,148],[189,118],[247,123],[332,70],[319,110],[210,183]);road([175,148],[144,162],[195,222],[268,302],[364,367],[410,389]);road([326,93],[422,124],[470,190]);road([195,222],[304,125],[326,93]);road([305,125],[359,104],[452,218],[470,230]);road([327,163],[388,127]);road([351,187],[416,151]);road([379,214],[443,177]);road([470,190],[470,314],[410,355],[364,313],[470,230]);road([410,355],[410,389],[328,467]);road([364,313],[291,371],[268,302],[201,247],[195,222]);road([364,367],[470,268]);road([410,421],[358,467],[410,503]);
ring([138,591],[178,559],[305,491],[416,537],[544,515],[664,510],[720,545],[872,487],[870,368],[978,307],[1019,224],[924,192],[798,166],[688,132],[600,203],[469,184],[384,82],[274,149],[205,210],[139,302],[98,382],[158,454],[175,531]);
for(let r of [34,64,90])ring(...Array.from({length:16},(_,i)=>[191+r*cos(i*.392699),380+1.32*r*sin(i*.392699)]));road([130,379],[174,379],[281,379],[291,371]);road([191,335],[191,260],[195,222]);road([191,425],[191,500],[328,467],[410,421]);road([281,379],[281,469],[205,581],[220,625],[292,650],[474,544],[534,503]);road([205,581],[283,510],[410,503]);road([410,448],[474,544]);road([320,510],[295,537],[295,554]);road([410,476],[336,476]);road([410,503],[410,355]);road([492,503],[510,526]);road([675,503],[694,556],[760,558],[760,523]);road([850,314],[918,268],[972,302]);for(let r of [36,67])ring(...Array.from({length:14},(_,i)=>[918+r*cos(i*.4488),268+.84*r*sin(i*.4488)]));road([918,268],[918,213]);road([382,312],[320,312],[256,232],[280,183]);
road([993,609],[1042,661],[1079,639],[1095,612],[1111,593],[1154,593],[1174,608],[1200,615],[1200,598]);road([1020,636],[1020,640]);
return {streets,loop}}
export const {streets,loop}=survey()
export const runway=M([[986,609],[1048,670]])

export function trackY(x,z){return 23+31*Math.max(S((-z-120)/104),S((109-hypot(x-330,z+240))/51))*S((x-48)/214)}
export function route(path){let a=[0];for(let i=1;i<path.length;i++)a.push(a[i-1]+hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]));let L=a[a.length-1];return u=>{u=(u%L+L)%L;let j=1;while(a[j]<u)j++;let [x,z]=path[j-1],[X,Z]=path[j],f=(u-a[j-1])/(a[j]-a[j-1]);return [x+(X-x)*f,z+(Z-z)*f,Math.atan2(x-X,z-Z)]}}
// Same 50m candidate box as the survey, indexed once instead of scanning every road for every lot.
function indexSurvey(paths){
 const grid=new Map()
 for(let row of paths)for(let j=1;j<row.length;j++){
  const [a,b]=row[j-1],[c,e]=row[j],pair=[row[j-1],row[j]]
  for(let i=Math.floor((min(a,c)-50)/64);i<=Math.floor((max(a,c)+50)/64);i++)for(let k=Math.floor((min(b,e)-50)/64);k<=Math.floor((max(b,e)+50)/64);k++){
   const id=i*4096+k;if(!grid.has(id))grid.set(id,[]);grid.get(id).push(pair)
  }
 }
 return grid
}
const streetGrid=indexSurvey(streets)
export function clear(x,z,paths=streets){if(paths===streets)paths=streetGrid.get(Math.floor(x/64)*4096+Math.floor(z/64))||[];let d=1e8;for(let row of paths)for(let j=1;j<row.length;j++){let [a,b]=row[j-1],[c,e]=row[j];if(x<min(a,c)-50||x>max(a,c)+50||z<min(b,e)-50||z>max(b,e)+50)continue;let u=c-a,v=e-b,t=min(1,max(0,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));d=min(d,(x-a-u*t)**2+(z-b-v*t)**2)}return Math.sqrt(d)}
