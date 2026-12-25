import {printSurface,fitPrint} from './printBudget'
const canvas=printSurface(2048,1536),p=canvas.getContext('2d');fitPrint(p)
export const textures={breakPrint:{source:canvas}}
const cream='#f3e6c3',ink='#242221'
const bar=(x,y,w,h,c)=>{p.fillStyle=c;p.fillRect(x,y,w,h)}
function type(text,y,size,color,x=256,w=448,style='bold'){p.textAlign='center';p.font=style+' '+size+'px Arial';p.fillStyle=color;p.fillText(text,x,y,w)}
for(let j=0;j<12;j++){
 p.save();p.translate(j%4*512,Math.floor(j/4)*512);bar(0,0,512,512,cream)
 if(j<5){let col=['#b85132','#41787a','#ca9748','#6a3444','#846e4b'][j];bar(0,0,512,512,ink);bar(18,18,476,476,col);bar(22,22,468,468,ink)
 p.save();p.beginPath();p.rect(27,27,458,458);p.clip();p.translate(233+j*14,226);p.rotate(.25*j)
 for(let i=0;i<17;i++){p.fillStyle=i%2?ink:col;p.beginPath();p.ellipse(0,0,159-i*8,175-i*8,0,0,6.29);p.fill()}
 for(let i=0;i<74;i++){let h=23+Math.sin(i*1.81)*17+Math.sin(i*8)*8;bar(i*7-265,-h,4,h*2,cream)}p.restore()
 bar(28,329,456,107,ink);type(['S O U N D','STUDIO CITY','THE RIVALS','WESTERN','CRESCENT'][j],396,68,cream);type(['O F   T H E   V A L L E Y','JAZZ   •   TUESDAYS','SATURDAY   8 : 00','S E S S I O N S','A M P L I F I C A T I O N'][j],464,32,col);type('C A S S E L L ’ S     /     9 0 1',67,24,cream)
 }else if(j===5){bar(0,0,512,512,'#342d23');bar(9,9,494,494,'#194549');type('STAFF',215,161,cream);type('O N L Y',416,130,cream)}
 else if(j===6||j===7){type(j===6?'SHIFT ROSTER':'REPAIR TICKETS',66,39,ink);bar(25,87,460,3,ink);for(let i=0;i<14;i++){bar(26,94+i*28,460,1,ink);for(let k=0;k<5;k++){bar(26+k*114,94,1,364,ink);if(k<4&&(k+i)%4!==0)bar(33+k*114,105+i*28,31+(k*17+i*29)%54,4,'#65594a')}}}
 else if(j===8){bar(0,0,512,512,'#e7d6b7');for(let x=0;x<512;x+=58){for(let i of [0,6,17,22])bar(x+i,0,i===6?9:3,512,'#30634e')}for(let y=0;y<512;y+=5)bar(0,y,512,2,'#4e392539')}
 else if(j===9){type('Cassell’s',224,122,ink,256,460,'italic bold');bar(40,249,432,13,ink);type('M U S I C',362,78,ink)}
 else if(j===10){bar(0,0,512,512,'#f1cb5a');type('FINAL WEEK',153,75,ink);type('RETURN ALL',324,56,ink);type('SHOP KEYS',410,65,ink)}
 else {bar(0,0,512,512,'#222326');type('CASSELL’S',200,70,cream);type('REPAIRS',370,89,'#bd934a')}
 p.restore()
}
