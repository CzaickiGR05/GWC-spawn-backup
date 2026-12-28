import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true
export const surfaces={pulp:'cdn/texture-canvas.png.pbr.json',agate:'cdn/texture-stone.png.pbr.json',scuff:'cdn/texture-steel.png.pbr.json'}
export const shader=material(surfaces,{},0,{recolor:['pulp','agate','scuff'],normalScale:.53})
const {sin:S,cos:C,PI,max,min}=Math,T=PI*2
export function mesh(m,l,t){build(m,g=>{
 const id=t.steveProp;let seed=547,r=()=>((seed=seed*16807%2147483647)/2147483647),paint=(c,s=null,n=.85,b=0)=>g.color(c).surface(s,.15).roughness(n).metalness(b).smooth(.64)
 if(id===1){
 // Irregular egg with a dark throat under overlapping, torn paper courses
 const fib=(a,u)=>.004*S(11*a+u*9)+.002*C(21*a-7*u)+.002*C(39*a-31*u),pt=(a,v,p=0)=>{let u=max(.025,min(.999,v)),y=-.301+.602*u,R=.203*(S(u*PI)**.46)*(1.08-u*.13)+p+fib(a,u);return [R*S(a)+.012*C(5*u),y,R*C(a)+.01*S(8*u)]}
 paint('#6f543e','pulp');g.parametric((a,v)=>pt(T*a,v),108,64)
 for(let h=0;h<11;h++){
 let n=h===0?6:h>8?6:10,shift=r()*T
 for(let i=0;i<n;i++){
 let start=shift+i*T/n,high=(h+1.55)/11,low=(h+.21)/11,fray=r()*16
 function flap(u,v,q=0){let a=start+(u-.5)*T/n*1.16+.12*v,base=low+.027*C(6.7*u)+.016*S(3*a+fray)+.005*S(17*u+fray)+.003*C(48*u),y=base+(high-base)*v;if(h===10)y=min(.999,y);return pt(a,y,q+.0025+(.013+.005*S(9*u+fray))*(1-v)**2+.0015*S(u*32+5*v))}
 paint(['#c7ab8a','#b39475','#d7bda0','#b49b7f','#d5b395','#ab9178','#ccad90'][Math.floor(r()*7)],'pulp');g.parametric(flap,24,8)
 paint('#775a42','pulp');g.parametric((u,v)=>flap(u,0,-v*.007),24,1)
 paint('#e0c9a9','pulp');g.tube(Array.from({length:25},(_,j)=>flap(j/24,.01,.0009)),.00128,4)
 }}
 paint('#604531','pulp');g.cylinder([0,.272,0],[.012,.334,.009],.031,.015,17);paint('#352519');g.sphere([.01,-.284,0],[.062,.01,.061],18);g.sphere([.01,.292,-.01],[.06,.011,.055],18)
 }else if(id===2){paint('#e4c58a');g.cylinder([0,-.102,0],[0,.098,0],.026,.021,18);for(let j=0;j<14;j++)for(let k=0;k<13;k++){
 let a=k*T/13+j*.021,y=-.092+j*.014;if(j>7&&j<13&&S(a)>.12+.06*(j-10)**2)continue
 paint(r()>.2?'#ffce38':'#e6a320',null,.36);g.sphere([.026*S(a),y,.026*C(a)],[.008,.0078,.008],7)}paint('#94653a');g.cylinder([0,-.15,0],[0,-.08,0],.006,.006,9)
 }else if(id===3){paint('#857363','agate');g.flat().hull(Array.from({length:29},()=>[r()*.102-.051,r()*.078-.039,r()*.125-.062]))
 }else if(id===4){paint('#c9bfa7','scuff',.4,.86);g.lathe([[0,-.059],[.037,-.059],[.039,-.055],[.036,.06],[.035,.064],[.033,.061],[.033,-.05],[0,-.05]],28);for(let y of [-.056,.058,-.04,.045])g.torus([0,y,0],[0,1,0],.037,.0025,24);paint('#c44c28','pulp');g.lathe([[.038,-.032],[.038,.036]],28);paint('#fff2b2');g.lathe([[.0385,-.009],[.0385,.013]],28)
 }else{paint('#241814');g.sphere([0,0,0],[.018,.015,.04],7);paint('#ffb82d');for(let z of [-.012,.009,.022])g.cylinder([0,0,z],[0,0,z+.007],.018,.017,7);paint('#efe9c5');for(let s of [-1,1])g.sphere([s*.028,.014,.006],[.025,.002,.012],6)}
})}
