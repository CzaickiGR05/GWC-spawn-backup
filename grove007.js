import {build,material} from 'lib/mesh'
import {mesh as crown} from './canopy'
import {mesh as fan} from './fanPalm'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,lods=[125,54,23]
export const shader=material({},{},0,{vertex:`
 if(grove007(k)<20.){let h=c.at.y-at_y(k);let gust=sin(camera.time*1.26+c.at.x*.29+c.at.z*.13);c.at+=vec3f(.147,0.,.04)*gust*smoothstep(2.,11.,h);}
 if(grove007(k)>=20.){
  let p=c.at-toWorld(vec3f(0.),k);let r=length(p.xz);let t=camera.time;let phase=at_x(k)*.12+at_z(k)*.07;
  let gust=.64*sin(t*1.23+phase)+.36*sin(t*1.97+phase*.5);
  let tip=smoothstep(.38,2.68,r)*smoothstep(6.,9.,p.y);
  let ripple=sin(2.7*t+phase+p.x*2.+p.z*1.8);
  c.at+=vec3f(.073,.0,.034)*gust*smoothstep(2.,12.,p.y)+tip*vec3f(.155*gust,.12*gust+.067*ripple,.062*ripple);
 }
`})+`
fn keep(c:VertexOutput)->bool{
 let k=c.thing;let p=vec2f(at_x(k),at_z(k));let r=distance(mainCamera.at.xz,p);
 if(r<703.){return true;}
 let noise=fract(52.982*fract(dot(floor(c.pixel.xy),vec2f(.06711,.005837))));
 return noise>=smoothstep(703.,983.,r-72.*fract(dot(p,vec2f(.183,.594))));
}`
export function mesh(m,l,t){const id=t.grove007,n=id%10
 if(id>=20&&l===0)return fan(m,l,{fanPalm:n})
 if(id<10&&l<=1)return crown(m,l,{canopy:n})
 build(m,g=>{
  const far=l>=3,mid=l===2
  if(id>=20){let h=10.7+n*.82,dx=(n-2)*.135
   g.color('#78604b').cylinder([0,0,0],[dx,h,0],.3,.17,far?4:7)
   let count=far?9:mid?16:27
   for(let j=0;j<count;j++){
    let a=j*2.4+n,b=j/count,r=1.1+1.51*Math.sin(Math.PI*b),y=2.1-4.1*b
    g.save().translate(dx,h,0).rotate(0,a,0).color(['#4a783e','#67954d','#395d37','#789249'][j%4]);let w=far?1.07:.83
    g.quad([0,0,0],[r*.62,y*.55+.33,w],[r,y,0],[r*.62,y*.55+.33,-w]);g.restore()
   }
  }else if(id>=10){let h=7+n*1.6,steps=far?3:mid?5:7
   g.color('#624533').cylinder([0,-1,0],[0,h*.51,0],.39,.27,far?4:7)
   if(!far)for(let j=0;j<(mid?32:102);j++){let a=j*2.4,f=j/(mid?32:102),y=h*(.22+.87*f),r=(1-f*.81)*(2.57+.45*Math.sin(j*55)),x=r*Math.cos(a),z=r*Math.sin(a);g.color(['#294334','#375343','#203833','#4a6047'][j%4]).cylinder([x,y-.32,z],[x*.12,y+1.63,z*.12],.31+.36*(1-f),.08,5)}
   for(let k=0;k<steps;k++){let f=k/(steps-1);g.color(k===steps-1&&n>1?'#d2e2ee':k%2?'#1b4337':'#33533b').cylinder([0,h*(.24+f*.666),0],[0,h*(.57+f*.648),0],3-f*1.92,.06,far?5:mid?7:9)}
  }else{let h=5+n%5
   g.color('#604338').cylinder([0,-1,0],[0,h,0],.43,.22,far?4:6)
   g.color(['#294c32','#547634','#366743','#658337'][n%4]);if(far)g.sphere([0,h+1,0],[4.6,3.15,4.6],6)
   else for(let j=0;j<5;j++){let a=j*2.51;g.sphere([Math.sin(a)*2,h+1+.74*Math.sin(j+n),Math.cos(a)*2],[2.83,2.6,2.83],7)}
  }
 })
}
