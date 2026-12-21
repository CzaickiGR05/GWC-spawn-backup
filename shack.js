// East elevation looks out over the planks. Dimensions in metres.
export function shack(g,b,tube,turn,wire,barrel,coil,deck,loft,ring){
const oak='dockWood',slate='roofSlate',iron=[.235,.016,231],trim=[.704,.023,94],tar=[.225,.026,58],glass=[.32,.04,214],P=Math.PI
const beam=(s,x,y,z,w,h,d)=>turn(x,y,z,0,()=>b(oak,0,0,0,w,h,d),0,s)
deck(8,6,.04)
// slatted undercroft and tide-stained bracing
for(let x of [-3.58,-1.86,.12,1.1,3.56])for(let z of [-2.44,.16,2.42]){tube(oak,x,-.02,z,.131,2.91,.88);for(let h of [.12,2.38])tube(iron,x,h,z,.135,.073);if(z<0)b(tar,x,2.53,0,.18,.25,5.6)}
for(let z of [-2.35,.1])for(let x of [-2.7,2.35])beam(.76,x,1.4,z,3,.16,.15)
b(tar,0,1.36,-2.58,7.29,2.66,.13);b(oak,0,2.72,0,7.34,.22,5.28)
for(let i=0;i<14;i++)b(oak,-1.78,.21+.166*i,-1.04,3.43,.136,.085)
for(let i=0;i<3;i++)barrel(-3.04+.78*i,.04,.45)
coil(-3.5,1.79,2.58,.37,[.65,.139,42])
// Main vertical board tower and two courses of sash windows
let cx=2.12,w=1.53,zf=2.64,zb=-2.66,H=9.13
// Tower berth. Keep the well open on the west side of the tower.
const floor=6.52
for(let i=0;i<16;i++){
 let short=i<7;b(oak,.68+i*.191,floor-.074,short?1.99:0,.189,.148,short?1.28:5.28)
}
for(let i=0;i<17;i++){
 let z=-2.49+(i+.5)*3.84/17,y=2.84+(i+1)*3.68/17
 b(oak,1.25,y-.047,z,1.26,.094,.246);b(oak,1.25,y-.147,z+.088,1.25,.16,.05)
 for(let d of [-1,1])if(i%4===0)b(oak,1.25+d*.606,y+.36,z,.068,.93,.068)
}
for(let x of [.644,1.856]){
 for(let y of [4.51,5.61])turn(x,y,-.57,0,()=>b(oak,0,0,0,.081,.093,5.31),-.764)
 for(let i=0;i<5;i++)b(oak,x,6.97,-2.44+i*.91,.07,.97,.07)
 b(oak,x,7.43,-.62,.09,.09,3.78)
}
b(oak,1.25,6.43,1.41,1.36,.16,.17);b(oak,1.25,6.42,-2.54,1.34,.21,.16)
b(oak,1.25,7.43,-2.44,1.25,.09,.09)
// Narrow bunk with folded blanket, pillow and sea chest
b(oak,3.126,6.74,-1.45,.78,.43,2.04);b([.66,.043,83],3.126,7,-1.45,.76,.16,2.01)
b(trim,3.13,7.125,-2.13,.61,.135,.39);b([.32,.045,222],3.12,7.112,-.99,.79,.122,1.09)
for(let z of [-1.38,-1.32])b(trim,3.12,7.177,z,.77,.012,.024)
b(oak,3.19,6.77,2.02,.63,.49,.96);b(tar,3.19,7.045,2.02,.66,.082,.99)
for(let z of [1.72,2.32])b(iron,3.19,6.816,z,.674,.56,.056)
turn(3.44,8.02,.04,-P/2,()=>coil(0,0,0,.282,tar))
for(let z of [-2.48,0,2.48]){b(oak,cx,9.08,z,3.02,.16,.145);for(let d of [-1,1])beam(-d*.937,cx+d*.73,10.09,z,2.56,.127,.137)}
tube(iron,cx,8.72,0,.017,.38);tube(iron,cx,8.62,0,.214,.12,.33);tube([.96,.087,82],cx,8.5,0,.082,.14)

loft(oak,[ring(cx,H,0,w,2.63),ring(cx,H+2.09,0,.005,2.63)])
for(let side of [-1,1]){
 turn(cx+side*.803,H+1.03,0,0,()=>{b(slate,0,0,0,2.84,.135,5.86);for(let z of [-2.91,2.91])b(trim,0,-.055,z,2.82,.17,.066)},0,-side*.937)
 b(tar,cx+side*1.59,H-.045,0,.105,.17,5.79)
}
b(iron,cx,H+2.19,0,.17,.12,5.86)
function sash(x,y,open){
 b(tar,x,y,.061,.994,1.81,.096);b(glass,x,y+.365,.126,.85,.78,.033);b(open?[.116,.01,229]:[.273,.025,210],x,y-.407,.125,.85,.75,.036)
 for(let s of [-1,1]){b(trim,x+.453*s,y,.139,.068,1.79,.105);b(trim,x,y+.841*s,.153,1.014,.089,.15);b(trim,x+s*.142,y+.378,.156,.023,.733,.023)}
 b(trim,x,y+.38,.151,.86,.026,.024);b(iron,x,y-.022,.162,.873,.072,.065);b(oak,x,y-.9,.176,1.05,.075,.237)
}
for(let j=0;j<4;j++)turn(cx,0,0,j*P/2,()=>{
 let front=j%2===0,L=front?3.06:5.28,n=front?16:28
 g.translate(0,0,front?2.64:1.53)
 if(j===1||j===0)for(let i=0;i<n;i++){let x=L*((i+.5)/n-.5),h=3.82,z=.028+.009*Math.sin(i*37)
 if(j===1)continue;let cut=0;b(oak,x,2.81+(h+cut)/2,z,L/n+.001,h-cut,.09)}
 let edge=-L/2
 for(let x of [...(front?[0]:[-1.32,1.22]),L/2+.44]){
 let end=x-.44;b(oak,(end+edge)/2,7.82,0,end-edge,2.65,.14);edge=x+.44
 if(x>L/2)break
 b(oak,x,6.85,0,.88,.71,.14);b(oak,x,9.005,0,.88,.277,.14)
 for(let d of [-1,1]){b(trim,x+d*.46,8.04,0,.068,1.8,.218);b(trim,x,8.04+d*.84,0,1.02,.095,.236);b(trim,x+d*.146,8.44,0,.025,.79,.05)}
 b(iron,x,8.04,0,.9,.067,.118);b(trim,x,8.44,0,.88,.026,.059);b(oak,x,7.125,0,1.08,.084,.32)
 }
})
// stovepipe and offset elbow
tube(iron,3.99,6.46,-2.31,.077,3.98);tube(iron,3.99,10.41,-2.31,.109,.073);b(iron,3.81,6.46,-2.31,.45,.155,.155)
for(let h of [6.7,8.83])b(iron,3.83,h,-2.31,.39,.043,.049)
// low shingle loft and clerestory
b(oak,-2.53,4.93,.36,2.28,4.23,.14);b(oak,-.39,6.16,.36,2.11,1.75,.14)
b(oak,.62,4.78,1.53,.15,3.92,2.36)
for(let x of [-1.42,.51])b(oak,x,4.08,.48,.14,2.5,.18)
b(oak,-.45,5.32,.48,2.1,.14,.18)
workshop(g,b,tube,turn,loft,coil)
turn(-1.61,7.09,-1.19,0,()=>b(slate,0,0,0,4.57,.147,3.42),.044)
for(let i=0;i<4;i++){let x=-3.078+i*1.014;b(glass,x,6.52,.416,.99,.5,.066);for(let j=-1;j<=1;j++)b(iron,x+j*.245,6.52,.466,.019,.52,.024);b(iron,x,6.52,.471,1,.021,.026);b(trim,x-.49,6.52,.47,.056,.606,.076)}
for(let y of [6.22,6.82])b(trim,-1.55,y,.478,4.19,.084,.103)
// open screened porch
turn(-1.62,5.99,1.6,0,()=>b(slate,0,0,0,4.53,.14,2.88),.205)
b(oak,-1.61,5.695,2.89,4.41,.155,.144)
for(let x of [-3.63,-2.56,-1.56,-1.01,.5])b(oak,x,4.26,2.6,.115,2.98,.136)
for(let y of [2.97,3.76,5.41])b(tar,y<5?-2.32:-1.56,y,2.64,y<5?2.64:4.26,.117,.125)
for(let i=0;i<15;i++)b(oak,-3.54+i*.173,3.354,2.587,.167,.711,.061)
tube(trim,-1.5,5.16,1.88,.083,.147,.67);tube(iron,-1.5,5.31,1.88,.017,.65)
sashPorch();function sashPorch(){turn(-2.5,4.32,.429,0,()=>sash(0,0,false))}
// stair up behind tower, supported handrail
g.save();g.translate(0,0,2.65)
turn(1.66,1.335,1.85,0,()=>b(oak,0,0,0,4.64,.086,1.15),0,-.663)
for(let i=0;i<14;i++){let x=3.302-i*.256,y=.056+i*.2;b(oak,x,y,1.85,.279,.08,1.19);if(i>0&&i%4===0)b(oak,x,y+.45,1.269,.071,.97,.072)}
// shift flight out from behind cladding onto pier side
for(let z of [1.31,2.37])beam(-.663,1.625,1.23,z,4.43,.177,.108)
beam(-.663,1.625,2.45,1.29,4.45,.086,.082)
g.restore()
b(oak,-.44,2.723,3.8,1.22,.16,2.54)

for(let x of [-1.07,.217])b(oak,x,3.31,5.02,.089,1.132,.095)
b(oak,-.44,3.855,5.02,1.38,.084,.091)
beam(-.663,1.24,2.75,5.02,3.45,.086,.082)
for(let i=4;i<14;i+=4)b(oak,3.302-i*.256,.59+i*.2,5.02,.071,.97,.072)
// old iron hooks on facade and aerial with slack leads
for(let y of [3.19,3.87]){beam(.41,3.38,y,2.75,.36,.069,.1);beam(-.63,3.15,y,2.75,.26,.067,.094)}
for(let j of [0,1]){let x=3.8+j*.67;b(trim,x,5.12,1.13,.038,.038,1.81);wire(3.64,4.63,1.17,x,5.12,1.13,.02)}
for(let i=0;i<10;i++){let u=i/10,v=(i+1)/10;wire(3.81+u*.67,5.12-2.83*u*(1-u),1.35,3.81+v*.67,5.12-2.83*v*(1-v),1.35,.016)}
}
function workshop(g,b,tube,turn,loft,coil){
 const oak='dockWood',P=Math.PI,iron=[.25,.015,221],cream=[.78,.039,80],brass=[.66,.103,73],red=[.44,.142,32],rope=[.55,.06,71],ink=[.18,.015,52],sin=Math.sin,cos=Math.cos
 // tide side expansion, continuous planked floor over the piles
 b(oak,0,2.69,-4.9,7.36,.28,4.62)
 for(let d of [-1,1])for(let z of [-3,-5,-7]){tube(oak,d*3.5,-4,z,.19,6.63);tube(iron,d*3.5,2.22,z,.201,.12)}
 for(let i=0;i<29;i++)b(oak,-3.53+i*.252,2.825,-3.36,.249,.026,7.42)
 b('roofSlate',0,6.91,-4.98,7.85,.21,4.88)
 for(let i=0;i<7;i++){let z=.01-i*1.13;if(i<3){b(oak,-1.55,6.22,z,4.18,.24,.17);b(oak,2.77,6.22,z,1.73,.24,.17)}else b(oak,0,6.55,z,7.29,.24,.17);for(let d of [-1,1]){b(oak,d*3.46,5.96,z,.15,1.31,.16);turn(d*3.08,6.14,z,0,()=>b(oak,0,0,0,1.27,.12,.14),0,d*.72)}}
 b(oak,0,4.86,-7.12,7.39,4.1,.16)
 for(let i=0;i<18;i++)b(oak,0,2.94+i*.219,-7,7.23,.212,.095)
 // long walls with real gaps, deep sills and sash bars
 function wall(length,holes){let last=-length/2
 for(let [x,w] of [...holes,[length/2,0]]){let a=x-w/2;if(a>last)b(oak,(a+last)/2,4.84,0,a-last,4.04,.16);last=x+w/2;if(!w)continue
 b(oak,x,3.28,0,w,.92,.16);b(oak,x,6.19,0,w,1.34,.16)
 for(let d of [-1,1]){b(oak,x+d*(w/2+.03),4.87,.09,.15,4.1,.19);b(iron,x+d*(w/2-.034),4.63,0,.062,1.85,.14)}
 b(oak,x,3.75,.084,w+.38,.107,.394);b(iron,x,5.49,0,w,.08,.12)
 for(let i=1;i<4;i++)b(iron,x+w*(i/4-.5),4.64,0,.032,1.78,.052)
 if(w<2){b(iron,x,4.55,0,w,.054,.091);b(cream,x,5.31,.13,w,.47,.026);turn(x,5.07,.14,0,()=>tube(rope,0,-w/2,0,.032,w),0,P/2)}
 }}
 turn(3.62,0,-2.23,-P/2,()=>wall(9.82,[[-.96,3.28],[2.82,1.27]]))
 turn(-3.62,0,-3.36,P/2,()=>wall(7.48,[[-1.56,1.24],[.91,1.28]]))
 // jaw arch. varying bone cross section, branching hinges, individually swept triangular teeth
 function jaws(x,y,z,scale){turn(x,y,z,0,()=>{g.scale(scale,scale,scale)
 const at=a=>[.958*cos(a)*(1-.122*sin(a)),.947*sin(a)+.036*cos(4*a),.081*cos(2*a)]
 for(let side of [-1,1]){let rows=[];for(let i=0;i<=84;i++){let a=side*P*i/84,[x,y,z]=at(a),width=.088+.038*cos(a*2)+.013*sin(13*a)+.02*(side===1?1:0)
 rows.push(Array.from({length:18},(_,j)=>{let u=j*P/9,r=width*cos(u);return [x+r*cos(a),y+r*sin(a),z+sin(u)*.091]}))}
 loft(side===1?[.726,.068,74]:[.653,.064,65],rows)
 for(let i=0;i<15;i++){
 let a=side*P*(i+.5)/15,[x,y,z]=at(a),len=.17+.099*Math.abs(sin(a))+.029*cos(i*28),w=.082+.017*sin(i*17)
 loft([.873+.045*cos(i*37),.047,84],[0,.27,.77,1].map(t=>Array.from({length:12},(_,j)=>{let u=j*P/6,l=w*(1-t**1.43)*cos(u)+.046*t*t*cos(a),r=.039+len*t;return [x-r*cos(a)-l*sin(a),y-r*sin(a)+l*cos(a),z+.033+.05*sin(u)*(1-t)-.074*t*t]})))
 }}
 for(let d of [-1,1]){turn(d*1.02,-.19,.064,0,()=>b(rope,0,0,0,.186,.53,.15),0,-d*.38);tube(rope,d*.64,.683,0,.008,2.11)}
 })}
 turn(3.17,4.59,-3.19,-P/2,()=>jaws(0,0,0,1))
 for(let i=0;i<5;i++)jaws(-2.77+1.33*i,5.37+.27*cos(i*17),-6.71,.45+.126*sin(i*8))
 // workbench, chart drawers and tools
 for(let x of [-2.81,2.8])for(let z of [-6.81,-6.19])b(oak,x,3.32,z,.123,.98,.129)
 b(oak,0,3.81,-6.49,6.19,.14,.97);b(oak,-1.88,3.3,-6.53,1.68,.93,.81)
 for(let j=0;j<3;j++){b(oak,-1.88,2.99+j*.278,-6.08,1.62,.249,.083);b(brass,-1.88,3+j*.278,-6,.28,.035,.083)}
 b(cream,-.35,3.892,-6.38,.844,.02,.42)
 for(let i=0;i<9;i++)b(i%3?iron:red,1.38+i*.091,4.101,-6.6,.084,.46+.094*sin(i*7),.34)
 // provision shelves, tins and oil bottles
 for(let j=0;j<4;j++){let y=3.67+j*.375;b(oak,-3.29,y,-2.95,.46,.061,1.02)
 for(let i=0;i<4;i++){let z=-3.3+i*.217,r=.068+.017*cos(i+j),h=.145+.058*sin(j*12+i*4);tube(iron,-3.24,y+.03,z,r,h);tube([cream,red,brass,[.42,.067,217]][(i+j)%4],-3.24,y+.055,z,r+.002,h*.72);if(i===1)tube(iron,-3.24,y+h,z,.029,.107)}}
 // iron stove, flue, stacked logs
 tube(iron,-2.94,3,-5.94,.43,.81);tube(ink,-2.94,3.79,-5.94,.46,.075);tube(iron,-3.12,3.83,-6.07,.125,3.01);b(ink,-2.94,3.4,-5.51,.5,.42,.091);b(brass,-2.76,3.43,-5.44,.148,.036,.074)
 for(let i=0;i<12;i++)turn(-3.47,2.94+.184*Math.floor(i/4),-5.12+.186*(i%4),0,()=>tube(oak,0,0,0,.094,.65),0,-P/2)
 // captain's chair and galley table
 turn(-1.51,2.84,-3.65,-1.06,()=>{for(let d of [-1,1]){for(let z of [-.25,.25])b(oak,d*.292,.337,z,.048,.68,.05);b(oak,d*.3,.702,0,.077,.06,.762)}b([.417,.075,49],0,.422,0,.64,.115,.62);b(oak,0,.828,-.283,.65,.55,.069)})
 tube(iron,-2.55,2.84,-2.8,.078,.81);tube(oak,-2.55,3.6,-2.8,.614,.083);tube(cream,-2.33,3.684,-2.92,.063,.139);tube(ink,-2.33,3.818,-2.92,.052,.007)
 // net hung down the wall beside the doorway
 for(let i=0;i<18;i++)for(let k=0;k<19;k++)for(let d of [-1,1]){let a=-.7+i*.106+(k%2)*.053,h=5.91-k*.135-.27*cos(i*.31);turn(3.38-.13*sin(k*.167),h,a,0,()=>tube(rope,0,0,0,.006,.163),d*.48)}
 for(let i=0;i<3;i++)turn(3.24,4.66,.23,-P/2,()=>coil(0,0,i*.04,.36+i*.04,rope))
 for(let i=0;i<3;i++){let x=-2.4+i*2.34;tube(ink,x,5.92,-4.67,.016,.67);tube(cream,x,5.78,-4.67,.091,.147);tube(iron,x,5.858,-4.67,.254,.178,.2)}
}
