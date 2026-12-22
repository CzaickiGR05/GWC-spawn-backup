import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,bounds=5
export const shader=material().replace('return Painted_(',`let grit=fract(sin(dot(floor(c.at*410.),vec3f(19.4,41.6,30.7)))*1347.9);color*=.88+.24*grit;if(castSteel(c.thing)>=64.){color+=vec3f(.34,.64,.86)*pow(1.-abs(dot(normal,normalize(camera.at-c.at))),2.);}return Painted_(`)
export function mesh(m,l,t){build(m,g=>{let k=t.castSteel%64,S=.42,D=.21,L=.61;g.scale(.001,.001,.001)
function mat(a){g.color(a,.025,258);g.metalness(.72);g.roughness(a===L?.26:.42);g.emissive(.9,.09,232,a===1?5:0)}
function b(a,x,y,z,w,h,d,r=15){mat(a);g.box([x-w,y-h,z-d],[x+w,y+h,z+d],r)}function o(a,x,y,z,w,h,d){mat(a);g.sphere([x,y,z],[w,h,d],28)}function c(a,p,q,r,f=r){mat(a);g.cylinder(p,q,r,f,20)}function disc(a,x,y,z,r,h){c(a,[x,y,z],[x,y,z-h],r)}
function plate(a,p,d){mat(a);g.extrude(p,d,12)}
if(k===1){o(D,0,997,0,192,205,183);o(D,0,420,0,456,541,315);o(S,0,70,0,349,219,260);for(let i=0;i<4;i++)c(i%2?D:L,[0,142+i*28,0],[0,165+i*28,0],344-i*8);b(D,0,577,280,339,307,121,62)
for(let s of [-1,1]){g.save();g.scale(s,1,1);o(S,218,579,-83,270,339,288);g.save();g.translate(0,0,-316);g.rotate(0,.29,0);plate(S,[[23,838],[355,820],[472,685],[430,386],[352,324],[154,422],[40,718]],126);g.restore();c(L,[260,789,80],[546,1024,48],29);c(D,[546,1024,48],[710,824,30],54);o(L,546,1024,48,56,57,57);c(S,[62,883,-234],[383,966,-72],92,141);c(D,[s*0+236,366,310],[236,815,310],122);for(let i=0;i<7;i++)b(L,213,500+i*32,435,92,7,10,4);for(let y of [390,742])disc(D,321,y,-338,19,55);g.restore()}
for(let [r,z,a] of [[237,304,D],[211,395,S],[167,425,L],[149,442,D],[121,453,1]])disc(a,0,583,-z,r,94);for(let i=0;i<12;i++)disc(L,190*Math.sin(i*.524),583+190*Math.cos(i*.524),-512,12,18)}
if(k===2){
 // Crown, separate visor band and tapering jaw. Project inlays onto curved face.
 const rows=[[-168,81,149],[-140,103,159],[-98,136,168],[-79,146,171],[0,146,179],[4,146,177],[87,145,172],[126,140,166],[156,128,154],[187,104,130],[208,73,94],[220,41,56],[224,1,2]]
 function point(x,y,d=0){let i=Math.max(1,rows.findIndex(a=>a[0]>=y)),[h,w,z]=rows[i-1],[H,W,Z]=rows[i],f=(y-h)/(H-h),u=x/(w+(W-w)*f);return [x,y,-(z+(Z-z)*f)*Math.sqrt(Math.max(0,1-u*u))-d]}
 function ring(i,j){let [y,w,z]=rows[i],a=j*Math.PI/24;return [w*Math.sin(a),y,-z*Math.cos(a)]}
 for(let i=1;i<rows.length;i++){mat(i===5?D:S);for(let j=0;j<48;j++)g.quad(ring(i-1,j),ring(i,j),ring(i,j+1),ring(i-1,j+1))}
 for(let s of [-1,1]){function band(a,l,r,b,B,t,T,d){mat(a);let edge=(i,v)=>point(s*(l+(r-l)*i),v?t+(T-t)*i:b+(B-b)*i,d);for(let j=0;j<12;j++){let u=j/12,v=(j+1)/12;g.quad(edge(u,0),edge(v,0),edge(v,1),edge(u,1))}}
 band(D,33,123,6,26,52,91,3);band(.54,36,120,9,28,50,87,5);band(.23,39,117,12,31,47,83,7);band(1,44,101,20,35,38,61,9)
 band(.31,78,139,-165,-80,-110,-21,4);band(.51,79,134,-163,-78,-157,-73,7)
 band(D,0,24,-114,-114,-94,-94,4);band(D,39,70,-114,-114,-94,-100,4);band(.59,0,24,-116,-116,-113,-113,6);band(.59,39,70,-116,-116,-113,-113,6)
 band(.28,35,39,203,202,216,215,5);c(D,[133*s,0,0],[150*s,0,0],56)
 }}
if(k===3){o(D,0,0,0,210,210,201);c(S,[0,-337,0],[0,8,0],148,178);o(S,0,82,0,233,175,221);b(S,0,76,-141,165,124,77,44);for(let x=-2;x<=2;x++)for(let i=-1;i<=1;i++)disc(D,x*54,72+i*53,-216,18,6);for(let s of [-1,1]){c(L,[s*126,-353,105],[s*161,-48,105],33);c(D,[s*148,-195,105],[s*161,-48,105],50)}o(D,0,-374,0,162,131,151)}
if(k===4||k===5){c(D,[0,-472,0],[0,0,0],123,135);c(S,[0,-392,0],[0,-87,0],149,189);b(S,0,-506,0,128,105,110,33);for(let i=-2;i<2;i++){b(L,i*57+29,-601,-26,25,68,55);b(D,i*57+29,-647,-70,23,31,49)}for(let i=0;i<7;i++)b(D,0,-126-32*i,-175+i*4,81,8,12,6);if(k===5){b(D,-158,-210,0,83,203,138);for(let z of [-82,0,82]){c(L,[-184,-430,z],[-184,-92,z],36);c(S,[-184,-501,z],[-184,-430,z],4,37)}}}
if(k===6){for(let i=0;i<6;i++){let x=65*Math.cos(i*1.047),z=65*Math.sin(i*1.047);c(L,[x,0,z],[x,-656,z],24);c(D,[x,-657,z],[x,-661,z],17)}for(let y of [-580,-327,-180])c(D,[0,y,0],[0,y+57,0],101)}
if(k===7){c(D,[0,0,0],[0,-540,0],182,138);o(S,0,-214,0,211,266,209);for(let s of [-1,1])c(L,[139*s,-106,116],[139*s,-522,116],32)}
if(k===8){o(D,0,0,0,199,193,181);disc(L,0,0,-141,106,79);c(S,[0,-628,0],[0,-100,0],224,164);b(S,0,-326,-135,143,241,85,61);c(L,[0,-520,189],[0,-138,165],49);b(D,0,-631,-50,205,88,301,42);for(let x of [-1,1])b(S,x*101,-639,-243,94,77,146,36);c(D,[0,-517,196],[0,-698,196],92,123)}
if(k===9)c(1,[0,0,0],[0,-530,0],105,18);if(k===10)o(1,0,0,0,200,200,180);if(k===11)c(.77,[0,0,0],[65,0,0],15);if(k===12)c(1,[0,0,0],[0,0,930],10);if(k===13){for(let i=0;i<8;i++){g.rotate(0,.785,0);mat(D);g.tube([[0,0,0],[153,0,-1100],[-92,0,-1640],[233,0,-3069]],[32,21,13,1],5)}}
},undefined,undefined,l)}
