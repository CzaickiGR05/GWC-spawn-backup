// World-space history. Lay down the crests at their expanding radii, not relative to the camera.
const field=new Float32Array(4+256*256),trail=[]
export const buffers={orcaWash:field}
let dirty=false,update=0,ready=false
on('gpu',()=>{ready=true})
export function logWash(t,v,yaw,w,l){
 if(Math.abs(v)<.62||time.now<(t.lastRibbon||0))return
 t.lastRibbon=time.now+.049
 const a=t.rotation.y,c=Math.cos(a),s=Math.sin(a),d=Math.sign(v),power=Math.min(1,Math.abs(v)/11)
 trail.push({space:t.at.space,time:time.now,x:t.at.x,z:t.at.z,s,c,d,w,l,power,yaw})
}
function stamp(x,z,r,v){
 x=(x-field[0])*2.5;z=(z-field[1])*2.5;r*=2.5
 const inv=1/(r*r),hi=Math.min(255,Math.floor(x+r)),end=Math.min(255,Math.floor(z+r))
 for(let j=Math.max(0,Math.ceil(z-r));j<=end;j++)for(let i=Math.max(0,Math.ceil(x-r));i<=hi;i++){
 let k=4+256*j+i,h=1-((i-x)**2+(j-z)**2)*inv
 if(h>0)field[k]=Math.max(field[k],v*h*h)
 }
}
on('frame',()=>{
 if(!ready||time.now<update)return
 update=time.now+.032
 while(trail.length&&time.now-trail[0].time>8)trail.shift()
 if(!trail.length&&!dirty)return
 field.fill(0);dirty=!!trail.length
 if(dirty){let last=trail[trail.length-1];field[0]=Math.floor(last.x*.5)*2-51.2;field[1]=Math.floor(last.z*.5)*2-51.2;field[2]=last.space}
 for(let f of trail){if(f.space!==field[2])continue
 if(f.air){let age=time.now-f.time;if(age>2.7)continue;let {u,w,span,fast,push}=f,fade=push*(1-age/2.7)**2,front=span+age*(1.6+3.1*fast)*Math.sqrt(push),width=.42+span*.62+age*.33;
 stamp(f.x,f.z,width*1.55,fade*.39);
 for(let side of [-1,1]){let b=side*front;stamp(f.x+w*b,f.z-u*b,width*1.34,fade*(.74+.21*Math.sin(f.time*19+side)));if(fast<.56){for(let j=1;j<12;j++){let a=j*.261799;stamp(f.x+b*Math.cos(a),f.z+b*Math.sin(a),width,fade*(.8-fast)*(.72+.25*Math.sin(f.time*14+j)))}}}continue}
 if(f.ring){let age=time.now-f.time,s=f.ring;if(age>1.35&&s<.45)continue;if(age<3.6){let fade=(1-age/3.6)**2*Math.min(1,s),r=Math.sqrt(s)*(.36+age*3.8/(1+age*.32));stamp(f.x,f.z,r+.6,fade*1.8);for(let j=0;j<(s<.45?16:56);j++){let a=j*(s<.45?.3927:.1122),rr=r+.14*Math.sin(j*4);stamp(f.x+rr*Math.sin(a),f.z+rr*Math.cos(a),.24+.35*Math.sqrt(s),fade*(1.3+.38*Math.sin(j*11)))}}continue}
 let {x,z,s,c,d,power:p,w,l,yaw}=f,a=time.now-f.time,q=a*p,fade=(1-a/8)**1.7*Math.sqrt(p),shift=d*(l*.84+q*.68)
 let wobble=Math.sin(f.time*5.3+a)*.32*p
 stamp(x+s*shift+c*wobble,z+c*shift-s*wobble,1.48+.72*q+.46*p,fade*(.94+.13*Math.sin(f.time*12)))
 for(let i of [-1,1]){
 let out=i*(w*.56+3.4*q/(1+.11*a)+.28*a),along=d*(-l*.64+1.15*q),h=fade*(1+i*yaw*.79)*Math.min(1,p*1.8),r=.81+.48*p+.34*q
 stamp(x+c*out+s*along,z-s*out+c*along,r,1.36*h)
 let shoulder=i*(w*.94+1.85*q),back=d*(l*.66+.63*q)
 stamp(x+c*shoulder+s*back,z-s*shoulder+c*back,r*1.22,.92*h)
 }
 }
 gpu.writeBuffer(field)
})
export function ringWash(a,s){trail.push({time:time.now,x:a.x,z:a.z,space:a.space,ring:s})}
export function airWash(space,x,z,u,w,fast,push,span){trail.push({air:true,time:time.now,space,x,z,u,w,fast,push,span})}
