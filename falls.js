export const stops=[['Kingston Falls Town Square',-600,17],['Peltzer House',-840,8],['YMCA',-360,-112],['Kingston Cinema',-541.35,-51.4],["Dorry’s Tavern",-840,128],['High School',-600,248],['Department Store',-480,128],['Kingston Bridge',0,0],['Clamp Center',600,-112],["Chinatown & Mr. Wing’s Shop",600,128],["Billy & Kate’s Apartment",960,8],['Midtown Waterfront',840,360]]
export function coast(x,z){return 1-Math.pow(Math.abs((Math.abs(x)-640)/535),2.6)-Math.pow(Math.abs(z/465),2.6)+Math.sin(x*.024+z*.018)*.067+Math.sin(x*.051-z*.04)*.039}
export function hill(x,z){if(Math.abs(x+360)<6&&Math.abs(z+144)<10)return 1;let e=coast(x,z);let grade=Math.min(1,Math.max(0,(Math.abs(z)-12)/18))*Math.min(1,Math.max(0,Math.abs(z)-305,-1068-x,x+164,.14*100-e*100)/30);return Math.max(-38,Math.min(e*53,4+(x<0?grade*Math.max(0,Math.min(1,(.48-e)*3))*Math.min(1,Math.abs(z)/110)*(24+14*Math.sin(x*.027)+10*Math.cos(z*.038)):0)))}
let shift=0
export function hour(){return (16+time.now/45+shift)%24}
export function wait(){let h=hour();shift+= (h<6?12:h<16?18:25)-h}
export function light(){let h=hour(),day=h>=6&&h<18.5,u=day?(h-6)/12.5:((h+5.5)%24)/11.5,a=Math.sin(u*Math.PI);return {sun:[-.035-a*(day?1.12:.51),1.5-3*u,0],intensity:day?1.15+2*a:.24}}
export function wet(x,y,z){return y<.6||y<5.4&&(Math.abs(x+360)<6&&Math.abs(z+144)<10||Math.hypot(x-600,z+161)<4||Math.hypot((x-608)/3.6,(z-104)/1.85)<.93)}

export const quays=[[453,420],[515,455],[577,438],[639,432],[701,427],[763,452],[825,432],[887,397],[949,382]]
export function pierDeck(x,z){if(x>440&&z>=382)for(let [a,b] of quays)if(Math.abs(a-x)<9.5&&z>=b&&z<=b+108)return true;return false}
