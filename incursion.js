// Same weighted surface coordinates as Parker's joints. Raised ribbons follow each bend.
export function defense(grid){
 return {pattern(rows,material,ribs){let j=rows[0][4]
 if(j===0)return [ (y,s,c)=>y>1.026+.33*Math.abs(s)?10:0,20]
 if(j===2)return [()=>10,16]
 if(j<9)return [y=>y<.023?7:0,0]
 if(j>=15)return [(y,s,c)=>Math.abs(s)>.86||y<.7?6:10,0]
 return [(y,s,c)=>y>1.359+.035*c||y<1.003+.019*c?(y<.841&&Math.abs(s)>.78?6:10):0,10]
 },trim(body,face){
 for(let side of [-1,1]){
 for(let [size,depth,tag] of [[1,.0035,3],[.93,.005,6],[.845,.006,3],[.705,.007,5]])grid(38,14,(u,v)=>{
 let t=.5+(u-.5)*size,H=Math.sin(Math.PI*u)**.77
 return face(side*(.094+1.051*t),4.48+.45*t+1.66*t*t+H*size*(v*1.74-.88),depth+.004*H*Math.sin(Math.PI*v),tag)})
 for(let back of [0,1]){
 function paint(x,y,d){return body(back*Math.PI+x*side,y,d,3)}
 for(let [h,a,b] of [[9.83,.104,.37],[8.75,.167,.84]])grid(12,15,(u,v)=>paint(a*u*Math.sin(Math.PI*v)**.57,h+(v-.5)*2*b,.004+.004*(1-u*u)))
 for(let path of [[[.05,9.38],[.25,10.41],[.53,11.46],[.69,12.8]],[[.06,9.28],[.45,9.95],[.83,10.74],[.93,12.15]],[[.06,9.22],[.41,9.04],[.82,8.52],[1.03,6.83]],[[.04,9.17],[.26,8.78],[.5,7.94],[.61,5.75]]]){
 for(let j=0;j<3;j++)grid(9,4,(u,v)=>{let [a,b]=path[j],[c,d]=path[j+1],r=(v*2-1)*[.024,.037,.039,.001][j]*(j===2?1-u:1),theta=Math.atan2((d-b)*.2,c-a);return paint(a+(c-a)*u-r*Math.sin(theta),b+(d-b)*u+5*r*Math.cos(theta),.004+.0016*Math.sin(Math.PI*v))})
 }
 }
 }
 }}
}
export const alloy=`
 if(spiderBody_cut(c.thing)==96.){
 let p=c.cloth.xyz;
 let uv=vec2f(p.x+.49*p.z,p.y-.41*p.z)*vec2f(344.,397.);
 let fade=1.-smoothstep(.3,1.25,length(fwidth(uv)));
 let f=fract(uv+vec2f(.5*floor(uv.y),0.))-.5;
 let edge=max(abs(f.x),dot(abs(f),vec2f(.5,.866)));
 let seam=smoothstep(.36,.48,edge)*fade;
 if(tag==5.){let r=reflect(-eye,n);let glint=pow(max(0.,dot(r,normalize(vec3f(.42,.74,-.53)))),14.);return Lit(vec3f(.41,.49,.58),c.at,n,.105,.84,vec3f(.065,.095,.126)*(.78+.36*r.y+glint));}
 if(tag==3.){return Lit(vec3f(.009,.008,.012),c.at,n,select(.52,.17,p.y>1.54),.52,vec3f(.002));}
 if(tag==6.||tag==22.||tag==7.){return Lit(select(vec3f(.048,.045,.057),vec3f(.01),tag==7.),c.at,n,.31,.76,vec3f(.003));}
 var scarlet=tag==10.;
 if(p.y>.99&&p.y<1.36&&abs(p.x)<.181&&abs(p.z)>.056){scarlet=p.y>1.022+1.85*abs(p.x)&& (tag==10.||abs(p.x)<.143);}
 let base=select(vec3f(.018,.053,.124),vec3f(.57,.014,.026),scarlet);
 n=normalize(n+vec3f(f,0.)*.24*fade);
 return Lit(base*(1.-.32*seam),c.at,n,.247+.13*seam,.69,base*.095+vec3f(.03,.04,.065)*rim);
 }`
