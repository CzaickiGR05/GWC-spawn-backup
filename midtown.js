// 36m parcels. Build the whole street wall, not just the camera-facing side.
export function parcel(g,id){
let iron='#252834',sand='#b39977',cream='#ddcbb2',gold='#cc9445',glass='#233645',tile=['#844737','#99745d','#6a4a40','#c0ab91','#8c5948','#6d4137'][id%6],trim=id%2?cream:sand,roof=id===5||id===6,H=roof?24:52,r=roof?15:12
function b(c,x,y,z,w,h,d,u){g.color(c).surface(u||null,2).roughness(c===glass?.17:.64).metalness(c===iron?.55:0).box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2])}
function bar(a,z,f=.043){g.color(iron).surface(null).cylinder(a,z,f,f,7)}
g.save();b(tile,0,H/2,0,2*r,H,2*r,'brick');b('#898180',0,.09,0,2*r+4,.18,2*r+4,'lime');b('#49454a',0,H-.08,0,r*2,.17,r*2,'wet')
for(let j=0;j<4;j++){g.save().rotate(0,j*Math.PI/2,0).translate(0,0,r)
for(let [y,w] of [[.43,.24],[4.24,.44],[4.66,.23],[8.42,.26],[H-4,.36],[H-1,.41],[H-.43,.71],[H-.08,.85]]){b(trim,0,y,0,r*2+w*2,.27,w*2,'lime');b('#584239',0,y-.17,.12,r*2+w*2,.08,w*1.75)}
for(let x=-r+1.5;x<r;x+=3){let q=(x+16.5)*7+j*5+id*13
b(trim,x-1.42,2,.16,.37,4,.4,'lime');b(iron,x,2.14,.056,2.55,3.63,.17);b(glass,x,2.14,.16,2.32,3.44,.07);for(let y of [1,3.16])b(gold,x,y,.23,2.48,.052,.09);b(gold,x,2,.22,.066,3.44,.08);b(iron,x,3.89,.6,3,.19,1.38);b(id%2?'#6a1926':'#1b504c',x,3.76,1.26,3,.34,.1);b(gold,x,3.61,1.32,3,.044,.04)
for(let y=6.4;y<H;y+=4){let lit=(q*19+Math.floor(y/4)*13)%17<3;b(iron,x,y,.055,1.94,2.81,.16);b(lit?'#ffce90':q%3?glass:'#3d5263',x,y,.145,1.72,2.57,.052);b(iron,x,y+.21,.2,1.82,.094,.083);b(iron,x,y,.19,.073,2.64,.07);b(trim,x,y-1.43,.21,2.24,.19,.55);if(y<9||y>H-5||id===2){b(trim,x,y+1.42,.19,2.15,.21,.43);b(cream,x,y+1.48,.34,.39,.36,.28);for(let side of [-1,1])b(trim,x+side*.99,y,.147,.16,2.86,.29)}if((q+Math.floor(y/4))%11===0){b('#938d83',x,y-.98,.48,1.48,.69,.62);for(let i=-2;i<=2;i++)b(iron,x,y-.94+i*.091,.81,1.28,.049,.045)}}
b(trim,x-1.45,H/2+.5,.06,.19,H-9,.24);for(let k=-1;k<=1;k++)b(trim,x+k,H-.74,.46,.36,.52,.44)}
if(j===id%4||j===2){for(let y=5;y<H-3;y+=4){b(iron,0,y,1,6.6,.14,1.74);bar([-3.3,y+1,1.85],[3.3,y+1,1.85]);for(let i=-9;i<=9;i++)bar([i*.36,y,1.85],[i*.36,y+1,1.85],.029);for(let i=0;i<16;i++)b(iron,-2+i*.25,y+i*.25,1.34,.29,.09,.88);bar([-2,y+1,1.8],[2,y+5,1.8])}}
g.restore()}
if(!roof){for(let x of [-8,8]){b('#6b6460',x,H+.81,-6,4,1.6,5,'iron');for(let k=0;k<9;k++)b(iron,x,H+.3+k*.14,-3.46,3.6,.071,.14);for(let i of [-1,1])bar([x,H,-6+i],[x,H+2,-6+i],.76)}if(id%2){for(let side of [-1,1])for(let t of [-1,1])bar([side*1.7,H,5+t*1.7],[side*1.7,H+3,5+t*1.7],.13);g.surface('oak',2).color('#946143').cylinder([0,H+3,5],[0,H+9,5],3,3,24);for(let i=0;i<6;i++)bar([0,H+3+i,5],[0,H+3.1+i,5],3.08);g.color(iron).cylinder([0,H+9,5],[0,H+10.6,5],3.4,.12,24)}}g.restore()}
