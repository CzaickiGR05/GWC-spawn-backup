import {bodies} from 'lib/bodies'
export function strap(d,b,back=false){
 const R=b?.avatar&&bodies.rest(b);if(!R)return false
 const i=R.rig.bones.leftLowerArm,w=R.rig.bones.leftHand,c=R.rig.bones.chest
 const S=R.tall?[b.size.y,b.size.y,b.size.y]:[b.size.x,b.size.y,b.size.z]
 if(back){let a=R.place(c);d.at=[b,0,.36-a[1]*S[1],.225-a[2]*S[2]];d.rotation=[0,Math.PI,0];d.bone=c;return true}
 let A=R.place(i),v=R.place(w).map((x,j)=>(x-A[j])*S[j]),l=Math.hypot(...v),[x,y,z]=v.map(q=>q/l),k=Math.hypot(x,y)||1
 // face outward along the radial edge of the forearm. strap spacing runs from elbow to palm
 d.at=[b,x*l*.63+.119*y/k,y*l*.63-.119*x/k,z*l*.63];d.rotation=[Math.asin(-x/k),Math.PI/2,Math.atan2(-k,-z)];d.bone=i;return true
}
