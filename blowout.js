import {kickVU} from './loadVU'
import {sound} from './heroMix'
export function bike(t){return t.motorArt===24||t.motorArt===26}
function hub(t,i){let a=t.rotation.y,c=Math.cos(a),s=Math.sin(a),r=t.rims?.[bike(t)?i/2:i]?.at,x=r?.x??(bike(t)?0:i%2?.89:-.89),z=r?.z??((i<2?-1:1)*(bike(t)?.7:1.53))
return [t.at.space,t.at.x+x*c+z*s,t.at.y+(r?.y??.405)+x*Math.sin(t.rotation.z)-z*Math.sin(t.rotation.x),t.at.z+z*c-x*s]}
export function tireHit(t,h,part){if(t.motorArt===1||t.ruined)return false
 for(let i=0;i<(t.motorArt===84?3:4);i+=bike(t)?2:1){let [,x,y,z]=hub(t,i),r=t.motorArt===26?.26:bike(t)?.37:.49,dx=x-h.x,dz=z-h.z,c=Math.cos(t.rotation.y),s=Math.sin(t.rotation.y)
 if(part&&part===t.rims?.[bike(t)?i/2:i]||Math.abs(c*dx-s*dz)<(bike(t)?.145:.205)&&Math.hypot(y-h.y,s*dx+c*dz)<r){pop(t,i);return true}}
 return false}
function pop(t,i){if(t.flats&(1<<i))return
 t.flats=(t.flats||0)|((bike(t)?3:1)<<i);t.flatCount=(t.flatCount||0)+1;t.flat=(t.flat||0)+(bike(t)?0:(i%2?1:-1)*(i<2?1:.55))
 kickVU(t,i%2?1:-1,i<2?-2:2,26);const at=hub(t,i),side=i%2?1:-1,a=t.rotation.y
 if(time.now>(t.lastPop||0)){sound('cdn/sfx-sharp-car-tire-blowout-pop-with-short-air-hiss.mp3',at,{gain:1.8});sound('cdn/sfx-heavy-dull-vehicle-body-collision.mp3',at,{rate:1.85});t.lastPop=time.now+.08}
 for(let j=0;j<12;j++)spawn({at,passable:true,rotation:[j,j*2,0],size:[.04,.025,.063],color:[.21,.01,80],strikeFX:{shape:5,life:.55,speed:[side*3*Math.cos(a)+Math.sin(j)*2,Math.random()*3,-side*3*Math.sin(a)+Math.cos(j)*2]},ends:time.now+.55})
}
export function burstNear(x,y,z,r,space=mainCamera.at.space){for(let t of near([space,x,y,z],r+3,'motorArt'))if(t.motorArt!==1)for(let i=0;i<(t.motorArt===84?3:4);i+=bike(t)?2:1){let [,X,Y,Z]=hub(t,i);if(Math.hypot(X-x,Y-y,Z-z)<r)pop(t,i)}}
export function tireShot(o,d,l,h){let best=l,car=null,index=0
 for(let t of having('motorArt')){if(t.at.space!==o.space||t.motorArt===1||t.ruined)continue
 let rad=t.motorArt===26?.245:bike(t)?.35:.425,th=bike(t)?.125:.22,c=Math.cos(t.rotation.y),s=Math.sin(t.rotation.y),u=(c*d[0]-s*d[2])/th,v=d[1]/rad,w=(s*d[0]+c*d[2])/rad,a=u*u+v*v+w*w
 for(let i=0;i<(t.motorArt===84?3:4);i+=bike(t)?2:1){let [,X,Y,Z]=hub(t,i),x=((o.x-X)*c-(o.z-Z)*s)/th,y=(o.y-Y)/rad,z=((o.x-X)*s+(o.z-Z)*c)/rad,b=x*u+y*v+z*w,disc=b*b-a*(x*x+y*y+z*z-1)
 if(disc<0)continue;let dist=(-b-Math.sqrt(disc))/a
 if(dist>0&&(dist<best||!car&&dist<best+.16&&(h?.thing===t||h?.thing?.at?.parent===t))){car=t;index=i;best=dist}}
 }if(!car)return null;pop(car,index);return {x:o.x+d[0]*best,y:o.y+d[1]*best,z:o.z+d[2]*best}}
import {roadsD} from './land/ground'
export const schema='range'
const tune=spawn({blowout:{value:.19,min:.06,max:.55}})
export function rimGrip(){return tune.blowout.value}
let scrape=null
export function quiet(){if(scrape)scrape.stop(.1);scrape=null}
export function grind(t,v,u,water){
 const speed=Math.hypot(v,u)
 if(!t.flatCount||speed<.6||water>.08){quiet();return}
 let count=0,a=t.rotation.y,c=Math.cos(a),s=Math.sin(a),emit=time.now>(t.lastSparks||0)
 for(let i=0;i<(t.motorArt===84?3:4);i+=bike(t)?2:1)if(t.flats&(1<<i)){
 let [,x,y,z]=hub(t,i),floor=t.contacts?.[i]
 if(floor==null||y-floor>.42||t.at.space===1&&roadsD(x,z)>3.94||Math.abs(x-380)<5&&z>41&&z<81)continue
 count++
 if(emit&&speed>2.1)for(let j=0;j<3;j++){
 let k=Math.random()*.48,life=.16+Math.random()*.21
 spawn({passable:true,at:[t.at.space,x,floor+.045,z],rotation:[.21+Math.random()*.28,a+Math.atan2(-u,v)+Math.random()*.5-.25,0],color:[.92,.16,62],size:[.014,.013,.07+Math.random()*.15],strikeFX:{shape:1,life,speed:[(s*v-c*u)*k+Math.random()*2-1,1+Math.random()*2.2,(c*v+s*u)*k+Math.random()*2-1]},ends:time.now+life})}}
 if(emit)t.lastSparks=time.now+.046
 if(!count){quiet();return}
 if(!scrape)scrape=sound('cdn/sfx-loud-harsh-metal-wheel-rim-grinding-scraping-on-asphalt-loop.mp3',null,{loop:true,gain:.3})
 scrape.gain=Math.min(.88,speed*.086)*(.66+.085*count)*(.94+.06*Math.sin(t.spin*6));scrape.rate=.76+Math.min(.72,speed*.043)
}
