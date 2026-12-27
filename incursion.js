// All relief uses the underlying loft's skin coordinates, including the twist weights.
const {PI,sin,cos,abs,sqrt,exp}=Math, tau=2*PI
export function defense(grid){return {
 shapeRows(r,x){let j=r[0][4];if(j===9||j===12){r[12][4]=j+1.35;r[3][1]=.073;r[5][2]=.074;r[9][1]=.051}
 if(j===2){r[1][1]=.036;r[2][1]=.055;r[3][1]=.069;r[4][1]=.081;r[5][1]=.086;r[6][1]=.088;r[7][1]=.082;r[4][2]=.097}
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
 // Tight nested gaskets, pointed tear duct, a rounded undercut under a swept outer corner.
 for(let [a,b,h,z,d,col] of [[.109,1.06,1,.001,.006,3],[.129,1.032,.948,.0035,.006,12],[.151,1.004,.877,.004,.009,5]])grid(52,24,(u,v)=>{
 let t=a+(b-a)*u,q=(t-.109)/.951,top=4.46+1.95*q-.58*q*q+.65*q**6
 let thickness=2.06*h*sin(PI*u)**.81*(.54+.75*u)
 return face(S*t,top-.92*(1-h)-(1-v)*thickness,z+d*(sin(PI*u)*sin(PI*v))**.62,col)})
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
 // Crown and jaw ribs fan out from a small raised oval at the nose bridge.
 let polar=vec2f(theta*.09,p.y-1.651);
 let r=length(polar);
 let spokes=atan2(p.x+.00001,-p.z)*2.54648;
 let radial=abs(fract(spokes+.5)-.5);
 let ring=(p.y-1.452)/.043+.13*sin(3.14159*fract(spokes));
 let suitDist=min(radial*.056,abs(fract(ring+.5)-.5)*.043);
 let a=abs(polar.x);
 let y=polar.y;
 let fan=a/(.018+abs(y)*.74);
 let upright=min(a,min(abs(fan-1.)*(.014+abs(y)*.6),abs(fan-2.)*(.01+abs(y)*.39)));
 let crossbar=abs(y)-.004-.39*a;
 let band=(abs(y)-.011+.006*abs(sin(fan*3.14159)))/.037;
 let inset=length(vec2f(a*.42,y))-.005;
 let frontDist=min(abs(inset),max(-inset,min(min(upright,abs(crossbar)),abs(fract(band+.5)-.5)*.037)));
 let rearDist=min(abs(fract(theta*2.54648+.5)-.5)*.035,abs(fract((p.y-1.651)*25.+.5)-.5)*.04);
 let dist=select(suitDist,select(rearDist,frontDist,a<.121),hood);
 let aa=clamp(length(fwidth(p))*.22,.00012,.003);
 let channel=1.-smoothstep(.00075-aa,.00075+aa,dist);
 let bevel=1.-smoothstep(.0001,.0024,dist);
 let recess=dpdx(dist)*dpdx(c.at)+dpdy(dist)*dpdy(c.at);
 if(red){n=normalize(n-.48*bevel*recess/max(.00000001,length(recess)));}
 let ray=reflect(-eye,n);
 let env=environment(ray);
 // Reflected rectangular strip lights in the fitting booth, in world space.
 let strips=pow(max(0.,dot(ray,normalize(vec3f(.72,.46,.52)))),21.)+pow(max(0.,dot(ray,normalize(vec3f(-.81,.44,.39)))),32.);
 let studio=select(0.,1.,camera.space==5.);
 let shine=vec3f(.84,.89,1.)*(.025+.45*strips)*studio+min(env,vec3f(2.))*.13;
 if(tag==5.){return Lit(vec3f(.003,.004,.008),c.at,n,.085,.87,shine*vec3f(.21,.27,.35)*smoothstep(-.35,.5,ray.y));}
 if(tag==12.){return Lit(vec3f(.028,.033,.046),c.at,n,.155,.75,shine*.22);}
 if(tag==3.){return Lit(vec3f(.004,.003,.007),c.at,n,.18,.38,shine*.049);}
 if(tag==4.||tag==9.){return Lit(select(vec3f(.42,.006,.018),vec3f(.23,.003,.008),tag==9.),c.at,n,.205,.59,shine*vec3f(.46,.11,.14));}
 if(tag==7.||tag==8.){return Lit(vec3f(.42,.006,.015),c.at,n,.62,0.,vec3f(.006,0.,0.));}
 let dark=vec3f(.009,.006,.014);
 let ruby=vec3f(.294,.006,.024)*(1.-.82*channel);
 let col=select(dark,ruby,red);
 let rough=select(.31,.245+channel*.19,red);
 n=normalize(n+vec3f(knit,-knit,.3*knit)*select(.064,.015,red));
 let coat=select(vec3f(.056,.038,.088),vec3f(.62,.19,.29)*(1.-.89*channel),red);
 return Lit(col*(1.+.062*knit),c.at,n,rough,select(.28,.63,red),col*.043+coat*(shine+rim*.18));
 }`
