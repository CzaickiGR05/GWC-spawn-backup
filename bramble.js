import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,surfaces={cinder:'cdn/texture-bark.png.pbr.json',sap:'cdn/texture-leather.png.pbr.json'},shader=material(surfaces,{},0,{recolor:['cinder','sap'],normalScale:.66})
const {sin:S,cos:C}=Math
export function mesh(m,l,t){build(m,g=>{let i=t.bramble,n=i*197,R=()=>(n=n*16807%2147483647)/2147483647
function mat(w){return g.surface(w?'sap':'cinder',.23).roughness(w?.38:.87).color(w?'#302021':'#17161b')}
function root(a,b,r,tw=1){for(let k=0;k<10;k++){let q=R()*6.28,p=[],rs=[];for(let j=0;j<=25;j++){let u=j/25,v=q+u*12*tw,d=k?r*(.63+.32*S(v*1.8)):0,h=r*S(u*3.14);p.push(a.map((x,c)=>x+u*(b[c]-x)+[d*C(v)+h*S(u*6),d*.41*S(v),d*S(v)+h*C(u*8)][c]));rs.push(r*(k===0?.71:k<5?.36:.133)*(1+.24*S(v*3)))}mat(k%3===1).tube(p,rs,9);let [x,y,z]=p[8+k];if(k<4)mat(k===1).sphere([x,y,z],[r*.68,r*.85,r*.75],11);let f=R()*.21;mat(false).tube([[x,y,z],[x+.04*C(q),y-.032,z+.03*S(q)],[x+.03*C(q),y-f,z+.05*S(q)],[x+.07*C(q),y-f-.06,z+.04*S(q)]],[.006,.005,.002,.0003],5)}}
if(i===1||i===2){let head=i===1;for(let k=0;k<(head?56:35);k++){let a=R()*6.28,b=R()-.5,r=.132+.105*R();mat(k%4===1).tube(Array.from({length:32},(_,j)=>{let u=j*.203+a,d=r+.044*S(3*u+a);return [d*C(u)+.051*b,(head?-.025:.46)+.27*b+.082*C(2*u+a),d*.86*S(u)]}),k<18?.042:.012,9)}}
if(i===1)root([0,-.29,.05],[.06,.12,0],.084)
if(i===2){root([0,0,0],[0,.57,0],.071);for(let s of [-1,1]){root([0,.48,0],[s*.383,.518,0],.094);root([s*.332,.46,0],[s*.055,-.046,0],.029);for(let k=0;k<8;k++){let x=s*(.47+R()*.19),z=R()*.28-.12,y=.52+R()*.24;mat(k===3).tube([[0,.45,z],[.18*s,.63,z+.06],[s*.33,y,z],[x,.53,z],[x*1.11,.38,z-.07],[x*.98,.28-R()*.29,z]],[.051,.04,.034,.023,.012,.001],9);mat(false).tube([[x,.53,z],[x*1.16,.57,z],[x*1.28,.49+R()*.18,z+.08]],[.019,.011,.001],6)}}}
if(i===3){root([0,.03,0],[0,.55,.03],.057);for(let s of [-1,1])root([0,.065,0],[s*.19,-.08,0],.064)}
if(i===4||i===5)root([0,.02,0],[0,-.55,0],i===4?.062:.047)
if(i===6)mat(false).tube([[0,0,0],[.02,-.11,0],[.01,-.21,-.04],[0,-.235,-.081]],[.022,.018,.009,.001],9)
if(i===7)root([0,0,0],[.068,-.29,.026],.015)
if(i===8)for(let s of [-1,0,1])root([0,0,0],[s*.062,-.052,-.14],.017)
})}
