import {interiorPBR} from './materialPool'
import {build,material} from 'lib/mesh'
import {textures,dinner} from './toniSetting'
export {textures}
export {attributes} from 'lib/mesh'
export const local=true,schema='u8',bounds=3
export const surfaces={toniHide:interiorPBR.leather,toniBend:interiorPBR.walnut}
export const shader=material(surfaces,textures,0,{recolor:['toniHide','toniBend'],normalScale:.36,fragment:`
 if(roughness<.38){let pos=c.at-vec3f(at_x(c.thing),at_y(c.thing),at_z(c.thing));
 let ray=reflect(normalize(c.at-mainCamera.at),normal);let q=pos+ray*max(0.,2.-pos.y)/max(.08,ray.y);
 let d=dot(q.xz,q.xz);s.emissive+=vec3f(1.,.74,.46)*(.028+.49*metalness+.13*(1.-roughness))*exp2(-d/(.022+roughness*roughness*7.));}`})
export function mesh(m,lod,t){build(m,g=>{
 const k=t.toniTable,bistro=k===2,close=lod<3,mid=lod<5,pi=Math.PI,wood='#50291c',hide='#562322',ink='#211717',gold='#daaa60',n=close?16:8
 function at(x,y,z,a,f){g.save().translate(x,y,z).rotate(0,a,0);f();g.restore()}
 function coat(c,s=null){g.surface(s,s==='toniHide'?.46:1).color(c).roughness(.31).metalness(c===gold?.73:0)}
 function box(x,y,z,w,h,d,c,r=0,s=null){coat(c,s);g.box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2],mid?r:0)}
 function bench(){
 box(0,0,-.846,1.79,.115,.705,ink)
 box(0,.09,-.843,1.854,.246,.737,'#411b1c',.016,'toniHide')
 box(0,.337,-.74,1.857,.14,.577,hide,.05,'toniHide')
 box(0,.29,-1.128,1.86,.96,.184,'#492120',.032,'toniHide')
 if(mid){
 box(0,.099,-.476,1.847,.02,.011,ink)
 box(0,.397,-.45,1.79,.009,.009,'#823c30')
 for(let x of [-.905,.905])box(x,.14,-1.214,.019,1.06,.012,ink)
 box(0,1.195,-1.214,1.8,.012,.012,ink)
 // Rolled shoulders, shallow channels and pinched welts
 let profile=[[.46,-1.055],[.46,-.946],[.542,-.903],[.944,-.96],[1.136,-.992],[1.209,-1.031],[1.226,-1.064],[1.205,-1.084]]
 for(let j=0;j<16;j++){
 let x=(j-8)*.114
 let p=(a,i)=>[x+.114*a,profile[i][0],profile[i][1]+(i>0&&i<6?(a===0||a===1?-.015:.003):0)]
 let strip=close?[0,.19,.81,1]:[0,.5,1]
 for(let i=0;i<7;i++)for(let h=1;h<strip.length;h++){
 let a=strip[h-1],b=strip[h];coat(h===1?'#49201d':'#612824','toniHide');g.smooth(1.23).quad(p(a,i),p(b,i),p(b,i+1),p(a,i+1))}
 for(let a of [0,1])if(j+a===0||j+a===16){coat(hide,'toniHide');for(let i=1;i<7;i++)g.tri(p(a,0),p(a,i),p(a,i+1));if(close){coat('#341616');g.tube(profile.map((_,i)=>p(a,i)),.008,6)}}
 }
 g.smooth(.52)
 }else box(0,.452,-1,.1+1.72,.76,.16,hide)
 }
 function chair(){
 coat(wood,'toniBend');g.lathe([[0,.376],[.213,.376],[.223,.423],[0,.423]],n)
 coat(hide,'toniHide');g.lathe([[.213,.421],[.217,.448],[.19,.466],[0,.469]],n)
 for(let i of [-1,1])for(let j of [-1,1]){
 let p=[i*.184,0,j*.18];coat(wood,'toniBend');g.cylinder(p,[i*.14,.39,j*.14],.014,.024,mid?7:4)
 if(close){coat(gold);g.cylinder(p,[i*.18,.034,j*.176],.015,.016,6)}}
 coat(wood,'toniBend');let hoop=[[.14,.38,-.14],[.19,.59,-.183]]
 for(let j=0,L=mid?10:4;j<=L;j++){let a=pi*j/L;hoop.push([.201*Math.cos(a),.735+.211*Math.sin(a),-.18-.068*Math.sin(a)])}
 hoop.push([-.19,.59,-.183],[-.14,.38,-.14]);g.tube(hoop,.023,close?8:5)
 if(mid){g.tube([[-.14,.44,-.157],[-.093,.525,-.21],[-.084,.69,-.22],[-.054,.76,-.226],[0,.78,-.229],[.054,.76,-.226],[.084,.69,-.22],[.093,.525,-.21],[.14,.44,-.157]],.014,6);g.torus([0,.211,0],[0,1,0],.216,.012,12)}
 }
 for(let s of [-1,1])if(bistro){for(let x of [-.343,.343])at(x,0,-s*.748,s===1?0:pi,chair)}else at(0,0,0,s===1?0:pi,bench)
 for(let x of [-.375,.375])at(x,0,0,0,()=>{coat(ink);g.lathe([[.23,0],[.22,.028],[.081,.07],[.057,.11],[.057,.636],[.116,.689]],n);if(mid){coat(gold);g.lathe([[.058,.114],[.058,.134]],n)}})
 let w=bistro?1.36:1.728
 box(0,.66,0,w-.08,.049,.819,wood,.009,'toniBend');box(0,.7,0,w,.061,.9,bistro?wood:'#ddd1bc',.013,bistro?'toniBend':null)
 if(!bistro){let a=w/2-.012;g.save().texture('toniVein').color('#fff').roughness(.175);g.quad([-a,.762,.438,0,1],[a,.762,.438,1,1],[a,.762,-.438,1,0],[-a,.762,-.438,0,0]);g.restore()}
 if(lod<6)at(0,.763,0,0,()=>dinner(g,k,lod,at,box))
})}
