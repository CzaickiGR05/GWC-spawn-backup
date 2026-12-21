import {sound} from 'lib/sound'
import {raycast} from 'lib/ray'
import {lies} from './land/ground'
const palette={wood:[.74,.1,72],grass:[.5,.1,115],sand:[.84,.074,81],road:[.39,.01,260],stone:[.65,.013,250],metal:[.91,.15,73],glass:[.88,.06,204],water:[.94,.036,215]}
const clips={wood:'cdn/sfx-thick-wood-plank-hit-sharp-splinters.mp3',grass:'cdn/sfx-sharp-thwip-into-dirt-clumps-falling.mp3',sand:'cdn/sfx-sudden-soft-sand-puff-hit.mp3',road:'cdn/sfx-sharp-asphalt-impact-gravel-skitters.mp3',stone:'cdn/sfx-hard-crack-of-chipped-rock.mp3',metal:'cdn/sfx-sharp-metallic-impact-ping-and-ring.mp3',glass:'cdn/sfx-small-glass-crack-tinkling-shards.mp3',water:'cdn/sfx-sharp-single-small-plunk-splash.mp3'}
function surface(t,x,y,z){
 if(t?.waterfront===undefined){let [s,g,r]=lies(x,y,z);return r>.48?'road':g>s?'grass':'sand'}
 const k=t.waterfront,a=t.rotation.y,c=Math.cos(a),s=Math.sin(a),X=Math.abs((x-t.at.x)*c-(z-t.at.z)*s),Z=(x-t.at.x)*s+(z-t.at.z)*c
 if(k===6&&X<.41&&y>1.77&&y<2.57||k===0&&y>3)return 'metal'
 if(k===3)return y>1.17&&y<1.97?'glass':'metal'
 if(k===4)return y<-.13&&y>-.36?'metal':'wood'
 if(k===1||k===2||k>=7){const A=k===1||k===7?3:4.25,H=k===7?2.55:k>=8?5.62+(k-8)*.63:4
 if(y>H+.13)return 'stone'
 if(Z>3.07&&Z<3.24&&X<.54&&Math.abs(y-1.68)<.45)return 'glass'
 if((Math.abs(y-1.43)<.74||H>5&&Math.abs(y-4.76)<.74)&&(Z>3.05&&Z<3.13&&Math.abs(X-A*.62)<.56||Math.abs(X-A-.08)<.05&&Math.abs(Math.abs(Z)-1.6)<.56))return 'glass'
 }
 return 'wood'
}
function facing(x,y,z){return [-Math.atan2(y,Math.hypot(x,z)),Math.atan2(x,z),0]}
export function strikeAt(m,h,mark=true){
 let {x,y,z,nx,ny,nz}=h,at=[1,x+nx*.012,y+ny*.012,z+nz*.012],col=palette[m],spark=m==='metal',wet=m==='water',wood=m==='wood',glass=m==='glass'
 sound(clips[m],at,{gain:1.22,rate:.94+Math.random()*.12})
 function chip(shape,life,color,size,rotation,speed){spawn({strikeFX:{shape,life,speed},passable:true,ends:time.now+life,at,color,size,rotation})}
 if(mark)chip(wet?2:3,wet?.56:18,wet?col:[.2,.018,60],wet?[.12,.12,.02]:[.087,.074,.02],facing(nx,ny,nz),[0,0,0])
 for(let i=0;i<(wet?30:18);i++){
 let r=Math.random,angle=i*2.4,d=1+r()*(spark?7:wet?5:3),w=(.25+r())*(wet?1.3:2.2),u=nx*d+w*Math.cos(angle),v=ny*d+(r()-.35)*4,b=nz*d+w*Math.sin(angle),l=.012+r()*.031
 chip(spark?1:0,spark?.13+r()*.16:.28+r()*.36,[col[0]*(.74+r()*.35),col[1],col[2]],spark?[.012,.014,.23]:[l,glass?.009:l*.54,wood||wet?l*3:l],facing(u,v,b),[u,v,b])
 }
}
export function trace(p,cam,dir,target,box){
 let o=cam.at,d=target?Math.hypot(target.at.x-o.x,target.at.y-o.y,target.at.z-o.z):85
 let h=raycast(o,dir,d,p),l=h?h.distance:d,water=dir[1]<0?(-1.35-o.y)/dir[1]:Infinity
 if(water>0&&water<l&&(!target||box)){l=water;h={x:o.x+l*dir[0],y:-1.35,z:o.z+l*dir[2],nx:0,ny:1,nz:0,wet:true}}
 if(target&&(!h||l>d-(box?.64:2)))return null
 if(!h)return null
 strikeAt(h.wet?'water':surface(h.thing,h.x,h.y,h.z),h)
 return {x:h.x,y:h.y,z:h.z}
}
