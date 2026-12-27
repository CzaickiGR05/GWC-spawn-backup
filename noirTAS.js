import {coach} from './fins89.js'
export function sculpt(g,part){
 const {black,paint,steel,mat,sides,skin,path,mix,curve,fenders,cabin,canopy,nozzle}=coach(g,true)
 const {sin,cos,PI,exp}=Math,bump=(z,c,r)=>exp(-(((z-c)/r)**2))
 if(part===1){canopy();return}
 function slit(on){let line=path(u=>{let x=.575+.548*u;return [x,.353,-3.379+.127*x*x-(on?.008:0)]},12);if(on)mat('#ffffa1').emissive('#fff965',5);else mat('#ead969').emissive('#fff387',.42);g.tube(line,on?.034:.032,10);for(let i of [0,12])g.sphere(line[i],.031,10)}
 if(part===3){sides(()=>slit(true));return}if(part)return
 cabin();nozzle()
 sides(()=>{
  fenders((z,b)=>{
   let w=1.132+.133*bump(z,-2.133,.828)+.154*bump(z,2.2,1.02),h=Math.max(b+.058,.947+.113*bump(z,-2.12,.741)+.153*bump(z,2.104,.694)-.482*bump(z,-3.358,.428)),x=.668+.104*bump(z,.12,1.43)
   return [[x,.155],[x,h*.65],[x,h-.048],[x+.025,h-.009],[mix(x,w,.37),h],[mix(x,w,.76),h-.014],[w-.031,h-.024],[w-.006,h-.049],[w,mix(h-.049,b,.52)],[w,b]]
  })
  // wraparound valance with inset twin lamps
  const nose=(u,v)=>{let x=1.169*u;return [x,.146+v*.368,-3.355+.127*x*x+.014*(v*2-1)**6]}
  mat('#101931');skin(nose,36,9)
  paint();skin((u,v)=>{let [x,y,z]=nose(u,1);return [x,y-.01*v,z+v*.325]},36,2)
  skin((u,v)=>{let [x,y,z]=nose(u,0);return [x,y,z+v*.352]},36,1)
  skin((u,v)=>{let [x,y,z]=nose(1,u);return [x,y,z+v*.34]},8,1)
  black().tube(path(u=>{let x=.575+.548*u;return [x,.353,-3.36+.127*x*x]},12),.047,10);slit(false)
  // coach line and crown continue over the radiator
  const hood=(u,v)=>{let x=u*(.688+.093*v);return [x,.986+.067*(1-v)-.039*u**4,-2.877+.147*u*u+v*(2.375-.147*u*u)]}
  paint();skin(hood,24,32)
  mat('#101932');skin((u,v)=>{let [x,y,z]=hood(1,u);return [x,y-v*.558,z]},32,2)
  mat('#34466b').tube(path(u=>hood(1,u),30),.009,6)
  black().tube([[0,.991,-.516],[0,1.022,-1.57],[0,1.033,-1.995]],[.013,.009,.002],6)
  // split silver louvres, recessed into an inclined black mask
  let mask=(u,v)=>{let x=(.661+.035*(1-v))*u;return [x,.482+v*(.571-.039*u**4),-3.226+.349*v+.147*u*u]}
  black();skin(mask,20,12)
  for(let j=0;j<4;j++){
   mat('#7384a6',.2,.75);skin((u,v)=>{let t=.043+.904*u,[x,y,z]=mask(t,.055+j*.222+v*.195);return [x,y,z-.025-.016*sin(PI*v)+.017*(1-u)**6]},18,6)
   mat('#a1b3d4',.22,.69).tube(path(u=>{let [x,y,z]=mask(.043+.904*u,.242+j*.222);return [x,y,z-.025]},16),.006,5)
  }
  paint().tube(path(u=>mask(0,u),14),[...path(u=>.014+.026*u,14)],8)
  for(let j=0;j<6;j++){
   let z=-1.798+j*.151,y=.947+.113*bump(z,-2.12,.741)
   black().tube([[.731,y,z],[.995,y-.014,z]],.064,8)
   mat('#66799f',.26,.76).tube([[.72,y+.033,z],[.795,y+.065,z],[.926,y+.047,z],[.977,y-.011,z]],[.044,.051,.047,.032],9)
  }
  // flared delta inlet
  let apex=[1.17,.831,.53],toe=[1.205,.243,.458],outer=[1.318,.284,1.374],throat=[1.267,.365,1.05]
  black().tri(apex,toe,throat);mat('#34476f').tri(toe,outer,throat);mat('#0a1227').tri(apex,outer,throat)
  paint().tri(outer,apex,[1.141,.413,1.46]).tri(outer,toe,[1.141,.413,1.46]);black().tube([apex,toe,outer],.011,6,true)
  // fastback deck and two narrow spines
  const deck=(u,v)=>{let z=.84+v*2.345;return [.795*u,1.389-.337*v-.204*u**5-.124*v*u*u,z]}
  paint();skin(deck,24,28);skin((u,v)=>{let [x,y,z]=deck(1,u);return [x,y-v*.555,z]},28,2)
  for(let j=0;j<11;j++){let v=.133+j*.062;black().tube(path(u=>deck(u*.713,v),10),.021,7)}
  skin((u,v)=>{let [x,y,z]=deck(u,1);return [x,mix(.158,y,v),z]},24,4)
  for(let j=0;j<3;j++)mat('#bc1823').emissive('#f22136',1.1).box([.436,.511+j*.083,3.174],[1.089,.562+j*.083,3.217],.016)
  // Sail creases flare out of the deck into a sharp, scalloped bat silhouette
  const ridge=[[.708,1.108,.733],[.804,1.165,1.345],[.979,1.252,2.206],[1.169,1.386,2.947],[1.25,1.497,3.368]]
  const foot=[[1.125,.889,.733],[1.188,.89,1.343],[1.261,1.028,2.173],[1.194,.899,2.687],[1.148,.212,3.115]]
  const wing=(u,v,s)=>{let a=curve(foot,u),b=curve(ridge,u);return [mix(a[0],b[0],v)+s*(.006+.162*(1-v)*sin(u*PI)),mix(a[1],b[1],v),mix(a[2],b[2],v)-.087*Math.abs(sin(v*PI*3))*u**9]}
  paint();skin((u,v)=>wing(u,v,1),32,24);mat('#0e1932');skin((u,v)=>wing(u,v,-1),32,24)
  for(let i of [0,1]){skin((u,v)=>wing(i,u,v*2-1),24,1);skin((u,v)=>wing(u,i,v*2-1),32,1)}
  mat('#40557f').tube(path(u=>wing(u,1,0),32),.009,6)
  black().tube(path(u=>wing(1,u,0),24),.01,6)
 })
}
