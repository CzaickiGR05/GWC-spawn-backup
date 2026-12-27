import {links} from './dcAtlas'
import {lane} from './ridgeDrive'
// 24m road cross-section, including the actual bridge and junction decks.
export function looseDC(x,z,y){
 if(y<4&&x< -611&&x>=-820&&Math.abs(z+700)<(x< -742?33:6))return 0
 let edge=2
 for(let i=0;i<links.length;i++){let a=links[i],d=Math.max(a[0]-x,x-a[2],a[1]-z,z-a[3])-12;if(d<=0)return 0;edge=Math.min(edge,d)}
 if(x< -596&&x> -822&&z< -581&&z> -759){let X=x+780,Z=z+660
 if(Math.hypot(X,Z-29)<14)return 0
 if(Math.abs(Z+40)<5.7&&X<142&&y<6.1)return 0
 for(let i=1;i<lane.length;i++){let a=lane[i-1],b=lane[i],u=b.x-a.x,w=b.z-a.z,t=Math.min(1,Math.max(0,((X-a.x)*u+(Z-a.z)*w)/(u*u+w*w||1)));edge=Math.min(edge,Math.hypot(X-a.x-u*t,Z-a.z-w*t)-3.25);if(edge<=0)return 0}}
 return Math.min(1,edge*.63)
}
