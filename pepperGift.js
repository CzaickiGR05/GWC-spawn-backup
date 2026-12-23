// Local +Z faces the lounge. All lettering is cord stitched onto the oval.
export function pepperGift(g){
 const fur=[.586,.107,53],milk=[.836,.059,76],pink=[.681,.104,12],brown=[.427,.084,46],navy=[.202,.047,249],white=[.98,.005,90],red=[.467,.177,22],blue=[.831,.066,211],gold=[.76,.138,82]
 const dye=(c,r=.97)=>{g.color(...c);g.roughness(r)}
 function puff(c,x,y,z,w,h,d,tilt=0,roll=0,r=.97){g.save();g.translate(x,y,z);g.rotate(tilt,0,roll);dye(c,r);g.sphere([0,0,0],[w,h,d],32);g.restore()}
 function cord(c,a,r){dye(c);g.tube(a,r,8)}
 g.save();g.surface(null);g.emissive(0,0,0,0);g.metalness(0);g.smooth(.85)
 puff(fur,0,1.84,0,1.04,1.81,.91);puff(milk,0,1.71,.38,.84,1.54,.63);puff(milk,0,.86,-.88,.43,.42,.43)
 for(let s of [-1,1]){
 puff(fur,s*.72,.48,.62,.56,.51,.83,-.17);puff(milk,s*.72,.48,1.27,.455,.44,.225,-.16);puff(brown,s*.72,.42,1.486,.22,.167,.024)
 for(let j=-1;j<2;j++)puff(brown,s*.72+j*.17,.682-.05*j*j,1.452-.018*j*j,.069,.082,.024)
 puff(fur,s*.805,2.46,.634,.364,.449,.708,.43,-s*.14);puff(milk,s*.82,2.242,1.123,.318,.337,.284,.3);puff(brown,s*.82,2.22,1.403,.159,.116,.026)
 for(let j=-1;j<2;j++)puff(brown,s*.82+.13*j,2.405-.04*j*j,1.37-.015*j*j,.052,.065,.025)
 }
 puff(fur,0,4.13,0,1.24,1.24,1.065);puff(milk,0,3.85,.79,.825,.723,.55);puff(milk,0,4.21,.93,.38,.461,.3)
 puff(navy,0,4.064,1.316,.248,.142,.109,0,0,.25);puff(white,-.089,4.123,1.408,.041,.013,.012)
 for(let s of [-1,1]){
 puff(navy,s*.72,4.526,.795,.143,.193,.094,0,s*.13,.24);puff(white,s*.72-.04,4.59,.878,.034,.043,.017)
 cord(brown,[[0,3.958,1.334],[0,3.742,1.335],[s*.132,3.657,1.314],[s*.284,3.7,1.291]],.013)
 g.save();g.translate(s*1.223,3.541,.073);g.rotate(-.09,0,s*.195);puff(fur,0,0,0,.384,1.397,.291);puff(pink,0,-.086,.092,.337,1.24,.23);g.restore()
 }
 puff(red,0,3.125,0,.93,.215,.904)
 for(let s of [-1,1])puff(red,.55+s*.245,3.16,.873,.32,.213,.116,0,.43*s)
 puff(red,.55,3.16,.971,.14,.149,.11)
 cord(gold,[[.55,3.15,1.034],[0,3,1.066],[0,2.872,1.087]],.022)
 g.translate(0,2.824,1.052);g.rotate(0,0,-.09);puff(navy,0,0,0,.642,.344,.08);puff(blue,0,0,.043,.606,.308,.057)
 const letters={M:'0600234046',e:'0415242303132021320305142534',r:'0603031221',y:'020424423606',C:'401001051646',h:'00060312223436',i:'2226 2020',s:'420204343606',t:'10152636 0232',m:'060203122326 2322333646',a:'02024246060444',P:'06003041423303',p:'08023243453505'}
 // lower case embroidery
 Object.assign(letters,{e:'463606031232434403',y:'0204163642 42473818',r:'060302 041232',m:'0602122226 23224246',a:'1232434606043343',s:'4212031434352606',i:'2226 2021'})
 function line(word,y,size){for(let i=0;i<word.length;i++)for(let path of letters[word[i]].split(' ')){let a=[];for(let j=0;j<path.length;j+=2){let x=((i-word.length*.5)*5.7+Number(path[j])+.85)*size,Y=y+(3-Number(path[j+1]))*size;a.push([x,Y,.045+.057*Math.sqrt(Math.max(0,1-(x/.606)**2-(Y/.308)**2))])}cord(navy,a,size*.53)}}
 line('Merry',.154,.017);line('Christmas',.004,.018);line('Pepper',-.145,.018);g.restore()
}
