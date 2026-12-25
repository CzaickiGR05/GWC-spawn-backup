export const schema={slot:"u8",joint:'vec3f',tip:'vec3f',side:'f32',leg:'bool'},local=true,bounds=45,pointerEvents='none'
export const attributes={jackSleeve:'float32x4'}
export const shader=`struct VertexOutput{at:vec3f,n:vec3f,cut:vec4f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
let b=vec3f(radLimb_joint_x(k),radLimb_joint_y(k),radLimb_joint_z(k));let d=vec3f(radLimb_tip_x(k),radLimb_tip_y(k),radLimb_tip_z(k))-b;
let t=v.jackSleeve.x;let w=smoothstep(.71,1.29,t);let axis=normalize(mix(normalize(b),normalize(d),w));let r=normalize(cross(axis,select(vec3f(0,0,-1),vec3f(1,0,0),abs(axis.z)>.97)));let f=cross(axis,r);
let q=t-1.;let center=b+b*min(q,0.)+d*max(0.,q)+(d-b)*pow(max(0.,.19-abs(q)),2.)/.76;
let leg=radLimb_leg(k)>.5;let slot=radLimb_slot(k);let edge=select(.73,.55,leg)-.049*v.jackSleeve.y*radLimb_side(k)+.04*v.jackSleeve.z;
return VertexOutput(toWorld(center+r*v.at.x+f*v.at.z,k),rotate(normalize(r*v.jackSleeve.y+f*v.jackSleeve.z-axis*v.jackSleeve.w),k),vec4f(t-edge,select(-2.,t-.08+.17*v.jackSleeve.y*radLimb_side(k),leg),t,slot));}
fn fragment(c:VertexOutput)->Lit{let n=normalize(c.n);let rim=pow(1.-abs(dot(normalize(camera.at-c.at),n)),3.);let black=c.cut.x>0.||c.cut.y<0.&&c.cut.y> -1.;var col=select(vec3f(.51,.007,.008),vec3f(.004,.004,.006),black);let s=round(c.cut.w);let arm=c.cut.y< -1.;let t=c.cut.z;let skin=vec3f(1.,.51,.32);let white=vec3f(.89,.815,.68);let jet=vec3f(.004,.004,.006);let grey=vec3f(.23,.205,.24);let fleck=fract(sin(dot(floor(c.at*440.),vec3f(54.,212.,321.)))*237.);
if(s==2.){col=select(white,vec3f(.35,.003,.022)*(1.+.85*step(.93,fleck)),select(c.cut.x>.13,t>.39,arm));}
if(s==3.||s==8.){col=select(select(vec3f(.053,.04,.06),grey,arm||c.cut.y<0.),jet,select(c.cut.x>0.,t>.46,arm));}
if(s==4.||s==6.){col=select(skin,white,select(t<.85,select(t<1.88,t<.09,s==4.),arm));}
if(s==5.||s==7.){col=select(vec3f(.012,.012,.016),jet,arm);if(arm&&s==5.){col=select(white,skin,t>.48);}if(!arm&&s==5.&&t>1.84){col=skin;}}
col=vec3f(.012,.067,.47);if(arm&&t>1.81){col=vec3f(.98,.62,.016);}if(!arm&&t>1.24+.12*c.cut.x-t){col=vec3f(.009,.034,.27);}return Lit(col,c.at,n,select(.63,.44,black),0.,col*.044+rim*vec3f(.02,.022,.03));}`
export function mesh(m,lod,o){let leg=o.radLimb.leg,a=leg?[[ -.21,.006],[-.14,.071],[0,.108],[.17,.112],[.43,.099],[.75,.074],[.96,.058],[1.08,.056],[1.28,.067],[1.43,.066],[1.72,.043],[1.93,.032],[2.04,.031]]:[[-.155,.004],[-.11,.035],[0,.055],[.16,.055],[.38,.048],[.66,.043],[.96,.034],[1.12,.038],[1.27,.042],[1.54,.036],[1.86,.024],[2.045,.022]];function point(i,u,j){let [t,r]=a[i], [T,R]=a[i+1],p=a[Math.max(0,i-1)],q=a[Math.min(i+2,a.length-1)],l=(R-p[1])/(T-p[0]),h=(q[1]-r)/(q[0]-t),k=(R-r)/(T-t),A=l+h-2*k,B=3*k-2*l-h,x=Math.sin(j*Math.PI/16),z=Math.cos(j*Math.PI/16),w=r+(T-t)*u*(l+u*(B+A*u));if(!leg&&o.radLimb.slot===6&&t+u*(T-t)<1.89)w=w*1.14+.014;if(!leg&&o.radLimb.slot===5&&t+u*(T-t)<.48)w+=.009;w*=leg?1.04:1.45;return [w*x,0,w*z*(leg?1.1:1),t+(T-t)*u,x,z,(l+2*B*u+3*A*u*u)/(leg?.4:.285)]}for(let i=0;i<a.length-1;i++)for(let j=0;j<32;j++)for(let u=0;u<4;u++)for(let [x,y] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])m.vertex(...point(i,(u+x)/4,j+y))}
