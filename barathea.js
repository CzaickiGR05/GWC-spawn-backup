// Cut on a bent two-bone centreline. A blended elbow tangent preserves volume.
export const schema={joint:'vec3f',tip:'vec3f',leg:'bool',side:'f32'},local=true,pointerEvents='none',bounds=4
export const attributes={dart:'float32x4'}
export const shader=`struct VertexOutput{at:vec3f,n:vec3f,meas:vec4f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 let b=vec3f(barathea_joint_x(k),barathea_joint_y(k),barathea_joint_z(k));let d=vec3f(barathea_tip_x(k),barathea_tip_y(k),barathea_tip_z(k))-b;
 let t=v.dart.x;let h=t-1.;let m=smoothstep(-.23,.23,h);let a=normalize(mix(normalize(b),normalize(d),m));
 let u=normalize(vec3f(1,0,0)-a*a.x);let w=cross(a,u);
 let center=b+b*min(h,0.)+d*max(h,0.)+(d-b)*pow(max(0.,.17-abs(h)),2.)/.68;
 let leg=barathea_leg(k);let localR=u*v.at.x+w*v.at.z;
 return VertexOutput(toWorld(center+localR,k),rotate(normalize(u*v.dart.y+w*v.dart.z-a*v.dart.w),k),vec4f(t,v.dart.y*barathea_side(k),v.dart.z,leg));}
fn fragment(c:VertexOutput)->Lit{
 let t=c.meas.x;let u=c.meas.y;let v=c.meas.z;let leg=c.meas.w>.5;let stripe=u>.94&&abs(v)<.105;
 let weave=.027*sin(u*212.)*cos(t*880.)*clamp(1.5-distance(c.at,camera.at)*.36,0.,1.);
 var wool=vec3f(.69,.651,.579)*(.96+weave+.12*c.n.y-.057*c.n.x);var rough=.76;
 if(leg){wool=select(vec3f(.011,.012,.016),vec3f(.02,.024,.03),stripe)*(1.+weave*3.);rough=select(.64,.24,stripe);}
 else if(t>1.88){wool=vec3f(.96,.96,.93);}
 if(abs(t-select(1.875,1.96,leg))<.012){wool*=.76;}
 return Lit(wool,c.at,normalize(c.n),rough,0.,wool*.036);}`
export function mesh(m,lod,o){let leg=o.barathea.leg
 const rows=leg?[[-.14,.025],[0,.074],[.26,.079],[.56,.086],[.83,.078],[.95,.079],[1,.075],[1.05,.078],[1.31,.081],[1.61,.072],[1.84,.062],[1.91,.067],[1.96,.061],[2.02,.064],[2.045,.058],[2.046,0]]:[[-.213,.006],[-.19,.037],[-.124,.062],[0,.079],[.32,.075],[.67,.066],[.91,.059],[.96,.061],[.99,.058],[1.03,.062],[1.08,.058],[1.23,.061],[1.76,.052],[1.87,.052],[1.89,.05],[1.891,.042],[1.99,.042],[2,.035],[2.002,0]]
 let N=lod>1?16:36
 function v(i,j){let [t,r]=rows[i],A=rows[Math.max(i-1,0)],B=rows[Math.min(rows.length-1,i+1)],a=j*Math.PI*2/N,x=Math.sin(a),z=Math.cos(a),f=leg?.93:1,crease=leg?Math.pow(Math.abs(z),20)*.007:0;let fold=.0026*Math.sin(t*52+x*3)*Math.exp(-((t-1)**2)*31)
 m.vertex(x*(r+fold)*f,0,z*(r+fold+crease)*1.07,t,x/f,z/1.07,(B[1]-A[1])/(B[0]-A[0])/(leg?.435:.31))}
 for(let i=0;i<rows.length-1;i++)for(let j=0;j<N;j++){v(i,j);v(i+1,j);v(i+1,j+1);v(i,j);v(i+1,j+1);v(i,j+1)}
}
