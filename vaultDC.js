export function vault(g,i,{box:b,p,rod:r,C,M,S,iron,side}){
const blue=()=>C('#63dcff',null,1.45),steel=()=>C('#435576',M),rock=()=>C('#393746',S),ring=(x,y,z,R,t)=>g.torus([x,y,z],[0,1,0],R,t,48)
if(i===116){rock();b(0,-.6,0,2,9,14);for(let j=0;j<32;j++){C(j%2?'#46434a':'#393845',S);g.sphere([1,1+(j%4)*2.1,(Math.floor(j/4)-3.5)*1.82],[1.1+.59*Math.sin(j*12),1.95,1.83],6)}iron();b(-1,0,0,.4,8,12);return}
// Radial deck and two spans, with the landing clear to the shaft.
steel();b(0,-.62,20,6,.62,22);b(-17,-.66,0,14,.66,5);b(-23,-.8,0,9,.8,27);b(13,-.6,0,9,.6,10);p(0,-.82,0,12.23,.82,12.23,64)
for(let R of [11.8,12.2]){blue();ring(0,-.28,0,R,.074)}
side(s=>{for(let z=12;z<=30;z+=2){iron();p(s*2.88,0,z,.06,1);blue();r([s*2.88,1,z],[s*2.88,1,z+2],.038);steel();b(0,.006,z,5.8,.013,.08);r([s*2.8,-.6,z],[s*2.8,-3,z+2],.13);r([s*2.8,-3,z],[s*2.8,-.6,z+2],.13)}for(let x of [-23,-7,7,23]){steel();p(x,-12,s*5,1.04,12);blue();ring(x,-1.25,s*5,1.05,.07)}})
// Weathered spurs on the perimeter, leaving open sightlines across the lake.
for(let j=0;j<126;j++){
 let a=j*2.4,x=Math.cos(a)*(46+8*Math.sin(j*33)),z=Math.sin(a)*(37+4*Math.cos(j*37));if(x>0&&Math.abs(z)<9||z>0&&Math.abs(x)<8)continue
 C(j%3?'#454455':'#343541',S);let h=3+6*Math.sin(j*19);if(j%3===0)p(x,-16,z,4+2*Math.sin(j),15+h,.16,7)
 let f=.75+.22*Math.sin(j*74);p(x*f,16+h,z*f,.08,17,2.5+1.9*Math.cos(j*73),7)}
iron();p(0,0,0,12,.045,12,64);for(let R of [5,5.35,10,11.8]){blue();ring(0,.06,0,R,.041)}
for(let j=0;j<40;j++){g.save();g.rotate(0,j*.15708,0);steel();b(0,.045,8,.055,.022,4);if(Math.abs(Math.sin(j*.15708))>.32&&Math.abs(Math.cos(j*.15708))>.32){p(0,0,12,.08,1);r([0,1,12],[1.88,1,11.85],.065)}g.restore()}
C('#7496bd',M,.4);p(0,.05,0,4.95,.018,4.95,60);C('#080f1a');side(s=>{let path=[[0,-.8],[.4,-1.6],[.46,-.47],[1.15,-.55],[1.5,-1.24],[4,-1.6],[3.3,-.3],[3.2,1],[2,.57],[1.35,1.5],[.69,1.45],[0,2.5]];for(let j=1;j<path.length;j++)g.tri([0,.08,0],...path.slice(j-1,j+1).map(([x,z])=>[s*x,.08,z]))})
for(let j=0;j<14;j++){iron();p(0,12+j*.62,0,4+j*.21,.45,4+j*.21,36);blue();ring(0,12+j*.62,0,3.99+j*.21,.074)}
for(let j=-3;j<=3;j++){g.save();g.rotate(0,j*.235,0);iron();b(0,0,-9,2.13,1.2,1.48,.09);for(let k=0;k<2;k++){let y=1.45+1.48*k;steel();b(0,y,-9.68,2.21,1.47,.23,.06);C('#082048',null,.66);b(0,y+.08,-9.54,2.06,1.31,.08);blue();for(let n=0;n<16;n++){b(-.92+.12*n,y+.23,-9.49,.053,.51+.34*Math.sin(n*j+k+n),.03);b(-.86+.11*n,1.2,-8.74,.064,.025,.23)}}g.restore()}
iron();p(0,0,-6.9,.33,.6);b(0,.55,-6.9,1.26,.25,1.24,.1);b(0,.6,-6.36,1.17,1.6,.26,.1)
side(s=>{steel();for(let j of [-1,1])r([s*10,-.6,j*5],[s*6,-9,j*3],.48);for(let j=0;j<3;j++)r([s*(3+j),12,-1],[s*(4+j),33,-1],.09)})
for(let j=-2;j<=2;j++){let z=j*5;iron();b(-24,0,z,4,5,4.92,.18);blue();b(-21.96,4.48,z,.14,.11,4);steel();p(-21.6,0,z,1.54,.32);C('#111624',M);g.sphere([-21.6,2.46,z],[.5,.84,.72],14);p(-21.6,3.14,z,.38,.67);side(s=>{p(-21.6,.29,z+s*.35,.26,1.8);p(-21.6,2,z+s*.78,.21,1.05);p(-21.6,3.73,z+s*.25,.13,.47,0);blue();b(-21.24,3.47,z+s*.13,.05,.047,.14);iron()})}
// east ramp, local x from the hub
let H=x=>Math.min(37,Math.max(0,(x-40)*.37));for(let x=16;x<140;x+=4){let y=H(x),Y=H(x+4);C('#414959','tarDC');g.hull([x,x+4].flatMap(u=>[-5,5].flatMap(z=>[[u,H(u)+.04,z],[u,H(u)-.65,z]])));side(s=>{blue();if(x<132)r([x,y+.08,s*4],[x+3.6,y+.08+.9*(Y-y),s*4],.054);if(x>=40&&x<136){steel();p(x,y,4.86*s,.21,6.3);r([x,y+6.3,s*4.86],[x,y+7,0],.28);blue();r([x,y+5,s*4.6],[x+3.6,y+5+.9*(Y-y),s*4.6],.09)}})}
}
