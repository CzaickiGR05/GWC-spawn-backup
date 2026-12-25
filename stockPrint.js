import {printSurface,fitPrint} from './printBudget'
function willowInk(){
// Two-colour novelty packaging, one plate for the whole case
const sheet=printSurface(2048,1536),c=sheet.getContext('2d');fitPrint(c)
const textures={willowPress:{source:sheet}},plates=[]
const ivory='#ffe9bc',ink='#291920',red='#be2922',gold='#efbf72',green='#145452',blue='#132f39'
let seed=543
const rand=()=> (seed=seed*16807%2147483647)/2147483647
function rect(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function plate(x,y,w,h,f){plates.push([x,y,w,h]);c.restore();c.save();c.translate(x,y);c.beginPath();c.rect(0,0,w,h);c.clip();rect(0,0,w,h,f)}
function oval(x,y,r,b,f){c.fillStyle=f;c.beginPath();c.ellipse(x,y,r,b,0,0,6.284);c.fill()}
function draw(x,y,a,fn){c.save();c.translate(x,y);c.rotate(a);fn();c.restore()}
function text(s,x,y,w,h,f,type='1000 100px Arial',edge=0){c.save();c.font=type;c.textAlign='center';c.translate(x,y);let m=c.measureText(s);c.scale(w/m.width,h/(m.actualBoundingBoxAscent||72));c.fillStyle=f;if(edge){c.lineJoin='round';c.lineWidth=edge;c.strokeStyle=ink;c.strokeText(s,0,0)}c.fillText(s,0,0);c.restore()}
function bow(s,x,y,w,h,b,f){let d=w/s.length;for(let i=0;i<s.length;i++){let t=(i+.5)*2/s.length-1;if(s[i]!==' ')draw(x+t*w/2,y+b*t*t,Math.atan(4*b*t/w),()=>text(s[i],0,0,d*.96,h,f))}}
function path(s,f){c.fillStyle=f;c.fill(new Path2D(s))}
function burst(x,y,r,b,n,f){c.beginPath();for(let i=0;i<2*n;i++){let a=i*Math.PI/n,t=i%2?.68:1;c.lineTo(x+r*t*Math.cos(a),y+b*t*Math.sin(a))}c.closePath();c.fillStyle=f;c.fill()}
function shine(x,y,r,f){burst(x,y,r*.7,r,4,f)}
function brand(x,y){rect(x-37,y-36,74,72,ivory);text('W',x,y+6,50,31,ink,'900 100px Georgia');text('WONDER',x,y+27,67,14,ink)}
function ribbon(s,x,y,k){path(s,ivory);c.save();c.clip(new Path2D(s));for(let i=0;i<750;i++){let a=rand()*1080,b=rand()*700;shine(a,b,2+rand()*6,'#cd604375')}c.restore();draw(x,y,.29,()=>{c.scale(k,k);path('M0 40 L16 40 12 81 1 151 -12 154 -3 79 Z M0 30 Q60 -5 129 -22 L138 -5 Q72 1 0 30',red);for(let i=0;i<7;i++)oval(14+i*13,15-i*4,4,5,ivory);oval(293,16,52,62,red);oval(290,20,48,55,ivory);path('M259 -12 Q297 -50 334 10 L323 23 309 0 291 4 284 -20 Z',red);text('?',402,75,133,115,red);for(let i=0;i<55;i++)shine(346+rand()*117,-45+rand()*118,rand()*5,ivory)})}
function wear(w,h){for(let i=0;i<w*h/280;i++){let x=rand()*w,y=rand()*h;rect(x,y,1+rand()*4,rand()*3,rand()<.5?'#40150d26':'#ffe2ae3d')}for(let i=0;i<4;i++){for(let j=0;j<90;j++)rect(rand()*w,0,rand()*21,rand()*5,'#fff6cb88');c.translate(w,0);c.rotate(Math.PI/2);let a=w;w=h;h=a}}
plate(0,0,1080,700,'#d82d22')
ribbon('M-2 463 Q237 166 565 333 C743 417 874 519 926 385 Q944 347 895 301 C860 245 941 234 983 311 C1080 489 929 678 723 633 C451 610 406 374 230 700 H-2Z',223,319,1)
bow('ONE WISH',306,133,442,65,42,ivory);bow('WILLOW',309,216,338,61,25,ivory)
for(let i=0;i<18;i++){let a=i/17;draw(345+a*545,491+95*Math.sin(a*4.2-1.26)*a, .5*Math.cos(4.2*a-1.3),()=>text('AMAZE YOUR FRIENDS'[i],0,0,23,30,red,'bold 100px Georgia'))}wear(1080,700)
plate(0,710,1080,320,'#a71f1a');brand(105,179);text('Make your dreams come true',327,79,534,43,ivory,'italic bold 100px Georgia');text('ONLY $6.99',411,223,409,66,ivory,'italic 1000 100px Arial');draw(862,177,.31,()=>{burst(0,0,217,151,10,ivory);text('GET YOURS',0,-2,270,47,red,'italic 1000 100px Arial');text('TODAY!',0,55,185,47,red,'italic 1000 100px Arial')});for(let i=0;i<20;i++)shine(rand()*1070,rand()*305,rand()*12,ivory);wear(1080,320)
plate(0,1040,1080,266,red);ribbon('M0 229 C230 -195 791 257 1080 134 V266 H0Z',235,169,.63);bow('ONE WISH WILLOW',421,72,574,45,85,red);text('AMAZE YOUR',951,76,195,24,ivory);text('FRIENDS!',951,106,142,25,ivory);text('You only get',940,206,191,25,red);text('ONE WISH',940,240,165,28,red);wear(1080,266)
plate(1100,0,450,445,green);text('MAGIC EYE',229,97,376,76,ivory,'bold 100px Georgia',4);oval(228,263,133,133,gold);oval(228,263,127,127,ivory);draw(226,262,0,()=>{path('M-82 -25 Q-44 -81 79 -31 Q-40 -58 -82 -25 M-72 -3 Q-4 -59 57 -4 L94 1 57 3 Q25 11 -16 66 L-25 57 3 22 -31 11 -44 18 -34 4 Z',ink);oval(-5,-3,40,16,ivory);oval(-4,-5,18,18,ink);oval(1,-11,4,4,ivory)});for(let [x,y] of [[85,368],[365,158]])draw(x,y,-.4,()=>{burst(0,0,84,56,10,ivory);text(x===85?'TRY ME!':'SEE ALL',0,8,95,24,green)});wear(450,445)
plate(1560,0,468,556,blue);brand(59,54);draw(222,148,-.21,()=>{rect(-206,-54,426,103,'#ae5040');text('VOODOO',0,19,387,70,ivory,undefined,11)});text('DOLL',301,227,215,55,ivory,undefined,10);oval(250,336,75,77,ivory);oval(250,474,83,113,ivory);for(let i of [-1,1]){oval(250+i*31,326,17,19,ink);oval(250+i*102,447,57,28,ivory)}text('♥',249,478,62,61,red);rect(0,502,468,54,ivory);text('PINS INCLUDED',235,541,259,25,ink);wear(468,556)
for(let i=0;i<6;i++){plate(1100+310*(i%3),568+465*Math.floor(i/3),300,454,[ink,red,'#664055',green,'#994927','#273047'][i]);for(let a of [9,16]){c.strokeStyle=gold;c.lineWidth=2;c.strokeRect(a,a,300-a*2,454-a*2)}text(['STICK','WANDS','TAROT','SPIRIT','LUCK','ORACLE'][i],150,91,232,51,ivory,'bold 100px Georgia');burst(150,230,110,112,19,gold);oval(150,230,69,69,ink);text(['✧','?','☾','W','♥','✦'][i],150,262,77,70,ivory);text('FORTUNE',150,410,187,31,gold,'bold 100px Georgia');wear(300,454)}

return {textures,plates}
}
export const {textures,plates}=willowInk()
