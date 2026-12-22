import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',bounds=340
let board=new OffscreenCanvas(2048,768),ctx=board.getContext('2d');ctx.fillStyle='#10191e';ctx.fillRect(0,0,2048,768)
function title(t,x,y,h,c='#ffca6b'){ctx.font=`900 ${h}px monospace`;ctx.textAlign='center';ctx.fillStyle=c;ctx.fillText(t,x,y)}
title('S H E A   S T A D I U M',1024,112,104,'#fcf6df');title('         1 2 3 4 5 6 7 8 9   R H E',1024,247,84,'#a9cbea');title('VISITOR  0 0 1 0 0 0 0       1 4 0',1024,362,84);title('NEW YORK 0 0 0 2 0 0         2 6 1',1024,470,84);title('BALL   2     STRIKE   1     OUT   2',1024,625,78,'#fcf6df');title('F L U S H I N G     •     Q U E E N S',1024,725,49,'#84c2ed');for(let i=0;i<2048;i+=6){ctx.fillStyle='#0005';ctx.fillRect(i,0,2,768);ctx.fillRect(0,i,2048,2)}
export const textures={scoreNY:{source:board}},shader=material({},textures).replace('return Painted_(color,',`let q=c.at.xz-vec2f(-2160.,60.);let noiseS=grained(q*.029).r;let macroS=grained(q*.003).g;
if(abs(c.at.y-.49)<.004){let a=vec2f(q.x,52.-q.y);let u=vec2f(a.y+a.x,a.y-a.x)*.707107;let b=abs(u-13.716);let dirt=length(a-vec2f(0.,18.44))<29.&&min(u.x,u.y)>-1.04&&max(b.x,b.y)>12.61;let cut=abs(fract((a.y+.31*a.x)/12.)-.5);let stripes=1.+.21*smoothstep(.21,.27,cut)+.055*sin(q.x*.62);
color=vec3f(.043,.113,.023)*stripes;if(dirt||length(a)<4.05||length(a-vec2f(0.,18.44))<2.85||length(q)>64.4||length(b-13.716)<2.35){color=vec3f(.29,.105,.046);}if(min(abs(u.x),abs(u.y))<.068&&min(u.x,u.y)>-.08||max(abs(abs(a.x)-.88)/.61,abs(a.y)/.94)<1.&&max(abs(abs(a.x)-.88)/.61,abs(a.y)/.94)>.91){color=vec3f(.86);}color*=.83+.18*noiseS+.15*macroS;}
else{color*=.74+.23*noiseS+.25*macroS;}return Painted_(color,`)
export function mesh(m){build(m,g=>{
let tau=Math.PI*2,stone=[.62,.016,87],blue=[.36,.119,257],red=[.57,.19,34],gold=[.82,.14,81],cream=[.89,.01,80],dark=[.235,.024,246],iron=[.39,.028,218],green=[.35,.07,166]
function box(c,x,y,z,w,h,d){g.color(...c);let row=v=>[[x-w/2,v,z-d/2],[x+w/2,v,z-d/2],[x+w/2,v,z+d/2],[x-w/2,v,z+d/2]],a=row(y-h/2),b=row(y+h/2);for(let i=0;i<4;i++)g.quad(a[i],a[(i+1)%4],b[(i+1)%4],b[i]);g.quad(...a);g.quad(...b)}
function ring(i,r,y){let a=i*tau/144;return [r*Math.sin(a),y,r*Math.cos(a)]}
function band(i,r,h,R,H,c){i-=shift;g.color(...c);g.quad(ring(i,r,h),ring(i+1,r,h),ring(i+1,R,H),ring(i,R,H))}
let shift=0;for(let i=-72;i<72;i++){
band(i,0,.49,69,.49,green);band(i,69,.31,69,3.7,blue);band(i,69,3.7,69.35,3.7,gold);band(i,68.93,3.6,68.93,3.72,gold)
shift=i+.5;g.save();g.rotate(0,(i+.5)*tau/144,0);box(iron,0,2,68.95,.055,3.5,.09)
if(i< -51||i>=51){box(green,0,2,69.62,2.97,4,.7);box(iron,0,4.5,69.5,.1,1.4,.1);box(iron,0,5.2,69.5,3.1,.07,.08);shift=0;g.restore();continue}
for(let [r,y,n] of [[70,3.7,17],[79,11.9,16],[86,20,10],[90,26,22]]){
for(let j=0;j<n;j++){let R=r+j*.77,Y=y+j*.42;band(i,R,Y,R+.77,Y,stone);band(i,R+.77,Y,R+.77,Y+.42,dark)}
band(i,r,y-.9,r,y,cream);band(i,r,y-.9,105,y-.9,iron);band(i,r-.1,y-.78,r-.1,y-.1,i%11<3?blue:dark);band(i,r,y,r,y+.25,blue);box(iron,0,y+.64,r,.07,1.15,.08);for(let h of [.53,1.13])box(iron,0,y+h,r,r*.044,.06,.07)
box(iron,0,y-.58,(105+r)/2,.22,1.12,104.8-r)
if(i%4===0){box(dark,0,y+2.8,r+5,2,2,2);box(stone,0,y+3.83,r+5,2.4,.25,2.4)}
}
for(let r of [95,105])box(stone,0,16,r,.83,32,1.04)
for(let y of [5,11,19,26,33]){band(i,107,y,107,y+1.3,blue);band(i,107,y,105.2,y,stone);band(i,107,y+1.3,105.2,y+1.3,stone);box(blue,0,y+3,106.8,.63,4.2,.56);if(y>5)box(i%5===0?red:blue,1.2,y+2.8,107,1.52,2.8,.22)}
band(i,107,36,107,37,blue);band(i,107,37,87,37,stone);band(i,87,37,87,37.7,cream);box(iron,0,36.65,97,.24,.63,20)
if(i%16===0){for(let x of [-4,0,4])box(iron,x,43,102.35,.37,14,.4);box(dark,0,48,102,15,5,.42);for(let k=-11;k<=11;k++)for(let j=0;j<6;j++)box(cream,k*.63,46.1+j*.74,101.7,.49,.52,.23)}shift=0;g.restore()
}
for(let s of [-1,1]){box(gold,s*48.66,12,-48.66,.31,24,.31);box(gold,s*48.13,15,-48.66,.88,18,.085);box(cream,s*19.4,.57,32.6,.44,.14,.44);g.save();g.rotate(0,s*.31,0);box(blue,0,1.61,65,15,2.24,2);box(cream,0,2.84,64.3,15.4,.23,3.6);box(dark,0,1.7,63.97,14.6,1.82,.15);box(stone,0,.91,63.5,14,.25,.61);g.restore()}
box(cream,0,.57,13.2,.44,.14,.44);box(cream,0,.52,52,.43,.04,.43);box(cream,0,.525,33.56,.61,.055,.15)
for(let x of [-24,-12,0,12,24]){box(iron,x,13,-75,.8,26,1);box(iron,x,4,-76.2,2,8,3)}box(blue,0,16,-74,54,21,2);box(dark,0,16,-72.94,52,20,.25);g.save();g.texture('scoreNY');g.color(1,0,0);g.emissive(1,0,0,.015);g.quad([-25,25.35,-72.72,0,0],[25,25.35,-72.72,1,0],[25,6.65,-72.72,1,1],[-25,6.65,-72.72,0,1]);g.restore()
for(let x of [-38,38])for(let j=0;j<9;j++){box(iron,x,5+j*.51,-61-j,21,.42,1);box(blue,x,5.4+j*.51,-61-j,21.02,.5,.2)}
}, {},textures)}
