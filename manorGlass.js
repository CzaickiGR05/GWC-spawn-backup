// Outward local +z. Same jambs and transoms on both skins of the stone shell.
export function casements(g,{C,box:b,M,S},inside){
for(let j=0;j<4;j++){g.save();g.rotate(0,j*Math.PI/2,0)
let bays=j%2?[-11,-6,-2,2,6,11]:j===2?[-19,-14,-9,-6,6,9,14,19]:[-19.75,-17,-14.25,-7,7,14.25,17,19.75]
if(!j)bays.push(0);for(let x of bays)for(let y of [1.48,6.94,13.4,19.26]){
 if(!j&&x===0&&y<12||j===2&&y<2)continue
 let w=x===0?3.9:2,h=3.26,s=inside?-1:1,z=inside?(j%2?21.37:13.37):j%2?24:!j&&(Math.abs(x)>12||x===0)?19.6:16
 let warm=(j===0&&x===17||j===1&&x===-2||j===3&&x===6||j===2&&x===-6||j===0&&x===-7)&&y<17
 C(inside?'#3a221c':'#696778',inside?'oakDC':S);b(x,y-.21,z+s*.16,w+.46,h+.42,.32)
 C(inside?'#779ac8':warm?'#ffbb72':'#112233',null,inside?.32:warm?.74:0);b(x,y,z+s*.34,w,h,.05)
 C('#1a1822',M);for(let u of [-1,0,1])b(x+u,y,z+s*.4,.108,h,.1);for(let t of [0,1.04,2.22,h])b(x,y+t,z+s*.4,w,.099,.11)
 C(inside?'#77492a':'#8c8890',inside?'oakDC':S);b(x,y-.2,z+s*.27,w+.68,.18,.69)
 if(inside){C('#501523');for(let u of [-1,1])for(let a=0;a<3;a++)b(x+u*(1.15+.097*a),y-.57,z-.46-a%2*.08,.124,h+.96,.18)}
}g.restore()}}
