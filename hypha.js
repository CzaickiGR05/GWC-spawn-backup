import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,surfaces={root:'cdn/texture-bark.png.pbr.json',wet:'cdn/texture-leather.png.pbr.json'},shader=material(surfaces,{},0,{recolor:['root','wet'],normalScale:.45})
const {sin:S,cos:C}=Math
export function mesh(m,l,t){build(m,g=>{let i=t.hypha,n=i*43+5,R=()=>(n=n*16807%2147483647)/2147483647
function strand(path,r,k=0){g.surface(k?'wet':'root',.19).color(k?'#281c1a':'#151419').roughness(k?.34:.79).tube(path,r,9)}
function rope(a,b,r,w=.03,count=8){for(let k=0;k<count;k++){let q=R()*6.28,h=R()*10,points=[],width=[];for(let j=0;j<=24;j++){let u=j/24,f=S(u*3.14159),v=q+u*(9+h),d=k?(.67+.37*S(2*v))*r:0;points.push(a.map((x,c)=>x+u*(b[c]-x)+[w*f*S(u*6)+d*C(v),.36*d*S(v),w*f*C(u*5)+d*S(v)][c]));width.push(r*(k===0?.62:k<4?.26:.091)*(.87+.23*S(v*3)))}strand(points,width,k%3===1?1:0);if(k>3)strand([points[6],points[8],[points[8][0]+.048*S(q),points[8][1]-.09,points[8][2]+.04*C(q)]],[.002,.001,.0001])}}
if(i===1||i===10){for(let k=0;k<48;k++){let q=R()*6,h=R()-.5,a=R()*.9+.1;strand(Array.from({length:34},(_,j)=>{let v=j*.197+q,r=.158*a+.018*S(v*4+q);return [r*C(v)+.035*h,.16*h+.061*S(v*2+q)+.036*C(v),r*S(v)]}),k<21?.023:.007,k%4===0)}rope([0,-.214,.04],[0,.08,0],.053);rope([-.2,-.058,.052],[.22,-.03,.025],.02)}
else if(i===2){rope([0,0,0],[.018,.56,.054],.026,.082);for(let a of [-1,1]){rope([0,.48,.03],[a*.391,.526,0],.036);rope([a*.36,.52,0],[.025,.625,-.048],.021);rope([a*.307,.48,0],[a*.064,-.07,0],.011,.06);for(let j=0;j<4;j++)strand([[0,.476-j*.071,.053],[a*(.274-.036*j),.448-j*.071,0],[a*(.24-.039*j),.39-j*.074,-.11],[a*.108,.361-j*.061,-.131]],.006-j*.001)}}
else if(i===3){for(let a of [-1,1])rope([0,.14,0],[a*.194,-.085,0],.03);rope([0,.026,0],[0,.56,.034],.033,.066)}
else if(i===4||i===5)rope([0,.015,0],[0,-.54,0],i===4?.031:.022,i===4?.033:.017)
else if(i===6)rope([0,0,0],[0,-.232,-.029],.011,.018,4)
else if(i===7)rope([0,0,0],[.068,-.29,.026],.004,.038,3)
else if(i===8){for(let a of [-1,0,1])rope([0,0,0],[a*.051,-.055,-.161],.013,.007,3)}
else if(i===9){for(let k=0;k<26;k++){let a=k*2.4;strand([[0,0,0],[2*S(a),.11,2*C(a)],[3*S(a),.13,3*C(a)],[3.6*S(a),R()*1.65,3.6*C(a)]],[.047,.075,.088,.001])}}
else for(let k=0;k<7;k++)strand([[0,0,0],[.035*S(k),0,-.08],[.118*C(k),0,-.195]],.006)
})}