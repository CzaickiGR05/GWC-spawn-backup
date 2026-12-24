const a=new OffscreenCanvas(1024,1024),c=a.getContext('2d')
export const textures={herbal:{source:a,cell:[128,128]}}
export const inks=['#343042','#713132','#245451','#d4b564','#383457','#9f5229','#222523','#dddbbd','#346389','#733752','#506338','#30201d']
let seed=119
function r(){return (seed=seed*16807%2147483647)/2147483647}
const paper='#efe3c1',green='#31622f',brown='#442e23'
function rect(x,y,w,h,k){c.fillStyle=k;c.fillRect(x,y,w,h)}
function text(s,y,h,k){c.fillStyle=k;c.textAlign='center';c.font='bold '+h+'px Georgia';c.fillText(s,64,y,108)}
function orb(x,y,d,k){c.fillStyle=k;c.beginPath();c.arc(x,y,d,0,7);c.fill()}
for(let i=0;i<32;i++){
 c.save();c.translate(i%8*128,(i>>3)*128);c.beginPath();c.rect(0,0,128,128);c.clip()
 if(i<12){let b=inks[i],k=i===3||i===7?brown:paper;rect(0,0,128,128,b);for(let j=0;j<67;j++)orb(r()*128,r()*128,r()*1.4,k)
 for(let d of [4,7]){c.strokeStyle=k;c.strokeRect(d,d,128-2*d,128-2*d)}
 orb(64,54,31,k);orb(64+(i%3)*6,52,24,b)
 for(let j=0;j<12;j++)orb(64+38*Math.cos(j*.524),54+38*Math.sin(j*.524),2,k)
 text(['ORACLE','WISDOM','HERBS','THE SUN','DREAMS','MAGIC EYE','SHADOW','SEASONS','TAROT','THE ROSE','EARTH','VOODOO'][i],108,16,k);text('◆   ✧   ◆',119,10,k)
 }else if(i<24){rect(0,0,128,128,paper);rect(2,3,124,122,green);rect(5,7,118,114,paper);text('T H E   G R E E N   M A N',28,12,green);text('❧',60,38,green);text(['Rose','Hyssop','Mint','Clove','Sage','Thyme','Lavender','Cedar','Basil','Jasmine','Anise','Mugwort'][i-12],86,22,brown);text('APOTHECARY',111,12,green)
 }else if(i===24){rect(0,0,128,128,brown);for(let j=0;j<16;j++)for(let x=-16+(j%2)*8;x<128;x+=16){rect(x,j*8,15,7,'#b07444');rect(x+2,j*8,9,3,'#daa765')}}
 else if(i===25){rect(0,0,128,128,'#adab78');for(let j of [0,1]){for(let x of [4,8,32,60,64,100])rect(x,0,x===32?11:2,128,'#ffefb97f');c.translate(128,0);c.rotate(Math.PI/2)}}
 else if(i===26){rect(0,0,128,128,paper);orb(64,56,51,green);text('❧',72,60,paper);text('GREEN MAN',123,14,green)}
 else if(i===27){rect(0,0,128,128,paper);text('THE GREEN MAN',18,14,green);for(let j=0;j<8;j++){rect(7,25+j*12,114,1,brown);text(['Sage','Rose','Cedar','Amber','Onyx','Jade','Quartz','Basil'][j]+'  · · · · ·   $'+(3+j)+'.00',35+j*12,10,brown)}}
 else {rect(0,0,128,128,['#12828d','#58bdad','#abc17d','#efca76'][i-28]);for(let j=0;j<80;j++)orb(r()*128,r()*128,r()*20,r()<.5?'#ffed9530':'#09617c31');c.strokeStyle='#15141b';c.lineWidth=7;c.strokeRect(0,0,128,128)}c.restore()
}
