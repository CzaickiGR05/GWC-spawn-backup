const {abs,cos,sin,PI,max,min}=Math,T=2*PI
export function cloth5(k,b,rows,r){let head=b===2,body=b===0,arm=b===9||b===12,leg=b===3||b===6,foot=b===5||b===8,S=b===3||b===9?1:-1
for(let p of rows){let y=p[0],d=k===48?(body&&y<1.45||leg&&y>.1||arm&&y>1.23?.019+.007*cos(70*y):0):[42,43,45,46,47,50].includes(k)?body&&y>1.22&&y<1.45||arm&&y>1.22||leg&&y>.55?.008:0:0;if(p[1]>.03){p[1]+=d;p[2]+=d}}
function color(y,s,z){let x=abs(s),o=s*S
if(k===41)return head?10:body&&y<.994||leg&&y>.812?14:7
if(k===48)return head?6:arm?y>1.24?10:y<.91?9:7:leg?11:body?y<.98?6:10:7
if(k===42)return 6
if(k===43)return head||body&&(y>1.32||x>.24&&x<.43&&z>0)||arm&&(y>1.34||o>.5&&y>1.12||y<.908&&y>.81)||leg&&o>.54&&y>.568||foot&&o>.38?10:11
if(k===45)return 6
if(k===46)return b>=15||arm&&(y<1.08||o>.22+.36*sin(20*y))||body&&x>.66+abs(y-1)*2.9||leg&&o>.68+(.95-y)*2?6:9
if(head)return 10
if(leg)return k===44?11:k===47?y<.43?10:y<.558||o>.78&&y<.81?6:11:y<.34+.028*z?10:11
if(foot)return k===44?y<.02?6:x>.58?y<.04?9:10:11:k===47&&y<.026?6:10
if(arm)return k===47&&(abs(y-1.339)<.023||abs(y-1)<.02)?6:y<1.01||y>1.364||o>.53?10:11
if(body){if(k===44&&y<.985+.082*x)return 11;if(k===47&&abs(x-.69)<.092&&y>1.11&&y<1.42)return 6;return y<.966?11:y<1.023+(k===44?.11*x:0)||y>1.397||z>0&&x<.34+max(0,y-1.15)*2.2?10:11}
return k===47?11:10}
return [color,[42,43,45,46,48].includes(k)||k===41&&!head?0:Math.round(r*(k===50?1.43:k===49?1.07:.81))]}
export function gear5(k,G,B,H,A,C){let bag=k===48,ock=k===42,v=k===43,org=k===45||k===46,comic=k>=49
function ring(j,x,y,w,d,h,t){G(32,6,(u,f)=>[x+w*sin(T*u)*(1+.045*sin(PI*f)),y+h*(f-.5),-d*cos(T*u),j,t])}
if(k===41)G(64,5,(u,f)=>B(T*u,2.6+.43*f,.005,15))
if(bag){
// Folded kraft shell with gusseted sides and uneven lower edge
for(let j=0;j<4;j++)G(16,14,(u,f)=>{let a=j*PI/2,x=(2*u-1)*(.156-.018*f),z=-.156+.018*f+.011*sin(13*u+9*f)*sin(f*PI)*sin(u*PI);return [x*cos(a)-z*sin(a),1.525+.293*f+.009*sin(10*PI*u)*(1-f),.012+x*sin(a)+z*cos(a),2,18]})
G(4,4,(u,f)=>[(u-.5)*.276,1.818,.012+(f-.5)*.276,2,18]);A(0,1.414,.11,.167,.112,.087,10,1)
for(let back of [0,1])G(50,6,(u,f)=>B((back?PI:0)+(back?-1:1)*(u-.5)*3.15,4.66+8.25*u+1.12*(f-.5),.032,6))
A(.135,1.36,-.144,.069,.091,.041,6,1);for(let t of [19,6])A(-.067,1.176,t===19?-.167:-.18,t===19?.045:.028,t===19?.037:.021,.012,t,1)
}
for(let S of [-1,1]){let a=S>0?9:12,l=S>0?3:6,x=S*.204,z=S*.088
if(!bag){for(let j of [0,1])G(32,14,(u,f)=>{let d=j?(k===45?.98:k===50?.76:.72):1,q=(u-.5)*d+.5,w=k===50?1.54:org?1.34:1.13,h=v?1.04:k===49?1.43:k===50?3.79:org?2.51:2.15;return H(S*(.067+w*q),4.47+q*(org||v?1.83:1.26)+(f-.5)*h*d*sin(u*PI)**.72+(org?.126*sin(33*u)*f:0),.006+j*.006+.004*sin(PI*f)*sin(PI*u),j?ock||v?17:5:22)})}
if(k===41||bag){for(let i=0;i<5;i++)A(z+S*(i-2)*.018,.029,-.19+i*.006,.012,.02,.035-i*.003,7,l+2)
if(bag){A(S*.047,1.665,-.16,.036,.023,.013,6);A(S*.047,1.663,-.168,.023,.009,.01,9);A(S*.045,1.664,-.178,.008,.009,.004,22);C([[S*.015,1.673,-.179],[S*.08,1.7,-.179]],.006,18);ring(a,x,1.25,.085,.098,.026,19);ring(a,x,1.233,.081,.094,.012,16);ring(l+1,z,.149,.062,.074,.049,11);A(z+S*.077,.656,-.038,.039,.084,.064,11,l);A(z+S*.081,.706,-.043,.042,.022,.066,12,l);for(let i=0;i<5;i++)ring(a+1,x,.858+i*.012,.036+i*.001,.045,.011,9)}else{ring(a+1,x,.89,.037,.045,.032,6);A(x,.89,-.044,.024,.014,.012,19,a+1)}continue}
if(ock||v||k===47){A(x,1.398,0,.079,.084,.095,v||k===47?10:6,a);A(z,.51,-.059,.053,.078,.024,6,l+.5);for(let i=0;i<4;i++)A(x+S*.025,.778,(i-1.5)*.02,.01,.019,.011,6,a+2);for(let y of [.926,.978,1.019,.214,.305,.39,.62,.735]){let r=y>.9?y>.96?.052:.041:y>.6?.083:y>.3?.062:.046;ring(y>.9?a+1:y>.6?l:l+1,y>.9?x:z,y,r,r+.012,.009,22);if(ock)A(y>.9?x:z,y,-r-.013,.011,.002,.003,17,y>.9?a+1:y>.6?l:l+1)}
if(v){C([[x,1.455,-.071],[x+S*.05,1.36,-.077],[x+S*.028,1.18,-.069]],.005,17,a);C([[z-S*.026,.94,-.098],[z+S*.037,.83,-.124],[z+S*.066,.61,-.057],[z,.535,-.07]],.005,17,l)}}
if(k===44){ring(a+1,x,.889,.037,.046,.024,6);C([[x+S*.04,1.031,-.041],[x, .964,-.061],[x,.914,-.047]],.012,9,a+1);A(x+S*.029,.813,0,.011,.045,.041,9,a+2)}
if(k===49)G(27,23,(u,f)=>[S*(.147+.077*u),1.39-f*(.259-.071*u-.057*sin(PI*u)),.021*sin(PI*u),29,31])
for(let back of [0,1]){let t=ock||v?17:k===44||k===45?9:comic&&back?10:22,F=(x,y,e)=>B(back*PI+S*x,y,e,t),big=!comic,wide=org?.157:v?.087:big?.106:.072
G(16,36,(u,f)=>F(wide*u*sin(f*PI)**.55*(.84+.16*cos(10*f)),comic?8.9+1.81*f:v?8.16+2.8*f:org?5.64+5.55*f:7.15+3.97*f,.009))
let legs=comic?[[.22,10.42,.31,11.33],[.33,10.09,.46,10.78],[.32,9.61,.41,8.73],[.23,9.32,.24,8.19]]:k===45?[[.63,11.12,1.56,11.78],[.68,10.36,1.44,9.94],[.61,9.42,1.43,7.9],[.43,8.51,1.2,5.22]]:[[.51,11.39,1.23,10.65],[.54,10.71,1.12,9.38],[.72,9.48,.47,ock?3.39:5.13],[.399,8.94,.265,ock?2.94:5.65]]
for(let [i,[m,n,r,h]] of legs.entries()){let points=[[.022,10.32-i*.185],[m,n],[r,h]];if(v&&i===2)points.push([1.38,6.61]);for(let j=0;j<points.length-1;j++){let [a,b]=points[j],[c,d]=points[j+1],len=Math.hypot(c-a,(d-b)*.219);G(24,5,(u,f)=>{let w=(f-.5)*(comic?.036:v?.056:org?.143:.095)*(1-(j&&!v?.98*u:0)),o=org?.019*sin(u*19+i):0;return F(a+(c-a)*u+w*(d-b)*.219/len+o,b+(d-b)*u-w*(c-a)/(.219*len),.008)})}}}
}}
export const fifthFinish=`
fn fifth(c:VertexOutput,n:vec3f,eye:vec3f,tag:f32,k:f32,style:f32)->Lit{
 let p=c.cloth.xyz;let edge=abs(dot(n,eye));let rim=pow(1.-edge,3.);let l=dot(n*sign(dot(n,eye)),normalize(eye*.71+vec3f(.51,.69,.11)));let q=c.pixel.xy;
 let uv=vec2f(p.x+p.z*.61,p.y-p.z*.21);let grain=sin(uv.x*1610.)*cos(uv.y*1802.);let wave=sin(uv.x*137.+p.y*53.+3.*sin(uv.y*92.));
 var col=vec3f(.008,.011,.019);var rough=.49;var metal=.05;
 switch i32(tag){case 7:{col=vec3f(.68,.35,.213)*(.97+.022*grain);let x=abs(p.x);if(p.y>1.05&&p.y<1.41&&p.z<-.09&&x<.17){col*=1.-.18*exp(-x*110.)-.13*exp(-abs(p.y-1.253-x*.16)*144.)-.1*max(0.,cos(p.y*80.))*(1.-smoothstep(1.19,1.26,p.y));}}
 case 9,5,31:{col=vec3f(.944,.965,1.);}
 case 10:{col=vec3f(.68,.012,.021);}
 case 11:{col=vec3f(.018,.104,.422);}
 case 12:{col=vec3f(.07,.47,.92);}
 case 16:{col=vec3f(.58,1.,.05);}
 case 18:{col=vec3f(.58,.308,.099);}
 case 19:{col=vec3f(.62,.71,.83);metal=.7;}
 case 14:{let g=uv*24.;let a=fract(g+vec2f(.5*floor(g.y),0.))-.5;col=vec3f(.115,.109,.115)*(.9+.1*grain);if(length(a*vec2f(1.19,1.))<.306){col=vec3f(.27,.008,.013);if(length(vec2f(abs(a.x)-.111,a.y-.37*abs(a.x)))<.071){col=vec3f(.93);}}}
 case 15:{col=mix(vec3f(.031),vec3f(.48),waistPrint(vec2f(.5-p.x/.244,.5-(p.y-.99)/.028)).a);}
 default:{} }
 if(style>=8.){
 if(style==8.){if(tag==11.){col=vec3f(.012,.32,.825);}if(tag==10.&&p.z<-.091&&k==48.){col=mix(col,vec3f(.7,1.,.094),collegeSeal(vec2f(.5-p.x/.252,.5-(p.y-1.299)/.252)).a);}let brush=sin((p.x+p.y*.53)*391.+4.*wave);let lit=floor(clamp(l*.6+.6+.052*brush,0.,1.)*4.)*.232;col*=vec3f(.28,.245,.43)+lit;if(edge<.27&&n.y>-.2){col+=vec3f(.75,.86,.97);}}
 else{if(tag==11.){col=select(vec3f(.001,.002,.005),select(vec3f(.137,.51,1.),vec3f(.012,.169,.72),style==9.),l>.64||edge<.32&&l>.08);if(style==10.&&l>.12&&l<.64){col=vec3f(.005,.036,.186);}}if(l<-.07){col*=.018;}if(style==10.&&l<.47){let h=fract((q.x+.59*q.y)*.223+wave*.14);let j=fract((q.y-.52*q.x)*.225);if(h<.24||j<.21&&l<.22){col*=.047;}}}
 if(edge<.137||tag==22.){col=vec3f(.001,.002,.004);}if(tag==5.||tag==31.){col=vec3f(1.);}return Lit(vec3f(0.),c.at,eye,1.,0.,col);}
 if(tag==17.){let glow=select(vec3f(3.6,2.77,.14),vec3f(.021,2.24,3.),k==43.);return Lit(glow*.28,c.at,n,.22,.16,glow);}
 var normal=n;var shine=vec3f(0.);
 if(k==42.||k==43.){rough=.263;metal=.69;if(tag==6.){col=vec3f(.022,.026,.038);}if(tag==11.){col=vec3f(.044,.083,.117);}if(tag==10.){col=vec3f(.43,.023,.034);}let seam=fract(12.*p.y+abs(p.x)*4.+.16*step(.12,abs(p.x)));if(seam<.034){col*=.12;}if(seam>.966){col*=1.92;}shine=vec3f(.092,.108,.136)*rim;}
 if(k==45.||k==46.){let fiber=sin(uv.x*430.+9.*wave+sin(uv.x*73.)*8.);normal=normalize(n+vec3f(.087*wave,.044*fiber,.037*grain));rough=.187+.042*fiber;metal=.21;col*=.87+.082*fiber+.092*wave;let r=reflect(-eye,normal);shine=vec3f(.56,.71,.91)*(.137*rim+.21*pow(max(0.,r.y),14.)+.087*pow(max(0.,1.-abs(r.x+.34)),16.));}
 if(k==44.){col*=1.+.082*grain;if(tag==9.){metal=.26;rough=.29;}}
 if(tag==5.){shine+=vec3f(.21);rough=.18;}
 return Lit(col,c.at,normal,rough,metal,shine+col*.061);
}`
