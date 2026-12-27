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
export const links=[[-240,-600,-240,-120],[240,-600,240,-120],[-360,120,-360,600],[600,-600,600,0],[360,600,840,600],[-840,-600,360,-600],[-600,-840,-600,-600],[-480,-600,-480,-360],[-480,-360,-240,-360],[600,-360,960,-360],[600,-600,840,-600],[840,-600,840,-360],[840,480,840,600],[840,480,960,480],[240,120,240,720]]
export const lots=[]
for(let [x0,x1,z0,z1] of [[-360,600,-240,240],[-720,360,480,840]]){for(let x=x0;x<=x1;x+=120){links.push([x,z0,x,z1]);if(x<x1)for(let z=z0;z<z1;z+=120)lots.push([x+60,z+60])}for(let z=z0;z<=z1;z+=120)links.push([x0,z,x1,z])}
export function elevation(x,z){let d=-200;for(let [u,v,w,h] of shapes)d=Math.max(d,Math.min(w-Math.abs(x-u),h-Math.abs(z-v),(.96-Math.hypot((x-u)/w,(z-v)/h)*.75)*h));let y=Math.min(6,(d+Math.sin(.053*x+.017*z)*6)*.34);if(x> -824&&x< -736&&z> -795&&z< -716)return 6;if(z< -370&&x<480){y+=Math.max(0,Math.min(1,(d-25)/48,(Math.abs(z+600)-17)/55,(Math.abs(x+600)-17)/60,(Math.abs(x+240)-20)/55,(Math.abs(x-240)-20)/55,(Math.abs(x+480)-18)/50))*48*(.6+.4*Math.sin(x*.021+z*.032));y=Math.min(y,(Math.hypot(x+60,z+660)-42)*.5)}for(let i=0;i<26;i++){let o=sites[i];if(o.k==='lake')continue;let r=Math.max(Math.abs(x-o.x),Math.abs(z-o.z));if(r<67)return 6+(y-6)*Math.max(0,(r-50)/17)}return Math.max(-48,y)}
