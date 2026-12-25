const seal=new OffscreenCanvas(512,512),g=seal.getContext('2d');g.translate(256,256);g.strokeStyle=g.fillStyle='white';g.lineWidth=6
for(let r of [246,234,162,154]){g.beginPath();g.arc(0,0,r,0,Math.PI*2);g.stroke()}
g.textAlign='center';g.font='bold 40px serif';for(let [str,s] of [['EMPIRE STATE UNIVERSITY',1],['• NEW YORK • 1865 •',-1]])for(let i=0;i<str.length;i++){g.save();g.rotate((i-(str.length-1)/2)*.15*s);g.fillText(str[i],0,14-195*s);g.restore()}
for(let i=-2;i<=2;i++)g.fillRect(i*39,-29,18,89);for(let y of [-49,63,86])g.fillRect(-109,y,218,13);g.beginPath();g.moveTo(-112,-56);g.lineTo(0,-116);g.lineTo(112,-56);g.fill()
const elastic=new OffscreenCanvas(512,64),w=elastic.getContext('2d');w.fillStyle='white';w.font='bold 54px sans-serif';w.textAlign='center';w.fillText('SPIDER-MAN',256,54)
export const textures={waistPrint:{source:elastic},collegeSeal:{source:seal}}
