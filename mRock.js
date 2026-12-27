import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const surfaces={ore59:'cdn/texture-stone.png.pbr.json',deck59:'cdn/texture-iron.png.pbr.json'},shader=material(surfaces,{},0,{recolor:['ore59','deck59']}),schema='u8',local=true,bounds=520
export const caps=[[0,0,41],[-52,0,15],[52,0,15],[0,-120,22]]
export function mesh(m,l,t){build(m,g=>{let k=t.mRock,steel='#485570',ink='#141932',ruby='#ad163e',neon='#d468ff',ice='#56caff',gold='#ffbb47',P=Math.PI,{cos,sin}=Math
function paint(c){g.color(c).metalness(.58).roughness(.36);if([gold,ice,neon].includes(c))g.emissive(c,2);return g}
function box(c,x,y,z,w,h,d,b=.04){g.save();paint(c).box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],b);g.restore()}
function ring(c,x,y,z,r,b){g.save();paint(c).torus([x,y,z],[0,1,0],r,b,24);g.restore()}
function cyl(c,x,y,z,r,h,b=r){g.save();paint(c).cylinder([x,y,z],[x,y+h,z],r,b,20);g.restore()}
if(k===1){for(let [x,z,r] of caps){g.save().translate(x,0,z);cyl(steel,0,-3,0,r+1,2.96);ring(gold,0,-1,0,r+1,.22);let pt=(i,j)=>{let a=i*P/12+j*.13,b=j*P/16;return [sin(a)*r*cos(b),r*.72*sin(b),cos(a)*r*cos(b)]};for(let j=0;j<8;j++)for(let i=0;i<24;i++){if(!j&&i%6===0)continue;paint(steel).tube([pt(i,j),pt(i,j+1),pt(i+1,j),pt(i,j)],.115,5)}g.restore()}
for(let i=0;i<95;i++){let a=i*2.4,r=47+sin(i*54)*9,h=9+7*cos(i*21);g.save().translate(r*sin(a),-26-h*.6,r*cos(a)).rotate(.45,a,.52).flat().surface('ore59',6).color('#3e4352').sphere([0,0,0],[13,h,16],7);g.restore()}
g.save().surface('ore59',8).color('#393349').sphere([0,-45,0],[60,26,67],18).sphere([0,-14,-120],[23,13,23],14);g.restore();for(let i=0;i<12;i++){let a=i*P/6;g.save().rotate(0,a,0);cyl(steel,0,-56,64,5,47);for(let y=-48;y<-10;y+=7)ring(ink,0,y,64,5,.31);for(let j=0;j<11;j++)box(gold,5+j*1.5,-24,64,1.22,3,1);g.restore()}
for(let s of [-1,1]){cyl(ink,s*35,-73,0,15,30);ring(ice,s*35,-73,0,14,.77);box(steel,s*46,-4,132,4,7,200);for(let j=0;j<40;j++){box(gold,s*44,.04,35+j*5,.19,.05,2);box(ink,s*47,.64,35+j*5,.18,1.3,.18)}box(steel,s*47,1.23,132,.16,.14,200);box(ice,s*6,.06,-73,.1,.09,60);box(steel,s*7,.64,-73,.22,1.3,60)}box(ink,0,-4,-75,14,7,65);ring(neon,0,.05,76,15,.12);return}
if(k===2){for(let i=0;i<7;i++){box(steel,0,i*.27+.134,-17,14-i,.27,10-i);box(neon,0,i*.27+.19,-12-i*.5,14-i,.038,.07)}box(ruby,0,2.52,-17,3,1.35,2,.23);for(let i=-4;i<=4;i++){let h=6-Math.abs(i)*.8;box(i%2?steel:ruby,i*.45,2+h/2,-18,.44,h,.66,.11)}for(let s of [-1,1]){box(steel,1.52*s,3,-17,.54,1.9,2.5);for(let i=0;i<8;i++){let x=s*(21+sin(i*.51)*9),z=i*5-19;cyl(ink,x,0,z,2,1);for(let j=0;j<9;j++)g.color(j%2?'#29705a':'#679b47').sphere([x+sin(j),1.5+cos(j*7)*.5,z+cos(j)],[.6,1.27,.46],5)}for(let z of [-13,0,13]){cyl(ink,17*s,-16,z,2,14);for(let i=0;i<12;i++)ring(i%3?ruby:neon,17*s,-15+i,z,2,.23)}}for(let r of [6,8,18,32])ring(neon,0,.04,0,r,.053);for(let s of [-1,1])box(ruby,s*3,.04,26,.32,.08,39);return}
if(k===3){cyl(ink,0,0,0,.55,1.14);ring(neon,0,1,0,.55,.08);box(ruby,0,1.27,0,1.66,.32,.89);box(ice,0,1.45,0,1.3,.04,.62);return}
if(k===4){for(let r of [1,2,3])ring(neon,0,.08,0,r,.064);return}
if(k===5){paint('#085599').sphere([0,0,0],3,36);for(let [lon,lat,w,h] of [[-109,49,39,24],[-94,24,18,13],[-58,-15,22,27],[-70,-40,10,16],[-38,74,14,13],[12,51,23,13],[23,6,26,31],[13,20,25,13],[63,53,46,21],[111,46,39,24],[78,20,12,14],[133,-25,20,14]]){g.save().rotate(0,lon*P/180,0);paint(ice).parametric((u,v)=>{let a=u*2*P,d=v*(1+.1*sin(a*9+lat)+.13*sin(a*5)),x=w*P/180*d*sin(a),y=(lat+h*d*cos(a))*P/180;return [3.04*sin(x)*cos(y),3.04*sin(y),3.04*cos(x)*cos(y)]},23,5);g.restore()}for(let y=-2;y<=2;y++)ring(ice,0,y,0,Math.sqrt(9-y*y),.024);return}
if(k===6){for(let j=0;j<5;j++){g.save().rotate(j*.5,0,.45);ring(j%2?ruby:neon,0,0,0,4+j,.053);g.restore()}return}
if(k===7){cyl(ice,0,-38,0,.3,38,12);return}
if(k===8){cyl(neon,0,0,0,.32,40);return}
if(k===9){ring(steel,0,0,0,3,.39);return}
if(k===10){g.surface('deck59',5);box('#252d41',0,0,0,1,1,1,.004);return}
if(k===12)cyl(ruby,0,-.6,0,.44,1.2);else if(k===14)g.color(steel).flat().sphere([0,0,0],[.58,.47,.64],5);else{box(steel,0,0,0,1,1,1,.08);if(k===13)for(let x of [-.39,.39])for(let z of [-.39,.39])cyl(ink,x,-.65,z,.1,.2)}box(gold,0,.12,.505,.65,.08,.03,.009)
})}
