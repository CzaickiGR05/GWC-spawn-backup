// Encaustic quatrefoil, Calacatta and letterpress cards
const tile=new OffscreenCanvas(256,256),slab=new OffscreenCanvas(1024,256),paper=new OffscreenCanvas(512,512),tau=Math.PI*2
export const textures={toniHavana:{source:tile,bumpScale:.0006},toniCarrara:{source:slab,bumpScale:.0004},toniLetter:{source:paper,cell:[256,256]}}
let seed=417
const rnd=()=> (seed=seed*16807%2147483647)/2147483647
let c=tile.getContext('2d')
const bone='#f1dfbc',soot='#302b2a'
function fill(x,y,w,h,k){c.fillStyle=k;c.fillRect(x,y,w,h)}
function circle(x,y,r,k){c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=k;c.fill()}
fill(0,0,256,256,bone)
c.translate(128,128)
for(let [r,k] of [[126,soot],[120,bone],[111,soot],[99,bone],[26,soot],[17,bone],[9,soot]])circle(0,0,r,k)
c.fillStyle=soot;c.strokeStyle=soot;c.lineWidth=6
for(let i=0;i<4;i++){
 c.rotate(Math.PI/2)
 c.beginPath();c.moveTo(111,111);c.lineTo(66,116);c.quadraticCurveTo(98,98,116,66);c.fill()
 circle(124,124,11,soot)
 c.beginPath();c.moveTo(0,23);c.lineTo(0,94);c.stroke();circle(0,73,12,soot);circle(0,85,8,soot)
 for(let s of [-1,1]){c.save();c.scale(s,1);c.beginPath();c.arc(0,0,50,0,Math.PI/2);c.stroke();c.beginPath();c.moveTo(34,35);c.quadraticCurveTo(12,49,13,69);c.quadraticCurveTo(31,70,36,52);c.quadraticCurveTo(28,68,45,75);c.quadraticCurveTo(64,62,40,32);c.fill();circle(30,30,12,soot);c.restore()}
}
fill(-128,-128,256,3,'#867260');fill(-128,-128,3,256,'#867260')
c=slab.getContext('2d');fill(0,0,1024,256,'#f6efdd');c.lineJoin='round'
for(let i=0;i<75;i++){
 let x=rnd()*1480-460,y=-5,v=1.7*rnd(),f=0;c.beginPath();c.moveTo(x,y)
 while(y<264){y+=3;f=.74*f+4*rnd()-2;x+=v*3+f*2;c.lineTo(x,y)}
 for(let w of [30,10,3,.9]){c.lineWidth=w;c.strokeStyle=i%5?'#79554408':'#55443416';c.stroke()}
}
for(let i=0;i<9000;i++)fill(rnd()*1024,rnd()*256,rnd()*3,rnd()*2,'#64443516')
c=paper.getContext('2d')
for(let i=0;i<4;i++){
 c.save();c.translate(i%2*256,Math.floor(i/2)*256);let k=i===3?'#f6d58f':'#872c21';fill(0,0,256,256,i===3?'#59221c':bone);c.strokeStyle=k;c.lineWidth=3;c.strokeRect(9,9,238,238);c.strokeRect(15,15,226,226);c.fillStyle=k;c.textAlign='center';c.font='bold italic 39px Georgia';c.fillText("Little Toni’s",128,64,210);c.font='bold 14px Georgia';c.fillText('N O R T H   H O L L Y W O O D',128,89,190);fill(65,105,126,2,k);c.font='bold 29px Georgia';c.fillText(['TIRAMISÙ','CHEESECAKE','CANNOLI','CHIANTI'][i],128,152,205);c.font='italic 22px Georgia';c.fillText(['Espresso & cocoa','Fresh berries','Sweet ricotta','Riserva'][i],128,185,185);c.fillText('—  ✦  —',128,222);c.restore()
}
