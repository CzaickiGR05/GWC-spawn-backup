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
b(oak,cx,5.98,0,3.04,6.32,5.23)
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
 for(let i=0;i<n;i++){let x=L*((i+.5)/n-.5),h=6.27+(front?2.08*(1-Math.abs(x)/w):0),z=.028+.009*Math.sin(i*37)
 b(oak,x,2.81+h/2,z,L/n-.01,h,.056);b([.33+.083*Math.sin(i*7),.019,71],x-L/n*.49,2.81+h/2,z+.027,.022,h,.038)}
 for(let y of [5,8.04])for(let x of front?[0]:[-1.32,1.22])sash(x,y,j===1)
})
// stovepipe and offset elbow
tube(iron,3.99,6.46,-2.31,.077,3.98);tube(iron,3.99,10.41,-2.31,.109,.073);b(iron,3.81,6.46,-2.31,.45,.155,.155)
for(let h of [6.7,8.83])b(iron,3.83,h,-2.31,.39,.043,.049)
// low shingle loft and clerestory
b(oak,-1.54,4.92,-1.14,4.24,4.23,2.97)
for(let i=0;i<23;i++)b(oak,-1.548,2.98+i*.168,.36,4.26,.174,.044)
turn(-1.61,7.09,-1.19,0,()=>b(slate,0,0,0,4.57,.147,3.42),.044)
for(let i=0;i<4;i++){let x=-3.078+i*1.014;b(glass,x,6.52,.416,.99,.5,.066);for(let j=-1;j<=1;j++)b(iron,x+j*.245,6.52,.466,.019,.52,.024);b(iron,x,6.52,.471,1,.021,.026);b(trim,x-.49,6.52,.47,.056,.606,.076)}
for(let y of [6.22,6.82])b(trim,-1.55,y,.478,4.19,.084,.103)
// open screened porch
turn(-1.62,5.99,1.6,0,()=>b(slate,0,0,0,4.53,.14,2.88),.205)
b(oak,-1.61,5.695,2.89,4.41,.155,.144)
for(let x of [-3.63,-2.56,-1.56,-1.01,.5])b(oak,x,4.26,2.6,.115,2.98,.136)
for(let y of [2.97,3.76,5.41])b(tar,y<5?-2.32:-1.56,y,2.64,y<5?2.64:4.26,.117,.125)
for(let i=0;i<15;i++)b(oak,-3.54+i*.173,3.354,2.587,.167,.711,.061)
b(iron,-.5,3.94,.504,1.04,2.18,.12);b(oak,-.5,3.91,.58,.914,2.12,.085);b(glass,-.5,4.32,.635,.676,.75,.04);tube(trim,-1.5,5.16,1.88,.083,.147,.67);tube(iron,-1.5,5.31,1.88,.017,.65)
sashPorch();function sashPorch(){turn(-2.5,4.32,.429,0,()=>sash(0,0,false))}
// stair up behind tower, supported handrail
g.save();g.translate(0,0,1.47)
for(let i=0;i<14;i++){let x=3.302-i*.256,y=.14+i*.2;b(oak,x,y,1.85,.279,.08,1.19);if(i%4===0)b(oak,x,y+.45,1.269,.071,.97,.072)}
// shift flight out from behind cladding onto pier side
for(let z of [1.31,2.37])beam(-.663,1.625,1.347,z,4.43,.177,.108)
beam(-.663,1.625,2.45,1.29,4.45,.086,.082)
g.restore()
b(oak,-.44,2.723,3.21,1.14,.16,1.41)

for(let x of [-1.07,.217])b(oak,x,3.31,3.79,.089,1.132,.095)
b(oak,-.44,3.855,3.79,1.38,.084,.091)
beam(-.663,1.625,2.45,3.84,4.45,.086,.082)
for(let i=0;i<14;i+=4)b(oak,3.302-i*.256,.59+i*.2,3.84,.071,.97,.072)
// old iron hooks on facade and aerial with slack leads
for(let y of [3.19,3.87]){beam(.41,3.38,y,2.75,.36,.069,.1);beam(-.63,3.15,y,2.75,.26,.067,.094)}
for(let j of [0,1]){let x=3.8+j*.67;b(trim,x,5.12,1.13,.038,.038,1.81);wire(3.64,4.63,1.17,x,5.12,1.13,.02)}
for(let i=0;i<10;i++){let u=i/10,v=(i+1)/10;wire(3.81+u*.67,5.12-2.83*u*(1-u),1.35,3.81+v*.67,5.12-2.83*v*(1-v),1.35,.016)}
}
