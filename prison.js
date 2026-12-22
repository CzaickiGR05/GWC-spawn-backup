export function prison(box,sign,tree){
let ash=[.52,.023,78],roof=[.29,.019,228],white=[.77,.023,77],brick=[.41,.071,38],slate=[.37,.024,250],blue=[.28,.07,246]
function b(x,y,z,w,h,d,c=ash,k=3){box(x-2600,y,z-1120,w,h,d,c,k)}
function block(x,z,w,d,n,c){let h=4.61+3.35*n;b(x,h/2,z,w,h,d,c,1);b(x,h+.31,z,w+.7,.62,d+.7,roof);for(let s of [-1,1]){b(x,h+.86,z+s*d/2,w,1,.45);b(x+s*w/2,h+.86,z,.45,1,d);b(x,4.45,z+s*d/2,w+.4,.46,.65,white);b(x+s*w*.31,h+2,z,7,3.5,9);b(x+s*w*.31,h+3.86,z,7.5,.25,9.5,slate)}b(x,1.86,z+d/2,4,3.2,.56,roof);b(x,3.7,z+d/2+1,6,.4,3,white)}
for(let j=-3;j<3;j++)for(let s of [-1,1]){let x=j*200+100,z=s*115
if(j===2&&s<0||j===-2&&s<0){block(x,z,152,126,j===2?14:10,slate);continue}
if(j===1&&s<0){for(let a of [-41,41])block(x+a,z,48,92,a<0?21:18,ash);continue}
if(j===0&&s>0){block(x,152,146,44,5,brick);for(let a of [-57,57])block(x+a,82,28,96,6,ash);continue}
block(x,z,158,19,6,ash);for(let a of [-69,-23,23,69]){let n=5+(j+3)%3;block(x+a,z,24,152,n,brick);for(let k of [-1,1]){b(x+a,12,z+69*k,25,.44,13,ash);b(x+a,13,z+76*k,4,26,2,slate)}}}
for(let s of [-1,1]){for(let j=-3;j<=3;j++){let x=j*198;b(x,3.2,s*252,198,6.4,1.2);b(x,6.55,s*252,198,.38,1.6,white);tower(x,s*252)}b(682*s,3.2,0,1.4,6.4,504);tower(682*s,0);for(let i=0;i<96;i++){let x=i*14-664;tree(x-2600,-1120+s*(265+Math.sin(i*23)*8),1.1+.56*Math.sin(i*4));if(i%3===0)b(x,2,s*255,.26,4,.26,slate)}}
function tower(x,z){b(x,10,z,7,20,7,white);b(x,19,z,13,1,13,slate);b(x,21.4,z,11,3.8,11,blue,2);b(x,23.6,z,13,.61,13,roof);b(x,26,z,.24,6,.24);spawn({ny:true,passable:true,at:[7,x-2600,19,z-1120-Math.sign(z)*8],color:[.94,.04,218],'light/lamp':{intensity:150,range:27,castShadow:false}})}
for(let a of [-1,1]){tower(a*16,0);b(a*8,2.5,0,3,5,5,roof)}b(0,7,0,29,3,5,slate);sign(-2600,7,-1117.38,'RYKER’S ISLAND   /   INTAKE',121)
spawn({ny:true,bastion:true,passable:false,at:[7,-1602,0,-1170]})
}
