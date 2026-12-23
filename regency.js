import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const local=true,schema='bool'
export const shader=material({}, {},0,{fragment:`if(c.normal.y>.9&&c.at.y<4.08){let p=c.at.xz;let t=grained(p*.64).x;let v=abs(sin(p.x*3.+p.y*1.6+t*5.+grained(p*4.).x*.5));s.color=vec3f(.023,.03,.033)+.12*(1.-smoothstep(.01,.13,v));s.roughness=.13;s.emissive+=s.color*.42+vec3f(.065,.08,.094)*smoothstep(.73,.97,cos(p.x*1.9+t*.45));}`})
export function mesh(m){build(m,g=>{const black=[.21,.016,259],steel=[.68,.023,235],silver=[.88,.014,230],jade=[.37,.085,174],light=[.98,.077,83],glass=[.28,.04,207];function b(c,x,y,z,w,h,d){g.color(...c);g.box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2])}function bar(c,a,v,r){g.color(...c);g.cylinder(a,v,r,r,18)}
b(black,0,.006,-22,61.8,.038,43.85);b(steel,0,0,9,77,.059,18);b(glass,0,3.74,.59,4,8.16,.14);for(let j=0;j<15;j++)b(steel,0,4.4+j*.52,.7,4,.084,.18);g.roughness(.24);g.metalness(.49)
for(let s of [-1,1]){for(let i=0;i<4;i++){let x=s*(5+i*7);bar(silver,[x,0,3],[x,12,3],.79);for(let j=1;j<7;j++)bar(steel,[x,j*1.8,3],[x,j*1.8+.027,3],.8);b(glass,x,0,.33,6.98,12,.17);for(let j=-2;j<=2;j++)b(steel,x+j*1.4,0,.44,.053,12,.08);for(let j=0;j<16;j++)b(steel,x,3.4+j*.52,.48,7,.073,.16)}
for(let j=0;j<4;j++){let z=-5-j*10;bar(silver,[s*13,0,z],[s*13,12,z],.64);for(let q of [-1,1])bar(steel,[s*13,2,z],[s*13+q*3,11.9,z],.24)}
for(let j=0;j<3;j++){let z=-6-10*j;b(black,s*30,0,z,1,7,9.8);b(jade,s*29,3,z,2,.87,9.8);g.emissive(.78,.14,193,3);for(let y of [3,3.24,3.86])b(silver,s*27.94,y,z,.09,.063,9.8);g.emissive(0,0,0,0)}
for(let z of [-7,-20]){let x=s*6;b(black,x,0,z,1.5,.89,3.4);b(steel,x,.86,z,1.6,.11,3.5);for(let j=0;j<26;j++){let a=j*2.4;bar(jade,[x,.95,z],[x+Math.cos(a)*.8,1.42+j%5*.18,z+Math.sin(a)*1.52],.073)}}}
b(black,0,3.3,2.3,59,1,4.6);b(black,0,11.8,2.3,62,.4,4.6);g.emissive(...light,2);for(let j=-36;j<=36;j++)b(light,j*.77,3.24,4.1,.16,.07,.16);for(let i=0;i<10;i++)b(light,0,11.75,-2-i*4,58,.12,.18);g.emissive(0,0,0,0)
g.translate(9,0,14);b(black,0,0,0,6.6,1.65,1.86);g.translate(0,1.64,0);g.color(...silver);g.metalness(.68);g.extrude([[-1.86,0],[-2.8,1.55],[-2.32,2.89],[.54,4.24],[1.97,4.12],[-1.71,2.05],[-1.13,.97],[2.26,2.99],[1.96,1.68],[.98,.72],[-.39,0]],.84,.035);g.translate(1.54,3.19,0);g.rotate(0,0,.53);g.color(...steel);g.sphere([0,0,0],[1.16,.65,.84],40);g.color(...black);for(let j=0;j<32;j++){let a=j*2.4,x=.63*Math.cos(a),y=.3*Math.sin(a*3);g.sphere([x,y,.835*Math.sqrt(1-x*x/1.35-y*y/.43)],[.135,.069,.044],8)}
})}
g.roughness(.114);g.metalness(.94);g.color(.64,.034,241);g.sphere([0,0,0],[1.16,.65,.84],56)
function globe(x,y,d=.015){let a=x*.017453,b=y*.017453;return [(1.16+d)*Math.sin(a)*Math.cos(b),(.65+d)*Math.sin(b),(.84+d)*Math.cos(a)*Math.cos(b)]}
g.color(.86,.014,213);for(let a=-75;a<90;a+=15)g.tube(Array.from({length:61},(_,i)=>globe(a,i*3-90,.005)),.006,5);for(let b=-60;b<=60;b+=20)g.tube(Array.from({length:61},(_,i)=>globe(i*3-90,b,.005)),.006,5)
let shapes=[[[-99,62],[-72,72],[-49,65],[-44,51],[-35,58],[-20,49],[-38,37],[-44,25],[-57,31],[-59,18],[-48,9],[-56,10],[-75,27],[-87,47]], [[-52,11],[-36,8],[-28,1],[-13,-6],[-20,-21],[-30,-29],[-42,-54],[-45,-32],[-49,-18],[-58,-6]], [[-31,78],[-4,81],[3,71],[-19,60]],[[3,35],[22,38],[32,31],[52,31],[59,15],[70,10],[58,-2],[52,-20],[39,-35],[33,-32],[28,-9],[23,5],[6,5],[-1,17]],[[8,38],[10,46],[19,54],[14,59],[31,71],[39,64],[61,69],[86,74],[107,58],[100,30],[90,10],[80,26],[68,29],[64,17],[54,27],[49,40],[37,43],[32,36],[24,44]],[[5,52],[0,59],[7,58],[10,52]]]
g.color(.95,.011,225);g.roughness(.24);g.emissive(.74,.014,225,.32)
for(let pts of shapes)for(let y=-54;y<82;y+=2){let xs=[];for(let i=0;i<pts.length;i++){let [a,b]=pts[i],[x,z]=pts[(i+1)%pts.length];if((b>y)!=(z>y))xs.push(a+(x-a)*(y-b)/(z-b))}xs.sort((a,b)=>a-b);for(let j=0;j<xs.length;j+=2)for(let a=xs[j];a<xs[j+1];a+=4){let b=Math.min(a+4,xs[j+1]);g.quad(globe(a,y-1),globe(b,y-1),globe(b,y+1),globe(a,y+1))}}
})}
