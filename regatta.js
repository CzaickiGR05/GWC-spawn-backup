export const regatta=new OffscreenCanvas(2048,1024)
const c=regatta.getContext('2d'),ink='#142d58',cream='#fff4d6',gold='#ffca43',red='#bb3022'
c.scale(4,3.2)
function rect(col,x,y,w,h){c.fillStyle=col;c.fillRect(x,y,w,h)}
function poly(col,...a){c.fillStyle=col;c.beginPath();for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);c.closePath();c.fill()}
function disc(col,x,y,r){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function type(t,x,y,size,col,width){c.fillStyle=col;c.textAlign='center';c.font='1000 '+size+'px Arial';c.fillText(t,x,y,width)}
rect('#9ed5ed',0,0,512,320);rect('#137ba3',0,159,512,150)
for(let i=0;i<20;i++){let a=i*.31416;poly(gold,66+56*Math.cos(a),82+56*Math.sin(a),66+29*Math.cos(a-.1),82+29*Math.sin(a-.1),66+29*Math.cos(a+.1),82+29*Math.sin(a+.1))}
disc(gold,66,82,32);disc('#e77029',66,82,21)
for(let i of [-1,1])disc(ink,66+i*9,79,6);rect(ink,50,76,32,2)
type('AMITY ISLAND',300,96,62,cream,364);type('AMITY ISLAND',298,93,62,ink,364);type('W E L C O M E S   Y O U',316,132,22,ink,334)
for(let j=0;j<5;j++)for(let i=0;i<13;i++){let x=i*43-j%2*22,y=164+j*22;poly(j%2?'#195981':'#68c9d6',x,y+5,x+25,y-4,x+47,y+6,x+22,y+3)}
poly('#0c1627',38,231,66,207,92,172,99,186,105,231);poly(cream,28,229,67,227,78,231,116,228,104,234,47,235)
for(let [x,y,s] of [[181,200,.62],[436,215,.86],[285,238,1]]){c.save();c.translate(x,y);c.scale(s,s);poly(cream,-42,-5,0,-92,0,-10);poly(gold,5,-75,38,-9,5,-9);poly(red,-51,-4,52,-4,37,9,-35,9);rect(cream,-60,9,124,2);c.restore()}
rect(cream,0,256,512,60);rect(red,0,259,512,38);type('50TH ANNUAL REGATTA    JULY 4TH – 10TH',256,286,22,cream,466)
let seed=153;function r(){seed=seed*16807%2147483647;return seed/2147483647}for(let i=0;i<13300;i++)rect(i%2?'#fff8be42':'#62381029',r()*512,r()*320,r()*.83,r()*.57)
