// Faces drawn in front-view order. Each cell is a solid flat quad on the articulated cuboid.
const faces=[null,
 ['OOOOOOOO','OOOOOOOO','OOOOAAOO','OOOAAAAO','AwGAAGwA','AAAAAAAA','AAAPPAAA','AAAAAAAA'],
 ['hhhhhhhh','hhhhhhhh','hssssssh','ssssssss','swissiws','dssddssd','ssbddbss','dsbbbbsd'],
 ['KKKKKKKK','KKKKKKKK','TKKKKKKK','RKnTRKnK','RRRRRRRR','TTTTTTTT','TkkkkkkT','TkTbbTkT'],
 ['hhhhhhhh','hhhhhhhh','hssssssh','ssssssss','sEEssEEs','dssddssd','ssbddbss','dsbbbbsd'],
 ['YOOYYOOY','YOOYYOOY','YOYwwYOY','YKKwwKKY','YwGwwGwY','YwGwwGwY','wwwwwwww','wwwwwwww'],
 ['AAAAAAAA','AAAAAAAA','AAAAAAAA','AAAAAAAA','AkAAAAkA','AAkkkkAA','AkwwwwkA','AAkkkkAA'],
 ['IcIIcIII','IIIIIIcI','TTTTTTTT','TkTTTTkT','TTTbbTTT','IIIIIIII','IIITTIII','cIIIIIIc'],
 ['ZZMZZZZM','ZZZZMZZZ','ZMZZZZMZ','ZZZZZZZZ','ZDDZZDDZ','ZZZMMZZZ','MZZDDZZM','ZZMZZZZZ']]
const chest=[null,
 ['LGAAAOOO','LGAAAAOO','LLGAAOOL','LLLGGOOL','LLLLLOLL','LLLLLLLL','LLLLLLLL','LLLLLLLL','LLLLLLLL','GGGGGGGG','LLLLLLLL','LBBBBBBL'],
 ['KkwwwwkK','KKwkkwKK','KKkwwkKK','KKkwwkRK','KKKwwKKK','KKKkkKKK'],
 ['KKTTTTKK','KKTTTwKK','KKwTTwKK','KKwTwIKK','KKIwwwKK','KKwwIwKK','KKKwwIKK','KKIwwwKK','KKwwwwwK','KKKIIKKK']]
export function variant(g,c,k,p,pixels,box){
 Object.assign(p,{E:[1,0,0],K:[.238,.009,265],k:[.142,.006,270],n:[.94,0,0],R:[.5,.19,28],O:[.729,.176,52],Y:[.805,.157,76],A:[.877,.065,50],P:[.75,.122,13],G:[.344,.08,143],L:[.69,.103,143],B:[.382,.069,51],T:[.675,.079,75],I:[.839,.014,91],Z:[.512,.11,135],M:[.444,.094,133],D:[.267,.047,142],U:[.511,.056,90],H:[.272,.042,49],S:[.466,.082,41]})
 if(c===6)p.A=[.81,.073,31]
 if(k===1){g.translate(0,8,0);pixels(8,8,8,(a,i,j)=>{
 if(!a)return faces[c][j][7-i]
 let z=a===1?7-i:i
 if(c===1)return a===2||j<3||z>2+j*.45||z>=3&&j>4?'O':'A'
 if(c===3)return j===3&&z<6&&a!==2?'R':a===2||j<4||z>4||j===4&&z>1?'K':'T'
 if(c===5)return j>5&&z<2?'w':(j%3===1&&z>3?'O':'Y')
 if(c===6)return j===7&&z<2&&a!==2?'k':'A'
 if(c===7)return (i+j*7)%5?'I':'c'
 if(c===8)return (i*5+j*3+a)%7<2?'M':'Z'
 return a===2?j<7?'h':'s':j<3||j<6&&z>=4?'h':'s'})
 if(c===5){for(let x of [-3,3]){box('Y',x,.55,-1,2,1.1,2);box('O',x,.6,-2,1,1,.1);box('Y',x,.05,-3,1,1,1)}box('w',0,-7,-4.45,4,2,1);box('P',0,-6.45,-5,2,.85,.24);box('c',0,-7.4,-5,1,.4,.15)}
 if(c===7)for(let side of [-1,1]){for(let i=0;i<8;i++)box(i%3?'G':'D',side*4.1,-1.6+(i%3===0?.45:0),i-3.5,.54,1.35,1);box('G',side*3.5,-1.7,-4.12,1,1,.44);box('D',side*2,-1.5,4,4,1,.6)}
 return}
 if(k===2){pixels(8,12,4,(a,i,j)=>{let x=7-i
 if(!a&&chest[c]?.[j])return chest[c][j][x]
 if(c===1)return j===9?'G':a===2&&j<3&&i<4?'O':'L'
 if(c===2||c===3)return 'K'
 if(c===5)return !a&&Math.abs(i-3.5)<(j<2?2:j<10?3:2)?'w':a===2&&j%4===2&&i>1&&i<6?'O':'Y'
 if(c===6)return j>9+(i*5%3)?'c':i%4?'S':'B'
 if(c===7)return !a&&i>=3&&i<=4&&j<4?'I':j===8||j===9?!a&&i>3&&i<7?'G':!a&&i<2?'c':'k':j<2||j>=10?'H':'b'
 return j===11&&i<6?'p':'t'})
 if(c===1){box('O',-2.5,-1,-2.12,3,2,.35);box('O',-2,-2.5,-2.13,2,1,.35);box('O',-1.5,-4,-2.13,1,2,.35)}return}
 if(k===3){pixels(c===1?3:4,12,4,(a,i,j)=>{
 if(c===1)return j<3?'L':j===3?'U':'A'
 if(c===2||c===3)return j<7?'K':j===7?'w':c===2?'s':'T'
 if(c===5)return j>=9?'w':j%4===2&&i<3?'O':'Y'
 if(c===6)return j<3+i%2?'S':'A'
 if(c===7)return j<3?'H':j<7?'U':j<9?'G':'T'
 return j<4?'t':c===8?(i+j*3+a)%6?'Z':'M':'s'}) ;return}
 pixels(4,12,4,(a,i,j)=>{
 if(c===1)return j>=6?'f':j===3&&i<3?'H':'B'
 if(c===2)return j>9?'f':'K'
 if(c===3)return j===9?'I':j===10||a===(k===5?3:1)&&i===2?'w':'k'
 if(c===5)return j>=9?'w':j%4===1&&i<3?'O':'Y'
 if(c===6)return j>=8?'k':j===5&&i===1?'f':'c'
 if(c===7)return j<3?'b':j>8?'H':i===2?'T':'U'
 return j>=10?'f':'p'})
}
