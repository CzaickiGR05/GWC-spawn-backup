// The emergency ladder starts at the forward casement, hooks over the doghouse,
// then becomes the ratlines either side of the old fishing mast.
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,bounds=24
export const surfaces={oakStay:'cdn/texture-weathered-gray-brown-salt-stained-oak-grain.png.pbr.json',staySteel:'cdn/texture-steel.png.pbr.json'}
export const shader=material(surfaces,{},0,{recolor:['oakStay','staySteel']})
export function mesh(m,l,o){build(m,g=>{
 const TAU=Math.PI*2,A='#ccc5ab',B='#69391e',D='#46241b',R='#a44623',F='#e6c04d',M='#62747b',T='#a58257',s=Math.sin,c=Math.cos
 const coat=k=>g.color(k).surface(k===M?'staySteel':'oakStay',1).metalness(k===M?.78:0).roughness(k===M?.23:.43)
 const rod=(k,a,b,r=.02,n=10,f=r)=>coat(k).cylinder(a,b,r,f,n),bar=(k,x,y,z,w,h,d)=>coat(k).box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],.006)
 const tie=(x,y,z,r=.104,n=5)=>{for(let j=0;j<n;j++)coat(j%2?T:'#b8976a').torus([x,y+.025*j,z],[0,1,0],r,.015,14)}
 if(o.stays===1){bar(B,0,0,0,1.12,.087,.237);bar(A,0,.053,0,1.12,.022,.21);for(let i=0;i<5;i++)rod(T,[.55,.01,.08-.041*i],[.65+.1*s(i*56),-.04,.07-.041*i],.022,5,.003);return}
 if(o.stays===2){for(let d of [-1,1]){rod(T,[d*.23,0,.37],[d*.32,.05,.08]);coat(T).tube([[d*.32,.05,.08],[d*.33,.09,-.21],[d*.23,.04,-.45],[d*.19,-.06,-.52]],.015,7)}return}
 rod(B,[0,2.25,.24],[0,10.37,.24],.14,16,.068)
 for(let d of [-1,1]){
 rod(M,[.7+.32*d,.13,-3.15],[.7+.32*d,2.73,-3.15],.028);rod(A,[.7+.32*d,2.73,-3.15],[.32*d,3.34,-.11],.027)
 rod(T,[d*.52,2.21,.24],[d*.21,9.54,.24]);rod(T,[d*.211,9.56,.24],[d*1.4,.44,-3.37],.012)
 for(let i=0;i<7;i++)rod(M,[d*.52,8.92+i*.054,.24],[d*.52,8.92+i*.054,.24+.025],.034)
 rod(M,[0,7,.24],[d*1.25,7.67,.24],.02);rod(A,[0,7.67,.24],[d*1.28,7.67,.24],.042)
 coat(D).tube([[d*1.26,7.67,.24],[d*1.19,6.7,.45],[d*.9,4.41,1.54],[d*1.88,.44,4.95]],.011,6)
 for(let y of [3.55,5.78,7.74,9.35])tie(0,y,.24,.15-y*.006)
 }
 for(let j=0;j<9;j++)rod(j%3?B:F,[.38,.21+j*.3,-3.15],[1.02,.21+j*.3,-3.15],.036)
 for(let j=0;j<10;j++)bar(j%2?B:D,.7-.055*j,2.64+.047*j,-3.12+.31*j,.62,.066,.248)
 for(let j=0;j<22;j++){let y=2.98+j*.29,w=.52-.012*j;rod(j%5?A:F,[-w,y,.24],[w,y,.24],.024);for(let d of [-1,1])tie(d*w,y-.025,.24,.023,3)}
 for(let i=-2;i<=2;i++)bar(i%2?D:B,0,9.03,.55+.132*i,1.14,.078,.126)
 for(let d of [-1,1]){rod(M,[d*.53,9,.26],[d*.53,9.56,.26],.023);bar(F,d*.53,9.09,.55,.06,.04,.68);rod(M,[d*.51,9.02,.78],[0,8.21,.24],.036)}
 rod(M,[0,9.56,.24],[0,10.52,.24],.055);rod(R,[0,10.43,.24],[0,10.62,.24],.091);rod(M,[0,10.62,.24],[0,10.65,.24],.108)
 for(let j=0;j<6;j++){let k=j/6,a=(k,y)=>[-k*1.08,10.24-k*.13+y*(1-k),.24+.14*s(k*8)];coat(R).quad(a(k,0),a(k,.29),a(k+1/6,.29),a(k+1/6,0))}
})}
