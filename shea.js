import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',bounds=320,shader=material()
export function mesh(m){build(m,g=>{
let tau=Math.PI*2,stone=[.68,.014,233],blue=[.41,.145,254],red=[.61,.2,33],gold=[.81,.14,80],cream=[.92,.01,80],dark=[.23,.03,246],clay=[.58,.093,45]
function quad(c,...pts){g.color(...c);g.quad(...pts)}
function ring(i,r,y){let a=i*tau/144;return [r*Math.sin(a),y,r*Math.cos(a)]}
function band(i,r,h,R,H,c){quad(c,ring(i,r,h),ring(i+1,r,h),ring(i+1,R,H),ring(i,R,H))}
for(let i=-72;i<72;i++){
let seats=i>=-51&&i<51
band(i,69,.31,69,3.7,blue);band(i,69,3.7,70,3.7,gold)
if(!seats)continue
for(let [r,y,c] of [[70,3.7,gold],[80,12,red],[91,22,blue]]){for(let j=0;j<20;j++){let R=r+j*.66,Y=y+j*.45;band(i,R,Y,R+.66,Y,i%6===0?stone:c);band(i,R+.66,Y,R+.66,Y+.45,stone)}band(i,r,y-.7,r,y,cream);band(i,r,y-.7,106,y-.7,stone)}
band(i,106,30,106,33,blue);band(i,106,33,92,33,stone);band(i,92,33,92,33.6,cream);band(i,106,11,106,30,blue);for(let j=0;j<6;j++)band(i,106.2,11+3*j,106.2,13.6+3*j,(i*17+j*7)%5===0?red:stone)
if(i%2===0){band(i,106,.3,106,11,stone);band(i,106.1,.3,106.1,4,dark)}
if(i%16===0){band(i,101,33,101,45,stone);for(let k=-1;k<2;k++){band(i+k,101,44,101,49,dark);for(let j=0;j<4;j++)band(i+k,100.8,44.4+j,100.8,45+j,cream)}}
}
for(let i of [-51,51])for(let [r,y] of [[70,3.7],[80,12],[91,22]])quad(stone,ring(i,r,.22),ring(i,r,y),ring(i,r+13.2,y+9),ring(i,106,.22))
for(let x of [-21,-7,7,21]){quad(stone,[x-1,0,-74],[x+1,0,-74],[x+1,23,-74],[x-1,23,-74]);quad(stone,[x,0,-72],[x,0,-76],[x,23,-76],[x,23,-72])}
function rect(x,z,w,d,h,c){quad(c,[x-w,h,z-d],[x+w,h,z-d],[x+w,h,z+d],[x-w,h,z+d])}
for(let i=0;i<144;i++)band(i,0,.49,69,.49,[.51+.026*(i%2),.113,142]);
function diamond(z,r,y,c){quad(c,[0,y,z+r],[r,y,z],[0,y,z-r],[-r,y,z])}
let b=27.432/Math.sqrt(2);diamond(52-b,b+5,.51,clay);diamond(52-b,b-3,.52,[.52,.12,141]);diamond(52-18.44,3,.54,clay)
for(let s of [-1,1]){quad(cream,[0,.56,52],[s*66,.56,-14],[s*66,.56,-14.18],[0,.56,51.82]);rect(s*b,52-b,.24,.24,.57,cream)}for(let z of [52,52-2*b])rect(0,z,.24,.24,.57,cream)
quad(dark,[-24,4,-73],[24,4,-73],[24,23,-73],[-24,23,-73]);for(let j=-5;j<=5;j++)for(let y of [9,13,17])quad(blue,[4*j-1.8,y,-72.95],[4*j+1.8,y,-72.95],[4*j+1.8,y+3,-72.95],[4*j-1.8,y+3,-72.95])
})}
