export const schema='u8',local=true,attributes={tone:'float32'}
export const shader=`struct VertexOutput{at:vec3f,p:vec3f,t:f32}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{return VertexOutput(toWorld(v.at,k),v.at,v.tone);}
fn fragment(c:VertexOutput)->vec4f{let cell=vec3u((c.p+2.)*890.);let h=hash(cell.x+cell.z*4096u,cell.y).x;let band=step(.35,dot(c.normal,normalize(vec3f(-.6,.8,.1))));var col=vec3f(.003,.003,.004)+vec3f(.008*band+.006*h*h);if c.t>.5{col=vec3f(.99,.84,.52);}if c.t>1.5{col=vec3f(.99,.64,.012);}if c.t>2.5{col=vec3f(.96,.086,.014);}if c.t>3.5{col=vec3f(.26,.094,.017);}return vec4f(col*(.82+.18*h),1.);}`
export function mesh(m,l,t){let i=t.wallInk,s=i%2?1:-1,seed=17,R=()=> (seed=seed*16807%2147483647)/2147483647
function tri(a,b,c,k=0){for(let p of [a,b,c])m.vertex(...p,k)}
function stroke(a,b,w,d=0,k=0){let [x,y,z]=a,X=b[0]-x,Y=b[1]-y,L=Math.hypot(X,Y)||1,u=-Y/L,v=X/L;function ring([x,y,z],r){return [[x+r*u,y+r*v,z],[x,y,z-r*.72],[x-r*u,y-r*v,z],[x,y,z+r*.72]]}let A=ring(a,w),B=ring(b,d);for(let n=0;n<4;n++){let j=(n+1)%4;tri(A[n],A[j],B[n],k);tri(A[j],B[j],B[n],k);tri(a,A[j],A[n],k);tri(b,B[n],B[j],k)}}
function brush(a,b,w,d=0,k=0){stroke(a,b,w,d,k);for(let n=0;n<11;n++){let f=R()*2-1,r=R()*.24-.09;stroke([a[0]+w*f,a[1]+R()*.023,a[2]+R()*w*.6],[b[0]+d*f+(b[0]-a[0])*r+(R()-.5)*.031,b[1]+(b[1]-a[1])*r,b[2]+R()*d],.003+.009*R(),0,k)}}
if(i===1){brush([0,-.07,0],[0,.5,0],.15,.267);brush([0,.38,0],[0,.75,-.08],.105,.054);for(let a of [-1,1]){brush([0,.467,0],[a*.34,.5,0],.113,.062);brush([a*.26,.51,0],[a*.32,.59,0],.044);stroke([a*.14,.563,-.117],[0,.462,-.203],.012,0,1)}for(let a of [-1,1]){tri([-.16,.384,.109*a],[.158,.207,.111*a],[.019,.24,.176*a],1);tri([-.151,.129,.094*a],[.14,.057,.1*a],[-.015,.078,.14*a],1);stroke([.021,.262,.16*a],[.034,.176,.154*a],.005,0,1)}}
else if(i===2){brush([0,-.072,-.025],[0,.117,0],.092,.141);brush([0,.082,0],[.044,.29,0],.182,.004);for(let a of [-1,1])brush([0,.16,0],[a*.347,.04,.019],.093,0);brush([.04,.27,0],[.082,.416,0],.019,0,4);stroke([0,.002,-.079],[0,-.048,-.168],.049);for(let n=-4;n<=4;n++){let x=n*.019,z=-.139+5*x*x;stroke([x,-.046,z],[x+.008,-.093+R()*.012,z-.009],.011,.006,1)}for(let a of [-1,1])for(let n=0;n<3;n++)stroke([a*.115,-.075-n*.018,-.11],[a*(.161+.02*R()),-.05-.039*n,-.1],.008,0,3)}
else if(i===3){brush([0,.005,0],[0,-.079,-.109],.06,.081);for(let n=-4;n<=4;n++){let x=n*.019,z=-.118+4*x*x;stroke([x,-.073,z],[x-.003,-.024-R()*.01,z],.011,.004,1)}}
else if(i===4){for(let n=0;n<7;n++){let a=[0,0,0];for(let j=1;j<=9;j++){let r=j*.25,b=[-(.09+n*.012)*Math.sin(r),.131*(1-Math.cos(r)),.018*j];stroke(a,b,.015-j*.001,.014-j*.001,n%3?2:0);a=b}}}
else if(i===5)stroke([-.026,0,0],[.019,.004,0],.004,0,4)
else if(i<10){let arm=i<8;brush([0,.032,0],[0,-.42,0],arm?.078:.056,arm?.05:.032);stroke([s*.013,-.064,-.052],[s*.025,-.346,-.034],.005,0,1)}
else if(i<12){brush([0,.01,0],[0,-.114,0],.035,.049);stroke([0,-.048,0],[-s*.084,-.154,-.071],.017)}
else if(i<16){let x=i<14?.033:.065;stroke([0,.009,0],[x*s,-.121,0],.017,.009);brush([x*s,-.12,0],[s*(x-.046),-.217,.004],.01)}
else if(i===16)brush([0,.062,0],[0,-.27,0],.164,.19)
else if(i===17)brush([0,0,0],[-.077,-.74,0],.043)
else if(i<20)brush([0,.099,0],[0,-.522,0],.103,.069)
else if(i===20){brush([0,0,0],[0,-.46,0],.06,.04);brush([0,-.438,.07],[.036,-.486,-.22],.074,.016)}
else if(i===21){stroke([0,.02,0],[0,-.506,0],.052,.016);brush([0,-.026,0],[0,-.111,0],.069,.034);stroke([0,-.411,0],[0,-.44,0],.032,.021)}
else if(i<24){for(let n=0;n<23;n++){let r=n*.132+.15;brush([s*.155*Math.sin(r),0,.11*Math.cos(r)],[s*(.28+R()*.081)*Math.sin(r),-.45-R()*.39,.195*Math.cos(r)],.078)}}else stroke([0,0,0],[.04,.17,0],.031)}