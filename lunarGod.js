// Djehuty, herald of the drowned moon. One local assembly and one veil of light.
export function invoke(p,yaw){let a=p.at;for(let dusk of [false,true])spawn({...(dusk?{lunarVeil:0}:{lunarGod:0}),at:[a.space,a.x,a.y-.9,a.z],rotation:[0,yaw,0],passable:true,ends:time.now+2.85})}
export const schema='f32',local=true,bounds=24,pointerEvents='none',attributes={seal:'float32x3'}
export function step(dt){for(let t of having('lunarGod','ends'))t.lunarGod=2.85+time.now-t.ends;for(let t of having('lunarVeil','ends'))t.lunarVeil=2.85+time.now-t.ends}
export function mesh(m){
 const S=Math.sin,C=Math.cos;let joint=0
 function strip(rows,col){let last;for(let row of rows){if(last)for(let i=1;i<row.length;i++)for(let [x,y,z,w=0] of [last[i-1],last[i],row[i],row[i],row[i-1],last[i-1]])m.vertex(x,y,z,joint,col,w);last=row}}
 const list=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n,i))
 function shape(rows,col,n=18,axis=0){strip(rows.map(([x,y,z,r,h=r,w=0])=>list(n,t=>{let a=t*6.2831853,b=r*C(a),d=h*S(a);return axis?[x,y+b,z+d,w]:[x+b,y,z+d,w]})),col)}
 function oval(x,y,z,r,h,d,col,w=0){shape(list(9,t=>{let a=(t-.5)*Math.PI;return [x,y+h*S(a),z,r*C(a),d*C(a),w]}),col)}
 function band(y,r,d,h,col,tilt=0){strip(list(32,t=>{let a=t*6.283185;return [-1,1].map(s=>[r*C(a),y+tilt*C(a)+s*h-.08*S(a)**2,d*S(a)])}),col)}
 // funerary sail, split into independent folds
 for(let i=0;i<32;i++){let a=i*.19635;strip(list(16,t=>[-1,0,1].map(s=>{let u=a+s*.113;return [C(u)*(.48+.63*t*t+.06*(1-s*s)),2.72-t*(2.5+.35*S(i*14)),S(u)*(.38+.39*t*t+.05*(1-s*s)),t]})),i%4?1:2)}
 shape([[0,2.3,0,.51,.41],[0,2.91,0,.412,.32],[0,3.61,0,.75,.415],[0,4,0,.88,.41],[0,4.24,0,.32,.26],[0,4.68,0,.17]],0)
 for(let i=0;i<12;i++){let r=.46+.031*i;band(2.82+i*.099,r,.36+i*.009,.065,i%3?1:2,.135*S(i*.5))}
 for(let i=0;i<7;i++)band(2.45+i*.06,.555,.448,.032,i%3?3:4,.065)
 for(let i=0;i<7;i++)band(3.9+i*.063,.98-i*.098,.55-i*.04,.038,[4,3,0,4,0,3,4][i])
 oval(0,3.76,.521,.195,.195,.07,3);oval(0,3.76,.57,.132,.132,.061,5)
 // wind-carried temple streamers
 joint=4
 for(let i=0;i<10;i++){let k=i%2?1:-1;strip(list(42,t=>[-1,1].map(s=>[k*(.34+t*(2.1+i*.25)),4.05-t*(1.1+.18*i)+s*(1-t*.85)*(.046+i*.01)+.32*S(t*8+i),.18+t*(.55+.8*S(i)),t])),i%4?2:4)}
 // skull, beak seam, deep orbit, inset opal and orbital arch
 joint=1
 shape([[-.47,5.21,0,0],[-.39,5.21,0,.308],[-.16,5.2,0,.456,.428],[.13,5.215,0,.469,.39],[.39,5.22,0,.313,.298],[.55,5.19,0,.211,.24]],2,26,1)
 for(let s of [-1,1]){
 oval(.151,5.243,.348*s,.234,.222,.089,0);oval(.18,5.25,.429*s,.08,.067,.024,5)
 strip(list(28,t=>[.202,.27].map(r=>[.15+r*C(t*6.28),5.25+r*S(t*6.28),s*(.409-r*.13*C(t*6.28))])),2)
 oval(.41,5.285,.213*s,.111,.04,.039,0)
 }
 for(let s of [-1,1])shape(list(24,t=>{let r=.012+.194*(1-t)**1.5;return [.358+t*1.415,5.178-.98*t*t+s*r*.51,0,r*(s<0?.39:.62),r*1.15]}),2,16,1)
 shape(list(20,t=>[.39+t*1.36,5.17-.93*t*t,0,.017,.233*(1-t)**1.45]),0,8,1)
 // arms, wrapped bracers, fingers
 for(let s of [-1,1]){joint=s<0?2:5
 function arm(t,r){return [s*(.78+.94*t),3.97-1.32*t+.8*Math.max(0,t-.56),-.08-.53*t*t,r,r,t]}
 shape(list(15,t=>arm(t,.254-.13*t+.04*S(t*10))),1)
 for(let i=0;i<18;i++){let t=i/18,r=.277-.13*t+.04*S(t*10);shape([arm(t,r),arm(t+.047,r-.016)],i>12?3:i%2?1:2,12)}
 oval(s*.76,3.95,0,.35,.295,.33,1)
 oval(1.72*s,2.98,-.59,.207,.29,.18,1,1)
 for(let i=0;i<4;i++)oval(s*(1.75+(s>0?.069*i:0)),s>0?2.75:2.83+.099*i,-.692,s>0?.045:.167,s>0?.225:.05,.08,2,1)
 }
 joint=3
 function shaft(y,h,r,c){shape([[-1.72,y,-.59,r],[-1.72,y+h,-.59,r]],c,12)}
 shaft(0,4.57,.066,3);for(let i=0;i<20;i++)shaft(i*.225,.038,.08,4)
 shaft(4.31,.24,.116,4);shaft(0,.31,.086,5)
 for(let i=0;i<3;i++)strip(list(64,t=>[i/3,(i+1)/3].map(f=>{let a=(t-.5)*4.78,r=.897-.329*Math.sin(t*Math.PI)*f;return [-1.72+r*S(a),5.38-r*C(a),-.59+.09*Math.sin(f*Math.PI)]})),[5,3,4][i]);oval(-1.72,5.36,-.59,.178,.178,.178,5)
}
export const shader=`struct VertexOutput{at:vec3f, stamp:vec3f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 var o:VertexOutput;let t=lunarGod(k);let j=v.seal.x;let w=v.seal.z;var p=v.at;
 let lift=smoothstep(.41,1.22,t)*(1.-smoothstep(1.26,1.45,t));let hit=smoothstep(1.28,1.45,t)*(1.-smoothstep(1.5,2.24,t));let rise=1.-smoothstep(.03,.68,t);
 let lean=lift*.16-hit*.33;var dy=lean*smoothstep(2.,4.,p.y);
 if(j==1.){let a=.25-.47*lift+.22*hit;p=vec3f(p.x*cos(a)-p.z*sin(a),p.y+p.x*(.16*lift-.24*hit),p.z*cos(a)+p.x*sin(a));}
 if(j==2.||j==3.){let f=select(w,1.,j==3.);dy=mix(lean,1.41*lift,f);p.x-=f*.34*lift;p.z-=f*.3*hit;}
 if(j==4.||j==0.){p+=w*vec3f(.28*sin(8.*w-t*6.),.35*sin(w*11.-t*7.+p.x)+hit*.8,.44*cos(w*7.-t*4.));}
 if(j==5.){dy+=w*lift*.86;p.x+=w*.27*lift;}
 p.y+=dy-rise*4.2+smoothstep(2.1,2.85,t)*1.6;p.x-=1.43;p.z+=1.17;o.at=toWorld(p,k);o.stamp=vec3f(v.seal.y,t,p.y);return o;}
fn castShadow(c:VertexOutput)->bool{return false;}
fn keep(c:VertexOutput)->bool{let t=c.stamp.y;let f=fract(52.982*fract(dot(floor(c.pixel.xy),vec2f(.06711,.005837))));return f<(smoothstep(.03,.55,t)-smoothstep(2.,2.85,t))*smoothstep(-.1,1.6,c.stamp.z)*1.;}
fn fragment(c:VertexOutput)->vec4f{let i=c.stamp.x;let n=c.normal;let rim=pow(1.-abs(dot(n,normalize(camera.at-c.at))),2.);let l=.55+.45*dot(n,normalize(vec3f(.8,1.,.2)));var b=vec3f(.016,.035,.078);if(i>.5){b=vec3f(.33,.58,.81);}if(i>1.5){b=vec3f(1.64,1.61,1.46);}if(i>2.5){b=vec3f(.84,.39,.094);}if(i>3.5){b=vec3f(2.3,1.69,.79);}if(i>4.5){b=vec3f(6.,9.,13.);}return vec4f(b*l+vec3f(.44,.84,1.4)*(rim*1.5+.056+.062*sin(c.at.y*38.-c.stamp.y*9.)),1.);}`
