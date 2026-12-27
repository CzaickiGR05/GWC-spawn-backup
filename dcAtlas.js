// name, east, south, architecture. Streets on 120m centres.
const rows=`Wayne Manor / Batcave|1860|420|bat
Castle Bat|1740|420|castle
Ace Chemical Processing Plant|2340|900|plant
Arkham Botanical Gardens|1620|660|dome
GothCorp|1980|780|spire
Gotham Cemetery|1740|660|park
Gotham City Clocktower|2100|900|clock
Gotham City National Bank|1980|1020|bank
Gotham Opera House|1860|1020|hall
Gotham University|1740|1140|hall
Elliot Memorial Hospital|2220|1020|office
Iceberg Lounge|1620|900|ice
Joker's Funland|2340|1140|wheel
Monarch Theater|2100|1140|hall
Sacred Cathedral of St. Dumas|1860|1140|castle
Ayers Island Power Plant|2700|900|plant
Blackgate Penitentiary|2700|540|jail
Blüdhaven|2100|1620|spire
LexCorp HQ|1740|-780|lex
Amertek Industries|2220|-1020|plant
Booster Gold Incorporated Mansion|2340|-660|villa
Project Cadmus|1740|-1140|plant
Cadmus Black Site Lab|1620|-1020|dome
Holt Industries|2100|-780|spire
KTMJ Accounting Firm|2220|-540|office
Peabody, Dicker and Pending|2100|-420|office
Warriors|1740|-420|villa
Greenwich Village|1620|-540|villa
Trylon and Perisphere|2100|-540|fair
Hudson Nuclear Facility|1980|-1260|plant
Sing Sing|2100|-1260|jail
Secret Sanctuary|1500|-780|bat2
Flash Museum|60|-180|flash
Central City Bank|-60|-300|bank
S.T.A.R. Labs HQ|-180|-180|spire
Iron Heights|420|-540|jail
Ernest Hemingway High School|-300|60|hall
Fort Knox Self Storage|300|180|plant
Slaughter Swamp|-420|780|park
Hall of Doom|-180|780|doom
Belle Reve|60|1020|jail
Houma|300|780|villa
House of Mystery|420|660|castle
Tower of Fate|540|900|gold
White Dragon Suburban House|-2220|-1140|villa
Fennel Fields|-1860|-1020|barn
Shadowcrest|-2460|-900|castle
Queen Tower|-2100|-420|spire
Jump City High School|-1860|-180|hall
Titans Tower|-1380|-180|titans
Beetle Cave|-2460|420|bat2
Sector 911|-2220|660|jail
Fortress of Solitude|-660|-2340|fort
Doghouse of Solitude|-540|-2340|dog
Z'onn Z'orr|-300|-2100|crystal
The Kremlin|660|-2220|castle
Pokolistan Castle|900|-2460|castle
Checkmate Headquarters|420|-2340|castle
Nanda Parbat|180|-2700|hall
Paradise Island / Themyscira|-2340|1500|hall
Honolulu|-1740|1740|spire
Peña Duro|-2220|2100|jail
Jotunheim|-1500|2220|office
Blackhawk Island|-1140|1500|hangar
Zandia|-1020|2340|villa
Shiruta|3540|1380|gold
'Eth Alth'eban|3780|1020|castle
Atlantis|900|1740|sea
Daily Planet|1860|-660|planet
Hall of Justice|1980|-540|hall
Smallville / Kent Farm|540|-180|barn
Coast City / Ferris Airfield|-1860|540|hangar
Centennial Park|1860|-540|park
Arkham Asylum|1620|540|jail
GCPD Headquarters|1980|900|office
Gotham Harbor & Narrows|1860|300|dock
Metropolis Harbor|1980|-180|dock
Suicide Slums|2220|-300|villa
Evergreen|-2100|-900|villa
Star City Glades|-2220|-300|park
Keystone City|-420|-180|plant`
export const sites=rows.split('\n').map((r,i)=>{let [name,x,z,k]=r.split('|');return {name,x:+x,z:+z,k,id:name.toLowerCase().replace(/[^a-z0-9]+/g,'_'),category:i<68&&k!=='dog'?'OWL':'Hub',fastTravelEnabled:true,playSpaceId:21}})
const islands=[[1990,-760,640,760],[1980,835,630,660],[2100,1650,365,180],[2700,900,112,105],[2700,540,105,100],[0,0,990,960],[50,800,740,480],[-2180,-430,640,1070],[-2120,430,690,570],[-1380,-180,96,100],[0,-2380,1450,570],[3600,1250,550,830],...sites.slice(59,65).map(o=>[o.x,o.z,o.k==='hangar'?440:275,230])]
export const links=[[840,0,2040,0],[2040,-360,2040,480],[720,360,1680,360],[-1920,0,-720,0],[-1800,-120,-1320,-120],[2040,1200,2040,1680],[2280,960,2760,960],[2400,600,2760,600],[0,360,0,1080]]
export function elevation(x,z){let d=-500;for(let [u,v,w,h] of islands){if(Math.abs(x-u)>w+160||Math.abs(z-v)>h+160)continue;d=Math.max(d,(1-Math.hypot((x-u)/w,(z-v)/h))*Math.min(w,h))}let a=Math.sin(x*.03+z*.017)*9+Math.cos(z*.053)*6;let h=Math.min(6,(d+a)*.21);if(z>510&&z<1180&&Math.abs(x)<700)h-=Math.max(0,Math.sin(x*.021+z*.011))*12;let ridge=z< -1750?240:x>3000||x< -2250?91:36;h+=Math.min(1,Math.max(0,(d-45)/92))*ridge*Math.pow(.5+.25*Math.sin(x*.012+z*.008)+.25*Math.cos(z*.018-x*.009),2);if(x>1400&&x<2500&&z> -1300&&z<1350||Math.abs(x)<700&&Math.abs(z)<510||x< -1600&&x> -2500&&z> -630&&z<730)h=Math.min(h,6);if(h!==6)for(let o of sites){if(o.k==="sea")continue;let r=Math.max(Math.abs(x-o.x)/(o.k==='hangar'?6:1),Math.abs(z-o.z));if(r<98)return h+(6-h)*Math.min(1,(98-r)/35)}return Math.max(-48,h)}
