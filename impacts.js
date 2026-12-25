import {puff} from "./stuffing"
import {pit} from "./sandbank"
import {spark as lightOil} from './slick'
import {scar} from './scars'
import {alarm,bystander} from './reactions'
import {smash} from './fracture'
import {tireShot} from './blowout'
import {hitRide} from './damage'
import {level} from 'lib/water'
import {sound} from './heroMix'
import {raycast} from 'lib/ray'
import {lies} from './land/ground'
const palette={wood:[.74,.1,72],grass:[.5,.1,115],sand:[.84,.074,81],road:[.39,.01,260],stone:[.65,.013,250],metal:[.91,.15,73],glass:[.88,.06,204],water:[.94,.036,215]}
const clips={wood:'cdn/sfx-thick-wood-plank-hit-sharp-splinters.mp3',grass:'cdn/sfx-sharp-thwip-into-dirt-clumps-falling.mp3',sand:'cdn/sfx-sudden-soft-sand-puff-hit.mp3',road:'cdn/sfx-sharp-asphalt-impact-gravel-skitters.mp3',stone:'cdn/sfx-hard-crack-of-chipped-rock.mp3',metal:'cdn/sfx-sharp-metallic-impact-ping-and-ring.mp3',glass:'cdn/sfx-small-glass-crack-tinkling-shards.mp3',water:'cdn/sfx-sharp-single-small-plunk-splash.mp3'}
export function surface(t,x,y,z){
 if(t?.strand!==undefined&&t.strand>=3)return t.strand<6?'stone':'wood'
 if(t?.cape!==undefined)return t.cape===0||t.cape===9?'stone':t.cape===11?'road':t.cape===14||t.cape>=29&&t.cape<=32?'metal':'wood';if(t?.waterfront===undefined){let [s,g,r]=lies(x,y,z);return r>.48?'road':g>s?'grass':'sand'}
 const k=t.waterfront,a=t.rotation.y,c=Math.cos(a),s=Math.sin(a),X=Math.abs((x-t.at.x)*c-(z-t.at.z)*s),Z=(x-t.at.x)*s+(z-t.at.z)*c
 if(k===2){let Y=y-t.at.y
  if(Z>2.57&&Z<2.69&&[.39,2.53,-2].some(u=>Math.abs(x-t.at.x-u)<.45&&(Math.abs(Y-5.78)<.81||u>0&&Math.abs(Y-2.52)<.81)))return 'glass'
  if(Y<.78&&Z<2.61||Y>7.36)return 'stone'
  if(Z>5||Z>2.7&&Math.abs(Y-2.85)<.19&&X>1)return 'metal'
  return 'wood'
 }
 if(k===6&&X<.41&&y>1.77&&y<2.57||k===0&&y>3)return 'metal'
 if(k===3)return y>1.17&&y<1.97?'glass':'metal'
 if(k===4)return y<-.13&&y>-.36?'metal':'wood'
 if(k===1||k===2||k>=7){const A=k===1||k===7?3:4.25,H=k===7?2.55:k>=8?5.62+(k-8)*.63:4
 y-=t.at.y
 if(y>H+.13)return 'stone'
 if(Z>3.07&&Z<3.24&&X<.54&&Math.abs(y-1.68)<.45)return 'glass'
 if((Math.abs(y-1.43)<.74||H>5&&Math.abs(y-4.76)<.74)&&(Z>3.05&&Z<3.13&&Math.abs(X-A*.62)<.56||Math.abs(X-A-.08)<.05&&Math.abs(Math.abs(Z)-1.6)<.56))return 'glass'
 }
 return 'wood'
}
function facing(x,y,z){return [-Math.atan2(y,Math.hypot(x,z)),Math.atan2(x,z),0]}
function wake(x,y,z,width,fall,space){
 spawn({strikeFX:{shape:2,life:.16,speed:[0,-fall,0]},passable:true,ends:time.now+.16,at:[space||(x >950?4:1),x,y+width*.42,z],size:[width,width,width],'water/wake':{wide:width}})
}
export function strikeAt(m,h,mark=true){if(puff(h))return;if(m!=="water"&&(!h.agentImpact||h.space===1))lightOil(h);
 if((!h.agentImpact||h.space===1||h.space===9||h.space===11)&&!h.visor&&m!=="water"&&pit(h,h.forceScale>=5?.46:.225)){m="sand";mark=false}
 let {x,y,z,nx,ny,nz}=h,at=[h.space||(x < -1500?7:x >950?4:1),x+nx*.005,y+ny*.005,z+nz*.005],col=palette[m],spark=m==='metal',wet=m==='water',wood=m==='wood',glass=m==='glass',soft=m==='grass'||m==='sand',r=Math.random
 if(!h.quiet)sound(clips[m],at,{gain:h.agentImpact?.63:1.15,rate:.92+r()*.16})
 function chip(shape,life,color,size,rotation,speed){spawn({strikeFX:{shape,life,speed},passable:true,ends:time.now+life,at,color,size,rotation})}
 if(wet){wake(x,y,z,.46,3.6,h.space)}
 else if(mark)scar(m,h)
 if(!spark&&!glass)spawn({portraitVoice:true,passable:true,at,ends:time.now+.16,size:[.24,.19,.24],color:col,'fx/emit':{lasts:.09,mist:wet?2:0,dust:wet?0:soft?3.2:m==='stone'?5.5:.94,push:[nx*1.4,ny*1.8+.45,nz*1.4],out:1.6}})
 for(let i=0;i<(wet?98:spark?17:32);i++){
 const a=i*2.4+r()*.2,f=r(),l=m==='stone'?.013+r()*.033:.007+r()*.017
 if(wet){
   // Narrow jet, then a low skirt and fine spray. The heaviest drops disturb the surface again.
   let core=i<23,skirt=i>=23&&i<49,out=core?.18+r()*.63:1+r()*1.8,u=out*Math.cos(a),b=out*Math.sin(a),v=core?2.1+f*2.5:skirt?1.35+f*1.8:1+f*4.4,d=core?.009+f*.017:skirt?.009+r()*.013:l*.46
   chip(4,.88,[.79+.18*r(),.025,215],[d,d,d*(core?1.85:1.3)],facing(u,v,b),[u,v,b]);continue
 }
 let speed=(spark?10:soft?3.1:4.9)*(.24+.76*f),spread=speed*(spark?1.15:.68),u=nx*speed+spread*Math.cos(a),v=ny*speed*.78+(r()-.32)*spread*1.6,b=nz*speed+spread*Math.sin(a)
 let streak=(spark||((m==='stone'||m==='road')&&i<3)),width=.004+r()*.006
 chip(streak?1:glass?5:0,streak?.07+r()*.155:.24+r()*.36,[col[0]*(.67+r()*.38),col[1],col[2]],streak?[width,width,.045+.112*f]:[l,glass?.003:l*.58,wood?l*(1.7+r()*2.3):glass?l*1.84:l],facing(u,v,b),[u,v,b])
 }
}
export function trace(p,cam,dir,target,box){
 if(!p.voyage.hero)alarm(p.at.x,p.at.z,false);else p.spearTime=time.now;let o=cam.at,d=target?Math.hypot(target.at.x-o.x,target.at.y-o.y,target.at.z-o.z):85
 let h=raycast(o,dir,d,p),l=h?h.distance:d,water=dir[1]<0?(-1.35-o.y)/dir[1]:Infinity
 if(water>0&&water<l+4&&(!target||box)){
   for(let i=0;i<4;i++){
    const top=level(1,o.x+water*dir[0],o.z+water*dir[2]);if(!(top>-2&&top<0))break
    water=(top-o.y)/dir[1]
   }
 }
 if(water>0&&water<l&&(!target||box)){l=water;h={x:o.x+l*dir[0],y:o.y+l*dir[1],z:o.z+l*dir[2],nx:0,ny:1,nz:0,wet:true}}
 if(h?.thing?.pedestrian){let npc=h.thing.pedestrian;let struck=bystander(p,o,dir,l+.49);if(struck)return struck;return {x:h.x,y:h.y,z:h.z}}
 // Only passable tree trunks need a fallback. Solid granite uses the mesh hit.
 for(const t of having('strand')){
   if(t.strand<6)continue
   const rock=t.strand<6,r=t.size.x,rx=(rock?.9:.19)*r,ry=(rock?.61:3)*r,rz=rock?.68*r:rx
   let c=Math.cos(t.rotation.y),s=Math.sin(t.rotation.y),dx=o.x-t.at.x,dz=o.z-t.at.z
   let X=(dx*c-dz*s-(rock?0:.22*r))/rx,Y=(o.y-t.at.y-(rock?0:2.7*r))/ry,Z=(dx*s+dz*c)/rz
   let u=(dir[0]*c-dir[2]*s)/rx,v=dir[1]/ry,w=(dir[0]*s+dir[2]*c)/rz
   let a=u*u+v*v+w*w,b=X*u+Y*v+Z*w,disc=b*b-a*(X*X+Y*Y+Z*Z-1)
   if(disc<=0)continue
   let near=(-b-Math.sqrt(disc))/a;if(near<=0||near>=l)continue
   l=near;let i=(X+u*l)/rx,j=(Y+v*l)/ry,k=(Z+w*l)/rz,m=Math.hypot(i,j,k)
   h={x:o.x+l*dir[0],y:o.y+l*dir[1],z:o.z+l*dir[2],nx:(i*c+k*s)/m,ny:j/m,nz:(k*c-i*s)/m,thing:t,decor:rock?'stone':'wood'}
 }
 let person=bystander(p,o,dir,Math.min(l,target?d-(box?.64:2):l));if(person)return person
 if(box&&target&&(h?.thing===target||!h||l>d-.64)){
  if(h?.thing===target)strikeAt('wood',h)
  else {let a=target.at,dx=o.x-a.x,dz=o.z-a.z,dy=o.y-a.y,k=.49/Math.max(Math.abs(dx),Math.abs(dy),Math.abs(dz)),i=Math.abs(dx*k)>.489,j=!i&&Math.abs(dy*k)>.489;strikeAt('wood',{thing:target,x:a.x+dx*k,y:a.y+dy*k,z:a.z+dz*k,nx:i?Math.sign(dx):0,ny:j?Math.sign(dy):0,nz:i||j?0:Math.sign(dz)})}
  return null
 }
 if(target&&(h?.thing===target||!h||l>d-(box?.64:2)))return null
 let tire=tireShot(o,dir,l,h);if(tire)return tire
 if(!h)return null
 smash(h.thing,p.voyage.hero?44:19,dir[0],dir[2]);if(hitRide(h.thing,h,p.voyage.hero?35:20))h.decor="metal";strikeAt(h.decor||(h.wet?'water':surface(h.thing,h.x,h.y,h.z)),h,h.decor!=="metal")
 return {x:h.x,y:h.y,z:h.z}
}
