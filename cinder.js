import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,surfaces={brick:'cdn/texture-brick.png.pbr.json',tar:'cdn/texture-gravel.png.pbr.json',wood:'cdn/texture-oak.png.pbr.json',metal:'cdn/texture-iron.png.pbr.json'}
let c=new OffscreenCanvas(512,96),b=c.getContext('2d');b.fillStyle='#ae1321';b.fillRect(0,0,512,96);b.fillStyle='white';b.font='bold 73px Arial';b.fillText('LADDER  86',28,75)
export const textures={truckInk:{source:c}},shader=material(surfaces,textures,0,{recolor:Object.keys(surfaces)})
export function mesh(m,l,t){build(m,g=>{let k=t.cinder,D='#1c1c24',W='#cac5bd',F='#ff6011',R='#c42324',B=(a,x,y,z,w,h,d)=>g.color(a).box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],.012),T=(a,p,q,r)=>g.color(a).cylinder(p,q,r,r,10),E=(a,x,y,z,r)=>g.color(a).sphere([x,y,z],r,14)
if(k===1){g.surface('tar',2);B('#565361',0,-.2,0,24,.4,20);g.surface('metal',1);for(let i=-10;i<=10;i++){T(D,[i,0,-6],[i,1.4,-6],.04);T(W,[-2,.12,i*.11],[0,.85,i*.11],.023)}T(D,[-10,1.4,-6],[10,1.4,-6],.07);B(D,-1,.37,0,1.84,.6,2.2);T(W,[4,0,-3],[4,1,-3],.48);for(let x of [-5,5]){B(D,x,2,-5,2,1,.7);for(let j of [-.45,.45]){g.save().emissive('#ceffff',5);E(W,x+j,2,-4.65,.36);g.restore()}}}
if(k===2){B(D,0,0,0,12,70,12);g.emissive('#ffd9aa',1);for(let j=0;j<15;j++)for(let i=-3;i<=3;i++)if((i*j+6)%5)B(W,i*1.55,j*3-13,6,.88,1.4,.1)}
if(k===3){g.surface('tar',4);B('#393741',0,-.22,4,94,.4,42);g.surface('brick',2);B('#994f3d',0,13,-5,58,26,10);for(let i=-8;i<=8;i++)for(let j=0;j<5;j++){let x=i*3,y=2+j*5;g.save().surface('metal',1);B(D,x,y,.1,1.85,3,.25);B(W,x,y-1.54,.25,2,.15,.6);if(j>1&&i%2){g.emissive(F,3);B(F,x,y,.26,1.64,2.75,.05)}g.restore()}}
if(k===4){g.roughness(.25);B(R,0,1.25,0,9,1.75,2.5);B(W,3,2.4,0,2.9,1.1,2.55);B(D,3,2.4,0,2.6,.85,2.59);B(W,0,1.45,0,9,.14,2.63);for(let x of [-3,-1.7,3]){T(D,[x,.61,-1.4],[x,.61,1.4],.63);T(W,[x,.61,-1.44],[x,.61,1.44],.36)}for(let i=-12;i<=7;i++)T(W,[i*.37,3.4,-1],[i*.37,3.4,1],.06);for(let z of [-1,1])B(W,-1,3.3,z,7.6,.16,.14);g.save().texture('truckInk').color('#fff').quad([-4,3.36,1.3,0,0],[1,3.36,1.3,1,0],[1,2.45,1.3,1,1],[-4,2.45,1.3,0,1]);g.restore();g.emissive('#ff1233',6);E(R,3,3,0,.25)}
if(k===5){g.surface('metal',.8);for(let i=-9;i<=9;i++)B(D,i*.21,-.06,0,.15,.12,2);for(let a of [-2,2]){B(D,a,.5,0,.08,1,.08);B(D,a,1,0,.08,.09,2)}}
if(k===6){g.surface('wood',1);for(let i=-10;i<=10;i++){B('#462b24',i,4,0,.18,8,.25);for(let j=0;j<24;j++)if(Math.abs(i)>3||j>16)B(j%3?'#3e251e':D,i,j*.31,.18,.98,.17,.05)}B('#573127',0,7.6,0,21,.4,.5)}
if(k===7||k===8){g.surface('wood',1.6);for(let i=-4;i<=4;i++)B('#623b29',0,-.13,i*.24,4,.25,.23);if(k===8){g.emissive(F,5);for(let i=-3;i<4;i++)B(F,.13*Math.sin(i),.01,i*.25,.16,.02,.26)}}
if(k===9){g.metalness(.8).roughness(.21);for(let a of [-1,1])for(let i=0;i<9;i++){let x=i*.09*a,y=-.005*i*i,X=x+.09*a,Y=-.005*(i+1)**2;g.color('#d67a27').hull([[x,y,0],[X,Y,0],[X,Y-.19-i%2*.08,0],[x,y-.13,.06]]);T(W,[x,y,0],[X,Y,0],.021)}E('#cc7020',0,0,0,.135);g.emissive('#02eaff',5);E('#87ffff',0,0,.08,.094)}
if(k===10||k===11){g.emissive(k===10?'#00ecff':'#ff2912',4);B(W,0,0,0,.037,.037,1)}if(k===12){g.emissive('#00deff',2).color(W).torus([0,.11,0],[0,1,0],.8,.04)}
if(k===13){g.surface('wood',2);for(let i=-16;i<=16;i++)B('#48291d',0,-.16,i*.44,20,.32,.43)}
})}
