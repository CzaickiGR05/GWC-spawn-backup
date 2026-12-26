const {abs,min,max,ceil,hypot}=Math
// Box extents are world metres, y is the actor's sole. Moving props refresh per tick.
export function blocks(s){let list=[],b=(x,z,w,d,y,h)=>list.push([x-w/2,x+w/2,z-d/2,z+d/2,y,h])
if(!s.walls){function tower(x,z,r,h,tank){b(x,z,2*r+.65,2*r+.65,0,h);b(x,z,2*r+4,2*r+4,0,.18);if(r===12){for(let f of [-8,8])b(x+f,z-6,4,5,h,h+h/26);if(tank)b(x,z+5,6,6,h,h+h*.204)} }
for(let o of s.pool){let k=o.watchArt,{x,y,z}=o.at;if(k>=40&&k<=43)tower(x,z,12,52*o.size.y,k%2);if(k===11)b(x,z,2,1.3,y-.46,y+1.38)}
for(let i=0;i<53;i++){let w=i<3?2.5+i*.7:4+(i-3)*.235;b(0,-4.5-i,w*2,1.02,0,87.16)}
b(0,-3.2,2.75,1.2,23,66);b(0,-3,5,3,4.45,5.1);b(0,4,3,4.4,47.76,48);b(0,1,3,3,69.72,70)
tower(-78,-72,10,32,false);b(-78,-72,21.3,23,0,32);b(-78,-72,8,8,32,43);b(-78,-64,18,1,34,42)
tower(0,99,15,24,false);tower(-78,20,12,52,true);tower(78,27,12,52,true)
for(let j of [-1,1]){b(-78+j*14,48,3,34,0,20);b(-78+j*11,48,2.5,31,0,3);b(j*12,89,.34,.34,24,31);b(j*12,89,2,.7,30.65,31.35)}b(-78,33,26,1,0,18);for(let i=-12;i<15;i+=5)b(-78,48+i,26,.28,12.86,13.22);b(78,42,23,5,5.6,6);for(let i=-10;i<=10;i+=4)b(78+i,42,.32,.32,0,9)
b(78,-67,2.4,.36,0,56);b(78,-67,36,2,55.87,59.14);for(let o of s.mob)if(o.gun)o.x+=.75
s.walls=list}
list=s.walls.slice();for(let o of s.traffic)b(o.at.x,o.at.z,5,2,0,1.63);for(let o of s.pads)if(o.at.y>0)b(o.at.x,o.at.z,4,4,o.at.y-.5,o.at.y);if(!s.used)b(6,100,1,1,24,25.18);return list}
function near(x,z,b,r=.315){return x>b[0]-r&&x<b[1]+r&&z>b[2]-r&&z<b[3]+r}
export function move(s,from,boxes){let [x,y,z]=from,n=max(1,ceil(hypot(s.x-x,s.y-y,s.z-z)/.15)),dx=(s.x-x)/n,dz=(s.z-z)/n,dy=(s.y-y)/n,ground=false
let walls=boxes.filter(b=>near(x,z,b,2+n*.15));for(let i=0;i<n;i++){let Y=max(0,y+dy);for(let b of walls)if(near(x,z,b)){if(y>=b[5]-.001&&Y<=b[5]){Y=b[5];ground=true;dy=0}else if(y+1.8<=b[4]+.001&&Y+1.8>b[4]){Y=b[4]-1.8;dy=0;s.vy=0}}
y=Y;for(let axis=0;axis<2;axis++){let X=x+(axis?0:dx),Z=z+(axis?dz:0);for(let b of walls){if(!near(X,Z,b)||y>=b[5]-.001||y+1.8<=b[4]+.001)continue;if(y+.27>=b[5]){y=b[5];ground=true;continue}if(near(x,z,b)){if(Math.min(abs(x-b[0]),abs(x-b[1]))<Math.min(abs(z-b[2]),abs(z-b[3])))X=x<(b[0]+b[1])/2?b[0]-.316:b[1]+.316;else Z=z<(b[2]+b[3])/2?b[2]-.316:b[3]+.316}else if(axis)Z=z<=b[2]?b[2]-.316:b[3]+.316;else X=x<=b[0]?b[0]-.316:b[1]+.316}x=X;z=Z}}
s.x=x;s.y=y;s.z=z;if(ground||!y){s.vy=0;s.air=false}}
export function clearance(from,end,boxes){let h=max(from[1],end[1])+3;for(let b of boxes){let lo=0,hi=1;for(let j of [0,2]){let v=end[j]-from[j]||1e-7,a=(b[j]-.37-from[j])/v,c=(b[j+1]+.37-from[j])/v;lo=max(lo,min(a,c));hi=min(hi,max(a,c))}if(lo<hi)h=max(h,b[5]+2)}return h}
export function clip(s,x,y,z,dx,dy,dz,len){if(!s.obstacles)return len;for(let b of s.obstacles){let lo=0,hi=len;for(let [q,v,i]of [[x,dx,0],[z,dz,2],[y,dy,4]]){let a=(b[i]-q)/(v||1e-7),c=(b[i+1]-q)/(v||1e-7);lo=max(lo,min(a,c));hi=min(hi,max(a,c))}if(lo<hi&&lo>0)len=min(len,max(.22,lo-.15))}return len}
