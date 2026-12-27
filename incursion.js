// All relief uses the underlying loft's skin coordinates, including the twist weights.
const {PI,sin,cos,abs,sqrt,exp}=Math, tau=2*PI
export function defense(grid){return {
 shapeRows(r,x){let j=r[0][4];if(j===9||j===12){r[12][4]=j+1.35;r[3][1]=.073;r[5][2]=.074;r[9][1]=.051}
 if(j===0){r[4][1]=.137;r[5][1]=.145;r[10][2]=.137;r[11][2]=.123}
 },
 pattern(rows,m,r,x){let j=rows[0][4],S=Math.sign(x)
 return [j===0?()=>1:j===2?()=>10:j<9?()=>0:j>=15?(y,s)=>s*S<-.04?8:0:(y,s)=>y>1.25?11:y<.854&&s*S<-.12?8:0,0]},
 detail(rows,P,x){let j=rows[0][4],S=Math.sign(x)
 if(j===5||j===8){let edge=[[0,.0002],[.19,.003],[.72,.0032],[1.18,.001],[1.25,-.001]]
 for(let i=1;i<edge.length;i++)grid(56,2,(u,v)=>{let [a,b]=edge[i-1],[c,d]=edge[i];return P(tau*u,a+(c-a)*v,b+(d-b)*v,7)})
 grid(56,6,(u,v)=>{let p=P(tau*u,0,0,7);p[0]=x+(p[0]-x)*v;p[2]=-.065+(p[2]+.065)*v;return p})}
 if(j!==9&&j!==12)return
 // Fluted cuff ends clear of the rotating wrist. Recessed joint beneath each bevel.
 for(let i=0;i<10;i++)grid(10,16,(u,v)=>{let a=tau*(i+.018+.964*u)/10,t=10.02+.28*cos(a)+(.13*cos(2*a))
 let w=Math.min(1,10*Math.min(u,1-u),18*Math.min(v,1-v));return P(a,t+(11.68-t)*v,-.0004+.0065*w+.0015*sin(PI*u)*w,4)})
 for(let k of [0,1])grid(80,6,(u,v)=>{let a=tau*u;return P(a,(k?11.6:10.09+.28*cos(a)+.13*cos(2*a))+.09*v,.004+.004*sin(PI*v),9)})
 grid(22,18,(u,v)=>P(S*(PI/2+(u-.5)*1.78*(.55+.45*sin(v*PI))),12.54+v*(1.55-.42*abs(2*u-1)),.0003+.004*sin(PI*u)**.35*sin(PI*v)**.35,4))
 for(let i=0;i<4;i++)grid(10,8,(u,v)=>P(S*(.79+.52*i+.45*u),13.65+v*.51,.0004+.004*sin(u*PI)*sin(v*PI),9))
 },
 trim(body,face){for(let S of [-1,1]){
 // swept upper edge and convex lower return; the rim wraps around the temple
 for(let [a,b,h,z,d,col] of [[.061,1.44,1,.0003,.006,3],[.082,1.395,.948,.005,.007,3],[.163,1.161,.652,.007,.011,5]])grid(48,18,(u,v)=>{
 let t=a+(b-a)*u,mid=4.6+.59*t+1.03*t*t,H=sin(PI*u)**.71*(1.52-.88*u)*h
 return face(S*t,mid+H*(v*2-1.13),z+d*(sin(PI*u)*sin(PI*v))**.52,col)})
 for(let B of [0,1]){
 let badge=(a,t,e)=>body(B*PI+S*a,t,e,B?4:3)
 for(let [t,w,l,d] of (B?[[10.26,.115,.55,.011],[9.12,.29,1.63,.023]]:[[10.22,.102,.46,.01],[8.78,.144,1.42,.015]]))grid(18,24,(u,v)=>badge(w*u*sin(PI*v)**(B?.46:.68)*(B?1:.66+.54*v),t+l*(2*v-1),.0007+d*sqrt(1-u*u)*sin(PI*v)**.5))
 let paths=B?[[[.045,10.12],[.33,11.16],[.72,11.49],[1.08,11.96]],[[.08,9.87],[.57,10.65],[.86,9.59],[1.09,8.32]],[[.2,9.43],[.61,9.77],[.8,8.72],[.94,6.4]],[[.16,8.79],[.47,8.86],[.56,7.54],[.49,6.02]]]:[[[.04,10.02],[.28,10.72],[.39,11.87],[.53,13.05]],[[.052,9.83],[.41,10.46],[.68,10.91],[.95,11.85]],[[.09,9.56],[.58,9.85],[.77,8.99],[.85,7.38]],[[.08,9.46],[.36,9.15],[.51,8.04],[.55,6.81]]]
 for(let path of paths)for(let j=0;j<3;j++)grid(12,8,(u,v)=>{let [x,y]=path[j],[X,Y]=path[j+1],angle=Math.atan2(.19*(Y-y),X-x),q=(2*v-1)*(B?.053:.034)*(j===2?1-u:.96),t=j===2?u:u*1.06;return badge(x+(X-x)*t-q*sin(angle),y+(Y-y)*t+5*q*cos(angle),.0008+.005*sin(v*PI)**.52*(j===2?1-u:1))})
 }
 }}
}}
export const alloy=`
 if(spiderBody_cut(c.thing)==96.){
 let p=c.cloth.xyz;
 let uv=vec2f(p.x+.49*p.z,p.y-.41*p.z)*vec2f(425.,498.);
 let fade=1.-smoothstep(.34,1.45,length(fwidth(uv)));
 let knit=sin(uv.x*6.283)*cos(uv.y*6.283)*fade;
 let chest=tag==1.;let hood=tag==10.;let cap=tag==11.;
 let edge=select(1.438-.27*abs(p.x),1.135+1.23*abs(p.x),p.z<0.);
 let hem=select(p.y-edge,p.y-1.307-.069*abs(p.z*12.)+.016*cos(38.*p.z),cap);
 let red=hood||((chest||cap)&&hem>0.);
 let theta=atan2(p.x+.000001,-p.z-.023);
 let polar=vec2f(theta*.091,p.y-1.656);
 let r=length(polar);
 let spokes=select(atan2(p.x+.00001,-p.z)*3.183,atan2(polar.y,polar.x)*2.546,hood);
 let radial=abs(fract(spokes+.5)-.5);
 let freq=select(.037,.025,hood);
 let ring=select(p.y-1.452,select(1.76-p.y,r,p.z<.01),hood)/freq+.18*sin(3.14159*fract(spokes));
 let dist=min(radial*select(.048,max(.017,.393*r),hood),abs(fract(ring+.5)-.5)*freq);
 let aa=clamp(length(fwidth(p))*.29,.00024,.005);
 let channel=1.-smoothstep(.0012-aa,.0012+aa,dist);
 let recess=dpdx(dist)*dpdx(c.at)+dpdy(dist)*dpdy(c.at);
 if(tag==5.){return Lit(vec3f(.88,.93,.99),c.at,n,.125,.32,vec3f(.18,.2,.23));}
 if(tag==3.){return Lit(vec3f(.004,.003,.007),c.at,n,.18,.32,vec3f(.0008));}
 if(tag==4.||tag==9.){return Lit(select(vec3f(.67,.008,.019),vec3f(.34,.006,.012),tag==9.),c.at,n,.23,.33,vec3f(.014,.001,.001));}
 if(tag==7.||tag==8.){return Lit(vec3f(.42,.006,.015),c.at,n,.62,0.,vec3f(.006,0.,0.));}
 var col=select(vec3f(.009,.007,.016),vec3f(.51,.008,.018),red);
 var rough=select(.36,.39,red);
 if(red){col=mix(col,vec3f(.008,.002,.005),channel);rough+=channel*.29;n=normalize(n-.24*channel*recess/max(.00000001,length(recess)));}
 n=normalize(n+vec3f(knit,-knit,.3*knit)*.09);
 return Lit(col*(1.+.16*knit),c.at,n,rough,.19,col*.04+select(vec3f(.029,.019,.056),vec3f(.04,.003,.006),red)*rim);
 }`
