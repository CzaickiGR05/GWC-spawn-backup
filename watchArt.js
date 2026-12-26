import {extra} from './ensemble'
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const local=true,schema='u8',surfaces={lime:'cdn/texture-stone.png.pbr.json',hide:'cdn/texture-leather.png.pbr.json',brick:'cdn/texture-brick.png.pbr.json',iron:'cdn/texture-iron.png.pbr.json',oak:'cdn/texture-oak.png.pbr.json',wet:'cdn/texture-wet-asphalt.png.pbr.json',cloth:'cdn/texture-denim.png.pbr.json'},shader=material(surfaces,{},0,{recolor:Object.keys(surfaces)})
const letters={D:27502,A:11117,I:29847,L:18727,Y:23186,B:27566,U:23407,G:31087,E:31143,F:31140,X:23213,T:29842,R:27565,S:31183}
export function mesh(m,l,t){build(m,g=>{let k=t.watchArt,N='#171c2b',M='#8894a1',Y='#ffa127',W='#ffeab1',R='#ff2248',C='#42edff',D=[-1,1],L='#b79f89',F='#cd9475'
function ink(c,u){g.color(c).surface(u||null,u==='cloth'?.32:2).emissive(c,[R,W,C].includes(c)?2:0).roughness(u==='wet'?.24:.61)}function b(c,x,y,z,w,h,d,u,r=0){ink(c,u);g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],r)}function rod(c,a,z,r,u){ink(c,u);g.cylinder(a,z,r,r,12)}function ball(c,x,y,z,...r){ink(c);g.sphere([x,y,z],r,18)}function type(s,x,y,z,r,v){for(let i=0;i<s.length;i++)for(let j=0;j<15;j++)if(letters[s[i]]&1<<(14-j))b(R,x+((v?0:i*4)+j%3-1)*r,y-((v?i*7:0)+Math.floor(j/3))*r,z,r*1.01,r*1.01,.14)}
if(k===1){b('#333c50',0,-.31,0,340,.6,340,'wet');for(let x=-148;x<150;x+=10)for(let z of [-50,0,50])b(Y,x,0,z,5,.02,.16);for(let j of D){for(let i=0;i<10;i++){let x=j*(9+i*1.55);b(L,j*i*.78,32,-5-i*4,9+i*1.55,64,4.1,'lime');for(let h=3;h<64;h+=4){b(N,j*(4.55+i*.78),h,-5-i*4,.18,2.65,2);b('#edd6b9',j*(4.56+i*.78),h-1.44,-5-i*4,.43,.28,4)}}}b(N,0,34,-2.75,5,54,.5);type('DAILY BUGLE',0,59,-2.35,.67,true);rod(R,[-1,34,-2],[1,34,-2],.29);rod(M,[0,48,-3],[0,48,6],.15);rod(M,[0,64,-4],[0,74,-4],.2)}
if(k===2){for(let i of [-1,1]){for(let y=0;y<=52;y+=4)b('#45404b',0,y,i*12,24.5,.27,.44,'brick');for(let x=-11;x<=11;x+=2)b('#57484a',x,26,i*12,.26,52,.38,'brick');for(let j=0;j<9;j++)b('#39414d',j*2-8,52.7,i*9,1.5,1.4,2,'iron')}b('#745551',0,26,0,24,52,24,'brick');for(let j=0;j<4;j++){g.rotate(0,Math.PI/2,0);for(let y=2;y<52;y+=4){b(M,0,y-1.4,12,24,.24,.55);for(let x=-10;x<=10;x+=4)b(Math.sin(x*y+j)>.56?W:'#26354b',x,y,12,2.3,2.46,.22)}}b(M,0,52,0,25,.5,25,'lime')}
if(k===3){for(let y=0;y<56;y+=4){for(let x of D){rod(Y,[x,y,0],[x,y+4,0],.17);rod(Y,[x,y,0],[-x,y+4,0],.1)}}for(let x=-18;x<18;x+=3){b(Y,x,56,0,3,.26,2,'iron');rod(Y,[x,56,0],[x+1.5,59,0],.13);rod(Y,[x+1.5,59,0],[x+3,56,0],.13);b(Y,x,59,0,3,.24,1)}}
if(k===4){b('#563f45',0,16,0,22,32,19,'brick');rod('#764333',[0,32,0],[0,43,0],4,'oak');for(let y=33;y<44;y+=2)rod(N,[0,y,0],[0,y+.14,0],4.07);b(N,0,38,8,18,8,1);type('BUGLE',-6,39,8.6,.7,false)}
if(k===5){for(let j of D){b('#572f36',j*10,10,0,3,20,34,'brick');for(let z=-12;z<14;z+=5){b(N,j*8.48,5,z,.1,3,3);for(let i=-2;i<=2;i++)b(M,j*8.33,5,z+i*.52,.12,3,.1)}}b('#59303b',0,9,-15,18,18,1,'brick');type('FIXTURES',-6,8,-14.4,.4,false);for(let i=0;i<14;i++)rod(i%2?C:Y,[i-7,1,-14.3],[i-5,2+Math.sin(i),-14.3],.085)}
if(k===6){for(let x=-10;x<=10;x+=4){rod(M,[x,0,-6],[x,9,-6],.13,'iron');rod(M,[x,0,-6],[x+4,6,-6],.1)}b('#944432',0,5.8,-6,23,.4,5,'iron')}
if(k===7){b('#53414d',0,-12,0,30,24,30,'brick');for(let j of D){rod(M,[12*j,0,-10],[12*j,7,-10],.16);b(W,12*j,7,-10,2,.7,.7)}}
if(k===8){b(N,0,-.26,0,4,.5,4,'iron');b(C,0,-.06,2,4,.11,.11);ink(C);g.torus([0,.09,0],[0,1,0],1.35,.065,40)}
if(k===9){ink(C);g.torus([0,0,0],[0,0,1],2,.055,48)}
if(k===10){b(N,0,0,0,.37,.22,.12,'hide',.024);b(N,0,.115,0,.17,.09,.11,null,.024);for(let i=0;i<7;i++)rod(i%2?N:M,[0,0,.04+i*.024],[0,0,.064+i*.024],i%2?.1:.093,'iron');ball('#256497',0,0,.21,.072,.072,.017);b(W,-.126,.068,.065,.044,.022,.01)}
if(k===11){b('#67412b',0,.46,0,2,.92,1.3,'oak',.04);for(let j of D)b(N,j*.7,.46,0,.1,.94,1.33)}
if(k===12){rod('#c43231',[0,0,0],[0,1.18,0],.49);for(let y of [.18,.94])rod(M,[0,y,0],[0,y+.08,0],.5)}
if(k===13){b('#634136',0,-.15,0,12,.3,10,'oak');b('#68829a',0,2,-2,10,6,.3);for(let j of D){b('#d4b99c',j*3,2,-1.7,2.7,6,.5,'lime');b(N,j,1.6,-1.72,.08,4,.14)}for(let i=0;i<32;i++){let a=i*.1;b(L,1.75*Math.cos(a),1.25+1.75*Math.sin(a),-1.55,.29,.29,.29,'lime')}b(N,0,.72,-.55,.88,1.42,.25,'hide',.09);b('#674632',0,.78,.93,3,.14,1.1,'oak',.04);for(let j of D)b('#eee4ce',j,.94,.88,.5,.18,.7)}
if(k>=20&&k<=27)extra(g,k-20,false)
if(k===28){rod('#693726',[0,0,0],[.04,0,.18],.015);ball(R,.04,0,.18,.016,.016,.016)}
if(k>=30&&k<=33){if(k===33){b(N,0,0,.15,.105,.145,.55,'iron');b(N,0,-.12,.2,.07,.25,.11)}else{rod(k===30?L:M,[0,0,0],[0,.85,0],k===30?.049:.029,'iron');if(k===31)b(M,0,.8,0,.18,.13,.08);if(k===32)rod(M,[0,.85,0],[.13,.78,0],.032)}}
})}
