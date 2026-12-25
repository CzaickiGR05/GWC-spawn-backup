import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',local=true,pointerEvents='none',shader=material({}, {},0)
export function mesh(m){build(m,g=>{let {sin,cos}=Math
 function branch(x,y,a,w,k,n){for(let j=0;j<n;j++){let b=a+.52*sin(k*17+j*49),X=x+.065*cos(b),Y=y+.065*sin(b),d=w*(1-j/n),e=w*(1-(j+1)/n),u=sin(b),v=-cos(b)
 g.color('#302b2a').quad([x+u*d,y+v*d,0],[x-u*d,y-v*d,0],[X-u*e,Y-v*e,0],[X+u*e,Y+v*e,0]);g.color('#a49882').quad([x+u*d,y+v*d,0],[x+u*d*1.32,y+v*d*1.32,.002],[X+u*e*1.32,Y+v*e*1.32,.002],[X+u*e,Y+v*e,0]);if(j===2&&n>4)branch(X,Y,a+1,.003,k+2,3);x=X;y=Y}}
 for(let i=0;i<11;i++)branch(0,0,i*2.4,.006,i,4+i%5)
})}
