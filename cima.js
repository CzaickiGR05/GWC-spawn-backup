// Broken limestone flutes encircle a winding trail. Widths and rise are shared by drawing and floor bodies.
const {sin,cos,PI,hypot,atan2}=Math
export function cliffPath(fn){let X=0,Y=0,Z=31
 for(let i=1;i<=96;i++){let t=i/96,r=31-21*t,a=t*PI*6,x=r*sin(a),z=r*cos(a),y=t*96;if(i>90){x*=1-(i-90)/6;z*=1-(i-90)/6}
 let d=hypot(x-X,z-Z);fn((x+X)*.5,(Y+y)*.5,(z+Z)*.5,atan2(x-X,z-Z),-atan2(y-Y,d),hypot(y-Y,d)+.54,i);X=x;Y=y;Z=z}}
