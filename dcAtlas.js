import {grade,lane} from './ridgeDrive'
const rows=`Wayne Manor/Batcave|-780|-660|manor
Castle Bat|-540|-900|castle
Gotham University|-420|-420|college
Gotham Cemetery|180|-660|grave
Gotham City Clocktower|-180|-60|clock
Gotham City National Bank|-300|60|bank
Gotham Opera House|-60|60|opera
Monarch Theater|-180|180|neon
Elliot Memorial Hospital|-60|-180|med
GothCorp|300|-180|glass
Sacred Cathedral of St. Dumas|300|-60|church
Iceberg Lounge|60|180|club
Joker's Funland|540|60|wheel
Ace Chemical Processing Plant|-660|540|ace
Ayers Island Power Plant|300|780|power
Arkham Botanical Gardens|660|-540|garden
Blackgate Penitentiary|900|540|jail
Arkham Asylum|900|-420|asylum
Wayne Tower|300|180|wayne
GCPD Headquarters|420|180|cop
Robinson Park|-60|-660|lake
Tricorner Yards|-420|660|yard
Burnley / Old Gotham|-60|660|brick
Gotham Shipping Docks|60|780|yard
The Bowery|420|60|brick
Amusement Mile|540|-60|neon
Kane Bridge|-240|-300|bridge
Sprang Bridge|240|-300|bridge
Tricorner Bridge|-360|360|bridge
Arkham Causeway|600|-120|bridge
Blackgate Causeway|600|600|bridge
Bristol Ridge Road|-480|-600|bridge`
export const sites=rows.split('\n').map((r,i)=>{let [name,x,z,k]=r.split('|');return {name,x:+x,z:+z,k,id:name.toLowerCase().replace(/[^a-z0-9]+/g,'_'),category:i<17?'OWL':'Hub',fastTravelEnabled:true,playSpaceId:21}})
const shapes=[[-180,-690,628,252],[-780,-660,125,119],[-540,-900,155,122],[-420,-420,148,102],[60,0,492,192],[-570,590,175,150],[-125,650,452,137],[790,-473,174,140],[900,540,138,130]]
export const links=[[-240,-600,-240,-120],[240,-600,240,-120],[-360,120,-360,600],[600,-600,600,0],[360,600,840,600],[-600,-600,360,-600],[-600,-840,-600,-600],[-480,-600,-480,-360],[-480,-360,-240,-360],[600,-360,960,-360],[600,-600,840,-600],[840,-600,840,-360],[840,480,840,600],[840,480,960,480],[240,120,240,720]]
export const lots=[]
for(let [x0,x1,z0,z1] of [[-360,600,-240,240],[-720,360,480,840]]){for(let x=x0;x<=x1;x+=120){links.push([x,z0,x,z1]);if(x<x1)for(let z=z0;z<z1;z+=120)lots.push([x+60,z+60])}for(let z=z0;z<=z1;z+=120)links.push([x0,z,x1,z])}
export function elevation(x,z){let d=shore(x,z);let y=Math.min(6,d*.51);if(z< -370&&x<480){y+=Math.max(0,Math.min(1,(d-25)/48,(Math.abs(z+600)-17)/55,(Math.abs(x+600)-17)/60,(Math.abs(x+240)-20)/55,(Math.abs(x-240)-20)/55,(Math.abs(x+480)-18)/50))*48*(.6+.4*Math.sin(x*.021+z*.032));y=Math.min(y,(Math.hypot(x+60,z+660)-42)*.5)}for(let i=0;i<26;i++){let o=sites[i];if(o.k==='lake')continue;let r=Math.max(Math.abs(x-o.x),Math.abs(z-o.z));if(o.k==='manor'&&r<151)y=grade(x+780,z+660,y);if(o.k==='manor'){let hillside=y;if(x>-668&&x< -615&&Math.abs(z+700)<24){let f=Math.max(0,Math.min(1,(x+668)/18,(-615-x)/18,(24-Math.abs(z+700))/14));y+=(17-y)*f}if(x> -686&&x< -612&&z> -821&&z< -675){let f=Math.min(1,(x+686)/19,(-675-z)/12,(z+821)/18,(-612-x)/3);let bank=Math.max(0,Math.min(1,(-638-x)/6,(z+726)/13,(-675-z)/12,(x+667)/12));y+=(6+bank*12-y)*f}if(x> -687&&x< -614&&z> -822&&z< -674){
 let d=18*18;for(let j=29;j<=57;j++){let a=lane[j],dx=x+780-a.x,dz=z+660-a.z;d=Math.min(d,dx*dx+dz*dz)}
 let t=Math.max(0,Math.min(1,(Math.sqrt(d)-8)/10));y=hillside+(y-hillside)*t*t*(3-2*t)
}if(r<151||x< -610&&Math.abs(z+700)<25)return y;continue}if(r<67)return 6+(y-6)*Math.max(0,(r-50)/17)}return Math.max(-48,y)}

// Survey loops: headlands, port aprons and ferry slips, clockwise in map view
export const coasts=[
[[-940,-694],[-876,-805],[-703,-844],[-614,-1001],[-492,-1020],[-380,-956],[-163,-1046],[12,-1009],[121,-932],[304,-901],[413,-765],[437,-664],[394,-557],[277,-511],[200,-465],[121,-490],[27,-436],[-155,-402],[-284,-358],[-409,-319],[-511,-341],[-572,-435],[-701,-502],[-825,-519],[-933,-591]],
[[-389,-256],[-300,-285],[-65,-274],[46,-306],[180,-277],[343,-290],[460,-266],[620,-266],[656,-141],[632,-56],[670,64],[634,167],[623,263],[450,281],[321,267],[152,267],[152,294],[10,294],[10,267],[-153,267],[-249,302],[-381,267],[-413,145],[-387,18],[-419,-90]],
[[-776,493],[-708,424],[-546,440],[-509,454],[-266,454],[-266,428],[-126,428],[-126,454],[96,454],[96,441],[322,441],[403,511],[397,689],[433,803],[371,902],[268,939],[179,868],[100,868],[100,909],[-60,909],[-60,868],[-182,868],[-182,907],[-342,907],[-342,868],[-583,868],[-720,888],[-803,785],[-764,656]],
[[532,-546],[570,-635],[675,-680],[774,-647],[885,-671],[984,-608],[1049,-489],[1023,-376],[976,-307],[858,-302],[796,-342],[736,-321],[580,-331],[549,-392]],
[[781,472],[838,411],[954,399],[1040,456],[1064,574],[1002,663],[928,686],[843,652],[793,608],[755,525]]]
function shore(x,z){let n=z>340?(x>620?4:2):z< -300?(x>489?3:0):1;let loop=coasts[n],inside=false,d=1e9;for(let j=0,k=loop.length-1;j<loop.length;k=j++){
let a=loop[j],b=loop[k],u=b[0]-a[0],v=b[1]-a[1],dx=x-a[0],dz=z-a[1];if((a[1]>z)!==(b[1]>z)&&dx<dz*u/v)inside=!inside;let t=Math.max(0,Math.min(1,(dx*u+dz*v)/(u*u+v*v)));d=Math.min(d,(dx-t*u)**2+(dz-t*v)**2)}let rough=n===1||n===2?1:6;return (inside?1:-1)*Math.sqrt(d)+rough*(Math.sin(x*.078+z*.026)+.51*Math.sin(z*.21-x*.132)+.34*Math.cos(x*.31+z*.4))}
