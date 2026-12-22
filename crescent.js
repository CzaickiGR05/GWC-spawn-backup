import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,bounds=9,pointerEvents='none'
export const shader=material()
export function mesh(m,lod,o){build(m,g=>{
 const k=o.crescent,{sin,cos,PI}=Math
 function glint(){g.color(.97,.024,226);g.metalness(.75);g.roughness(.21);g.emissive(.89,.035,216,2.6)}
 function gold(){g.color(.77,.136,77);g.roughness(.25);g.metalness(.84);g.emissive(.8,.095,82,.48)}
 if(k<=1){
  // Double bevel: burnished spine, bright cutting edge, hollow crescent.
  function v(i,u,h){let a=i/32*4.05-2.025,b=Math.cos(a/2.025*PI*.5);return [.168*sin(a),-.146*cos(a)+u*.087*b-.033,h*b]}
  for(let i=0;i<32;i++)for(let side of [-1,1]){
   glint();g.quad(v(i,0,0),v(i+1,0,0),v(i+1,.32,.015*side),v(i,.32,.015*side));gold();g.quad(v(i,.32,.015*side),v(i+1,.32,.015*side),v(i+1,.88,.009*side),v(i,.88,.009*side));glint();g.quad(v(i,.88,.009*side),v(i+1,.88,.009*side),v(i+1,1,0),v(i,1,0))
  }
  gold();g.cylinder([-.095,0,0],[.095,0,0],.014,.014,10)
 }else if(k===2){gold();g.cylinder([-.41,0,0],[.41,0,0],.022,.022,14);for(let s of [-1,1]){glint();g.cylinder([.28*s,0,0],[.44*s,0,0],.026,.02,14)}}
 else if(k===3){glint();for(let i=0;i<36;i++){let a=i*.068-1.22,b=a+.068,r=1+.09*sin(i*PI/36);g.quad([sin(a),0,-cos(a)],[sin(b),0,-cos(b)],[sin(b)*r,.025,-cos(b)*r],[sin(a)*r,.025,-cos(a)*r])}}
 else if(k===4){for(let h=0;h<3;h++){let a=h*2.094;for(let i=0;i<44;i++){
 let v=(l,w)=>{let t=l/44,q=t*6.8+a,r=.41+.18*sin(t*PI);return [r*cos(q),-1+t*1.9+w*sin(PI*t),r*sin(q)]};g.color(.88,.02,80);g.emissive(.86,.03,209,.7);g.quad(v(i,0),v(i+1,0),v(i+1,.1),v(i,.1));gold();g.quad(v(i,.1),v(i+1,.1),v(i+1,.112),v(i,.112))}}}
 else if(k===5){glint();g.cylinder([0,0,0],[0,0,1],.019,.0001,8)}
 else {glint();for(let i=0;i<25;i++){let q=i*2.4,r=.32+.28*sin(q*4),y=.24+.3*sin(q*2);g.cylinder([.2*cos(q),y*.32,.2*sin(q)],[r*cos(q),y,r*sin(q)],.015,0,5)}}
 })}
