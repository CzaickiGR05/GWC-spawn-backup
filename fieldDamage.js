import {raycast} from 'lib/ray'
import {level} from 'lib/water'
import {surface,strikeAt} from './impacts'
import {tireShot} from './blowout'
import {sweepVU} from './rideContact'
import {hitRide} from './damage'
import {breakable,smash} from './fracture'
import {alarm} from './reactions'
import {shockWind} from './breeze'
import {sites,clearance} from './atlas007'
import {sound} from './heroMix'
const {max,min,hypot,sin,cos,abs,atan2}=Math
function mat(s,h){let {x,y,z,thing:b}=h
 if(h.wet)return 'water'
 if(b?.motorArt!==undefined||b?.rolling!==undefined||b?.coach!==undefined||b?.dolphin!==undefined||b?.boulevards007>=60)return 'metal'
 if(b?.safetyGlass||b?.royale===6)return 'glass'
 if(b?.grove007!==undefined||b?.fanPalm!==undefined||b?.tackle===2||b?.royale===5||breakable(b)&&s!==1)return 'wood'
 if(s===1)return surface(b,x,y,z)
 if(s===15){
  let [,cx,cz,base]=sites[2],X=x-cx,Z=z-cz,R=hypot(X,Z-24)
  if(abs(X)<86&&Z>-80&&Z<43){
   if(h.ny>.62&&y>base-.45&&y<base+.36){if(R<18){h.y=base+(R<9?.224:.12);return R<9?'stone':'road'}
    if(Z<38){h.y=base+.06;return 'stone'}}
   if(b?.station007&&abs(Z-24)<5.6&&abs(X)<5.6&&h.ny>.65){h.y=base+.92;return 'water'}
   if(b?.station007&&abs(Z+7)<.14&&abs(abs(X)-8)<3.18&&y-base>1&&y-base<7.7){h.glaze=.202;return 'glass'}
  }
  if(b?.district007&&abs(h.ny)<.2){let r=b.rotation?.y||0,X=x-b.at.x,Z=z-b.at.z,u=X*cos(r)-Z*sin(r),v=X*sin(r)+Z*cos(r),across=abs(u)>7.77?v:u,dy=y-b.at.y+b.size.y*.5-2
   if(abs(across-Math.round(across/2.88)*2.88)<.77&&dy>0&&abs(dy%3.55-1.88)<1.08){h.glaze=.085;return 'glass'}}
  if(h.ny>.67&&!b){if(clearance(x,z)<9.8){h.y+=.159;return 'road'}return y<2?'sand':'grass'}
  if(b?.offshore||b?.pelagic!==undefined||b?.motorway!==undefined)return 'metal'
  return 'stone'
 }
 if(b?.lakePart!==undefined)return b.lakePart===2?'road':b.lakePart===3?'stone':'wood'
 if(s===4&&[7,9,15,16,17].includes(b?.jewel))return 'wood'
 if(b||abs(h.ny)<.6)return 'stone'
 return s===7||s===14||s===13?'road':s===9&&y<2?'sand':'grass'
}
function stir(s,x,y,z,r,strong){
 if(s===1){alarm(x,z,strong);if(strong)shockWind(x,y,z);return}
 if(s!==15)return
 let a=[s,x,y,z],t=time.now
 for(let o of near(a,r,'boulevards007')){let k=o.boulevards007;if(k<50)continue
 let dx=o.at.x-x,dz=o.at.z-z,d=hypot(dx,dz)||1
 if(k<60){if(o.flee007?.until>t+.9)continue;o.flee007={until:t+3.65,dx:dx/d,dz:dz/d}}
 else if(!(o.brake007>t)){o.brake007=t+(strong?2.65:1.42);if(d<12)sound('cdn/sfx-short-car-horn-beep.mp3',o,{gain:.24})}}
 for(let name of ['grove007','fanPalm'])for(let o of near(a,Math.min(13,r),name)){let dx=o.at.x-x,dz=o.at.z-z,d=hypot(dx,dz)||1
 o.bend007={until:t+1.6,x:dx/d,z:dz/d,power:(strong?.112:.044)*min(1,6/d)}
 for(let i=0;i<(strong?11:4);i++){let a=i*2.4;spawn({at:[15,o.at.x+.7*sin(a),o.at.y+3+i%3,o.at.z+.7*cos(a)],rotation:[a,2*a,0],passable:true,color:[.52+.14*sin(a),.12,123],size:[.085,.015,.17],strikeFX:{shape:0,life:1.22,speed:[2.5*dx/d+sin(a),.8+cos(a),2.5*dz/d+cos(a)]},ends:t+1.22})}}
}
export function recoverTrees(dt){for(let p of having('voyage','player'))if(p.player===me&&p.at.space===15)for(let name of ['grove007','fanPalm'])for(let o of near(p,155,name))if(o.bend007){let b=o.bend007,u=max(0,b.until-time.now),w=sin((1.6-u)*11)*u*u*.39*b.power,r=o.rotation.y;o.rotation.x=w*(b.z*cos(r)+b.x*sin(r));o.rotation.z=w*(b.z*sin(r)-b.x*cos(r));if(!u)o.bend007=null}}
function impact(p,h,power,quiet=false){let s=p.at.space,k=mat(s,h);h.space=s;h.agentImpact=true;h.quiet=quiet;h.forceScale=power
 if(h.glaze){h.x+=h.glaze*h.nx;h.z+=h.glaze*h.nz}
 if(k==='metal'||k==='glass')spawn({passable:true,at:[s,h.x+h.nx*.08,h.y+h.ny*.08,h.z+h.nz*.08],ends:time.now+.075,color:k==='glass'?[.84,.11,206]:[.87,.16,69],'fx/emit':{glow:3*power,out:1.2,lasts:.12}})
 strikeAt(k,h,!h.thing?.broken&&h.thing?.tackle!==2&&!(h.thing?.boulevards007>=60));return k
}
// Include decorative, passable trunks and passing cars in the shot, without adding traffic collision.
function decorative(s,o,D,end){if(s!==15)return null
 let best=null
 for(let type of ['grove007','fanPalm','boulevards007'])for(let b of near([s,o.x,o.y,o.z],end+6,type)){
 let tree=type!=='boulevards007';if(!tree&&b.boulevards007<60)continue
 let y0=b.at.y+(tree?2.7:.78),dx=o.x-b.at.x,dz=o.z-b.at.z,dy=o.y-y0,r=tree?.255:1.04,H=tree?2.86:.73,L=tree?r:2.15,yaw=b.rotation.y,U=cos(yaw),V=sin(yaw),px=(dx*U-dz*V)/r,py=dy/H,pz=(dx*V+dz*U)/L,ax=(D[0]*U-D[2]*V)/r,ay=D[1]/H,az=(D[0]*V+D[2]*U)/L,A=ax*ax+ay*ay+az*az,B=ax*px+ay*py+az*pz,C=px*px+py*py+pz*pz-1,disc=B*B-A*C
 if(disc<0)continue;let d=(-B-Math.sqrt(disc))/A;if(d<.01||d>=end)continue
 let i=(px+ax*d)/r,j=(py+ay*d)/H,k=(pz+az*d)/L,n=hypot(i,j,k)||1;end=d;best={x:o.x+d*D[0],y:o.y+d*D[1],z:o.z+d*D[2],nx:(i*U+k*V)/n,ny:j/n,nz:(k*U-i*V)/n,distance:d,thing:b}}
 return best
}
export function bulletContact(p,c,D,hit){let s=p.at.space,d=hit?.distance??120,h=decorative(s,c,D,d)||hit;d=h?.distance??d
 if(D[1]<-.001&&[1,4,7,9,11,13,14,15].includes(s)){let l=(level(s,c.x,c.z)-c.y)/D[1];if(l>0&&l<d){let X=c.x+l*D[0],Z=c.z+l*D[2];h={x:X,y:level(s,X,Z),z:Z,nx:0,ny:1,nz:0,wet:true};d=l}}
 if(tireShot(c,D,d,h))return
 if(!h)return
 let b=h.thing
 if(b?.player||b?.pedestrian||b?.locals)return
 if(s===1)smash(b,34,D[0],D[2]);if(b?.at)hitRide(b,h,29)
 impact(p,h,1.23);stir(s,h.x,h.y,h.z,12,false)
}
export function closeContact(p,x,z,combo){let a=p.at,s=a.space,ox=a.x,oz=a.z,oy=a.y+.26,o={x:ox,y:oy,z:oz,space:s},D=[x,-.09,z],hit=raycast(o,D,1.64,p),h=decorative(s,o,D,hit?.distance??1.64)||(hit?{...hit}:null)
 if(!h){let low=raycast([s,ox,oy-.72,oz],D,1.51,p);if(low)h={...low}}
 if(!h||h.thing?.player||h.thing?.locals||h.thing?.pedestrian||h.thing?.tackle===2)return
 if(s===1)smash(h.thing,[18,32,58][combo],x,z)
 if(h.thing?.at)hitRide(h.thing,h,combo===2?38:16)
 impact(p,h,combo===2?1.8:1);stir(s,h.x,h.y,h.z,6,false);p.mi6.hit=time.now+.15
}
export function blastContact(p,A,r,style){let [s,x,y,z]=A,hot=style===2,slam=style===1,t=time.now
 stir(s,x,y,z,r+12,true);sweepVU(p,{x,y,z},r,hot?112:slam?45:21)
 if(s===1)for(let type of ['strand','cape'])for(let b of near(A,r+1,type)){let dx=b.at.x-x,dz=b.at.z-z;if(breakable(b))smash(b,(hot?177:slam?82:46)*max(.18,1-hypot(dx,dz)/(r+1)),dx,dz,!hot)}
 let B=raycast([s,x,y+1.24,z],[0,-1,0],3.9,p),ground=B?{...B}:null
 if(ground){let wet=[1,4,7,9,11,13,14,15].includes(s)&&ground.y<level(s,x,z);if(wet){ground.wet=true;ground.y=level(s,x,z)}let kind=impact(p,ground,slam?3.5:hot?4:1.75,true)
 if(!wet&&(slam||hot)&&['road','stone','wood'].includes(kind))spawn({at:[s,x,ground.y+.014,z],rotation:[-Math.atan2(ground.ny,hypot(ground.nx,ground.nz)),atan2(ground.nx,ground.nz),t%6.28],size:hot?[4.5,4.5,1]:[2.6,2.6,1],passable:true,fault007:true,ends:t+30})}
 let touched=new Set(),count=0
 for(let i=0;i<14;i++){let angle=i*2.4,D=[sin(angle),i%3*.18-.11,cos(angle)],h=raycast([s,x,y+.62,z],D,r,p);if(!h||!h.thing||h.thing.player||h.thing.pedestrian||h.thing.locals||touched.has(h.thing))continue;touched.add(h.thing);impact(p,{...h},hot?2.65:1.2,count>0);if(++count>=4)break}
}
