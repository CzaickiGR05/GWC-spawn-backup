import {build,material} from 'lib/mesh'
import {streets,height} from './metro'
export {attributes} from 'lib/mesh'
export const schema={x:'f32',z:'f32',yaw:'f32',type:'u8'},local=true,shader=material({}, {},0,{})
// Local +Z points out of the garage. Measure the street per strip, including bends and round ends.
export function mesh(m,l,t){build(m,g=>{
 const {x,z,yaw,type}=t.frontage,parr=type===8,estate=type===3||type===6,modern=type===6
 const C=Math.cos(yaw),S=Math.sin(yaw),base=height(x,z),dx=parr?-12:estate?0:6,half=parr?3.5:estate?2.45:3
 const pivot=modern?9:0,theta=modern?-1.165:0,cs=Math.cos(theta),sn=Math.sin(theta)
 const world=(u,v)=>[x+C*u+S*v,z-S*u+C*v],uv=(a,b)=>[a*cs+b*sn,pivot+b*cs-a*sn]
 const edges=[]
 for(let row of streets){if(row[0][0]>=790)continue
 for(let j=1;j<row.length;j++){
 let [a,b]=row[j-1],[c,d]=row[j];if(x<Math.min(a,c)-64||x>Math.max(a,c)+64||z<Math.min(b,d)-64||z>Math.max(b,d)+64)continue
 let u=c-a,v=d-b;edges.push([a,b,u,v,1/(u*u+v*v||1)])}}
 function margin(a,b){let [X,Z]=world(...uv(a,b)),best=1e6;for(let [p,q,u,v,h] of edges){let r=X-p,s=Z-q,k=Math.max(0,Math.min(1,(r*u+s*v)*h));best=Math.min(best,(r-u*k)**2+(s-v*k)**2)}return Math.sqrt(best)}
 const cache=new Map()
 function edge(a){if(cache.has(a))return cache.get(a);let b=0;for(let k=0;k<20;k++){let step=margin(a,b)-9.43;if(step<.002||b>35)break;b+=step}cache.set(a,b);return b}
 function point(a,b,h,turn=false){let [u,v]=turn?[a,b]:uv(a,b),[X,Z]=world(u,v);return [u,height(X,Z)-base+h,v]}
 const seam='#998c80',rim='#ddcebb',slab='#c7b6a4',drive='#c2aa95'
 function band(col,A,B,D,E,skirt=false){g.color(col).quad(A,B,D,E);if(skirt){let lower=([a,h,b])=>[a,h-.29,b];g.color('#907d69').quad(A,E,lower(E),lower(A)).quad(B,D,lower(D),lower(B))}}
 // A scored concrete sidewalk and rolled curb. The curb dips through the whole mouth.
 let width=parr?20:estate?7:13,rows=[]
 for(let j=-width*2;j<=width*2;j++)rows.push(j*.5)
 for(let i=-width+2;i<width;i+=2)rows.push(i+.032)
 rows.sort((a,b)=>a-b)
 function strip(a,k){let gap=Math.abs(a-dx)-half,dip=Math.min(1,Math.max(0,(gap-.1)/1.26)),h=.045+dip*.087
 let [off,y]=[[2.56,.104],[.48,.097],[.44,.09],[.3,h],[.09,h],[0,.036],[-.17,.025],[-.17,-.13]][k];if(Math.abs(a-dx)<half+1.6)y-=.041*(1-dip)*(1-off/2.56);return point(a,edge(a)-off,y)}
 for(let j=1;j<rows.length;j++){let a=rows[j-1],b=rows[j];if(Math.max(edge(a),edge(b))>29||Math.abs(edge(a)-edge(b))>2)continue
 for(let k=0;k<7;k++)band(b-a<.04?seam:[Math.abs((a+b)/2-dx)<half+.45?drive:slab,seam,rim,rim,'#baa893','#938a80',seam][k],strip(a,k),strip(b,k),strip(b,k+1),strip(a,k+1))}
 function pave(mid,w,start,walk){let n=Math.max(2,Math.ceil((edge(mid)-2.56-start)/(walk?1.55:2.35))),r=[0];for(let i=1;i<n;i++)r.push(i/n-.012/n,i/n);r.push(1)
 let cols=walk?[-1,0,1]:[-1,-.66,-.33,-.005,.005,.33,.66,1]
 function pt(f,u){let a=mid+u*(w+(walk?0:.42)*Math.pow(f,6)),end=Math.min(30,edge(a)-2.56),b=start+(end-start)*f
 if(modern){let [X,Z]=uv(a,end),p=1-f;return point(a*p*p+2*f*p*a+X*f*f,start*p*p+2*f*p*(pivot-a*.64)+Z*f*f,.104,true)}
 return point(a,b,.104)}
 for(let i=1;i<r.length;i++)for(let j=1;j<cols.length;j++){let a=cols[j-1],b=cols[j],s=r[i-1],q=r[i];band(q-s<.03/n||b-a<.02?seam:walk?rim:drive,pt(s,a),pt(s,b),pt(q,b),pt(q,a),j===1||j===cols.length-1)}}
 pave(dx,half,parr?-5.75:estate?-5.95:6.55,false)
 if(!estate)pave(0,parr?1:.87,parr?-5.1:6.65,true)
})}
