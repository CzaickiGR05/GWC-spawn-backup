import {printSurface,fitPrint} from './printBudget'
// The print shop: hand-lettered vinyl, window posters, cardboard stamps and amp weave.
const sheet=printSurface(2048,2048),c=sheet.getContext('2d');fitPrint(c)
export const textures={cassInk:{source:sheet}}
export const paper=[]
const cream='#fff6d6',red='#b4171b',amber='#ffdc35',black='#181918',blue='#074e5f'
function tile(x,y,w,h,bg){c.restore();c.save();c.translate(x,y);c.beginPath();c.rect(0,0,w,h);c.clip();c.fillStyle=bg;c.fillRect(0,0,w,h);paper.push([x,y,w,h])}
function band(x,y,w,h,bg){c.fillStyle=bg;c.fillRect(x,y,w,h)}
function letters(t,x,y,w,h,col,style='900',font='Arial'){c.save();c.font=style+' 140px '+font;c.textAlign='center';c.textBaseline='alphabetic';let a=c.measureText(t);c.translate(x+w*.5,y+h);c.scale(w/Math.max(a.width,1),h/(a.actualBoundingBoxAscent||102));c.fillStyle=col;c.fillText(t,0,0);c.restore()}
function border(x,y,w,h,col,r){c.strokeStyle=col;c.lineWidth=r;c.strokeRect(x,y,w,h)}
c.save();tile(0,0,2048,256,'transparent');letters("CASSELL’S MUSIC",7,22,2039,226,'#633422');letters("CASSELL’S MUSIC",0,8,2032,225,'#d96425')
tile(0,256,1024,384,red);band(9,244,1006,131,amber);letters('STORE CLOSING',21,19,982,206,cream);letters('EVERYTHING MUST GO!',22,259,979,99,black);border(4,4,1016,376,'#81171b',6)
tile(1024,256,256,384,amber);letters('STORE CLOSING',9,10,238,43,red);letters('EVERYTHING',10,63,236,56,black);letters('MUST',11,127,234,79,red,'italic 900');letters('GO',9,219,235,149,red,'italic 900');border(4,4,248,376,'#ac2816',6)
tile(1280,256,256,384,red);for(let [j,t] of ['Going Out','Of','Business','SALE!'].entries())letters(t,j===1?71:10,12+j*89,j===1?110:236,71,j===3?amber:cream)
tile(1536,256,512,240,'transparent');letters('901',22,14,462,214,'#751417')
tile(0,640,1536,130,'transparent');for(let [j,t] of ['BUY','SELL','TRADE','REPAIR'].entries())letters(t,44+j*384,8,300,109,cream)
tile(1536,512,512,254,'#110f19');border(12,11,488,232,'#537af5',6);c.shadowBlur=13;c.shadowColor='#ef233b';letters('OPEN',51,48,410,156,'#ff314b','400')
tile(0,780,512,512,'#10121c');c.shadowColor='#ff2e6e';c.shadowBlur=12;letters('USED',54,28,404,95,'#fc4074','400');c.save();c.translate(230,348);c.rotate(.51);c.lineWidth=7;c.strokeStyle='#56cfff';c.shadowColor='#23aeff';c.beginPath();c.moveTo(17,-85);c.bezierCurveTo(105,-82,37,-30,92,12);c.bezierCurveTo(174,123,-104,152,-94,33);c.bezierCurveTo(-92,4,-38,4,-58,-51);c.quadraticCurveTo(-59,-88,-17,-85);c.lineTo(-13,-204);c.lineTo(13,-204);c.closePath();c.stroke();c.beginPath();c.arc(0,-29,27,0,7);c.stroke();c.restore()
tile(512,780,512,512,'#10272c');border(9,9,494,494,'#b8c4ac',6);letters('CASSELL’S',29,30,454,87,cream);letters('M U S I C',79,129,358,32,'#d3c155');letters('BUSINESS HOURS',38,212,436,40,cream);letters('MON – SAT    10 – 6',68,281,376,37,cream);letters('SUNDAY    CLOSED',65,343,382,36,cream);letters('THANK YOU',128,433,256,35,'#e4a157')
tile(1024,780,512,512,'#ad845e');border(21,24,470,465,'#554233',8);letters('↑  ↑    THIS SIDE UP',45,67,422,59,'#503c2c');letters('FRAGILE',37,167,438,117,'#583220');letters('MUSICAL INSTRUMENTS',48,312,416,36,'#543525');for(let i=0;i<75;i++){let w=(i*47%7);band(81+i*4,398,w*.48,52,black)}
tile(1536,780,512,512,'#262326');for(let i=0;i<512;i+=5){band(i,0,1,512,'#4b4944');band(0,i,512,1,'#141313')}letters('Crescent',151,39,210,43,cream,'italic 700','Georgia')
for(let j=0;j<4;j++){let w=512;tile(j*w,1300,w,680,[blue,'#822a1b','#b18e51','#242028'][j]);border(14,13,484,654,'#eee2bb',6);let color=['#b1d0a6','#ec9f3c','#302437','#dc4536'][j];for(let i=0;i<8;i++){c.lineWidth=8;c.strokeStyle=color;c.beginPath();c.arc(256,331,48+i*20,0,6.29);c.stroke()}band(43,246,426,164,black);letters(['VALLEY','ANALOG','SUNDOWN','STEREO'][j],41,40,430,81,cream);letters(['JAZZ','ECHO','LIVE','HI FI'][j],64,261,382,126,cream);letters(['JUNE  21   •   8 PM','TAPE  AND  VINYL','TICKETS  ON  SALE','AMPLIFICATION'][j],48,561,416,51,cream)}c.restore()
