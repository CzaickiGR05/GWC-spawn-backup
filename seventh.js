const {sin,cos,abs,PI}=Math,T=2*PI
export function cloth7(k,b,R,r){let t=!b,h=b===2,l=b===3||b===6,a=b===9||b===12,f=b===5||b===8,S=b===9||b===3?1:-1
for(let p of R){let d=k===61&&(l&&p[0]>.5||a&&p[0]>.86||t&&p[0]<1.45)?.009:k===62&&p[1]>.04?.006:0;p[1]+=d;p[2]+=d;if(k===67&&h&&p[0]<1.63){p[0]-=(1.63-p[0])*.62;p[3]-=.022}}
function mat(y,s,c){let x=abs(s),o=s*S
switch(k){case 61:return h||t&&y>1&&c>.72?10:l&&y<.51?8:f?20:a&&y<.86||b>=15?7:11
case 62:return 19
case 63:case 64:case 65:return h?10:t?y>.974+.069*x&&y<1.057+.069*x||y>1.037&&(y>1.39||c>.89-(y-1.1)*1.64)?10:11:a?k===65&&y>1.14&&y<1.334&&o>.14?9:y<1.007||o>.56||y>1.37?10:11:l?k===65&&o>.44&&y>.77?9:y<.34?10:11:f&&k===65&&y<.028?9:10
case 66:return h||t&&y>1.215+.096*x||a&&y>1.342||l&&y<.39&&c>.29||f&&y>.04||b>=15&&![16,17,21,22].includes(b)?10:11
case 67:return h||t&&y>1.24||a&&y>1.36?10:8
case 68:return h||t&&y>1.38||a&&o>.18&&y>.91?21:6
case 69:if(t){let d=Math.min(.23*(x-.29),abs(y-1.344)-.041,abs(abs(y-1.344)-.181*x)-.021);return y<1.061?11:d<0?10:d<.021?9:11}return h||a&&y>1.36||b>=15&&y<.744?10:11
default:return h?10:24}}
return [mat,k===62||k===68?0:r]}
export function gear7(k,G,B,H,A,C){function cuff(j,x,y,w,d,h,t){G(32,6,(u,v)=>[x+w*sin(T*u),y+h*(v-.5),-d*cos(T*u),j,t])}
if(k===61){cuff(0,0,1,.163,.125,.048,20);A(0,1,-.126,.033,.026,.008,14,0);for(let i=0;i<24;i++)A(.091*sin(i*T/24),1.507,-.083*cos(i*T/24),.018,.03,.019,9,1.35);for(let i=0;i<7;i++){let [x,y,z,b]=B(0,4+i*1.26,.008,14);A(x,y,z,.008,.008,.008,14,b)}}
if(k===65)cuff(1,0,1.494,.09,.087,.047,11)
if(k===67){G(36,15,(u,v)=>H((u-.5)*2.3,1.94+1.26*(2*u-1)**2+(v-.5)*3.24*sin(PI*u)**.5,.008,22));for(let i=-8;i<=8;i++)for(let d of [-1,1])G(4,6,(u,v)=>H(.115*i+.057*(u*2-1)*(1-v),1.94+.012*i*i+d*(1.58-v*(.65+.34*cos(17*i)))*Math.sqrt(cos(i*.157)),.012,18))}
for(let S of [1,-1]){let x=.204*S,z=.088*S,a=S>0?9:12,l=S>0?3:6
let [w,h,slope]=({61:[.91,.94,.62],62:[1.18,.99,1.04],63:[.94,1.08,.36],64:[.97,2.37,2.07],65:[1.26,1.97,1.8],66:[1.39,3.1,1.64],67:[1.41,3.07,1.97],68:[1.26,1.72,2.15],70:[1.09,1.36,1.37]})[k]||[1.27,2.35,1.35];for(let j of [0,1])G(30,12,(u,v)=>{let d=j?k===62?.32:.719:1,q=.5+(u-.5)*d;return H(S*(.104+w*q),4.59+q*slope+(v-.5)*h*d*sin(PI*u)**(k===65||k===68?1.29:.71)+.35*q*q,.005+j*.005,j?k===68?16:5:22)})
if(k===61){A(S*.048,1.669,-.123,.009,.01,.006,20);A(S*.048,1.669,-.129,.005,.007,.003,22);cuff(l+1,z,.485,.059,.068,.033,11);A(z,.073,-.112,.025,.009,.026,14,l+2);cuff(a+1,x,.88,.044,.053,.054,11)}
if(k===62){A(x,1.398,0,.092,.089,.104,19,a);A(z,.516,-.049,.059,.087,.039,19,l+.44);for(let j=0;j<5;j++)G(26,7,(u,v)=>B(S*.89*u,3.34+j*.91+.66*u+.85*v,.012,19));C([[S*.08,1.673,-.079],[S*.06,1.604,-.102],[S*.03,1.588,-.128],[S*.022,1.608,-.132],[0,1.584,-.139]],.002,22);for(let i=0;i<2;i++)C([[S*.112,1.36,-.139],[S*.163,1.414,-.122],[S*(.19+i*.065),1.502,-.058],[S*(.16+i*.107),1.54,.009],[S*(.134+i*.09),1.531,.042]],.008,22,1,.0006)}
if(k===64)A(x-S*.033,.882,0,.014,.024,.033,6,a+1)
if(k===65){A(S*.026,1.494,-.086,.014,.01,.006,15,1);A(z,.034,-.184,.039,.018,.026,15,l+2);cuff(l,z,.605,.074,.087,.036,6);cuff(a+1,x,.951,.055,.061,.013,15);cuff(l+2,z,.043,.054,.131,.012,6)}
if(k>=65&&k<=68){cuff(a+1,x,.897,.044,.053,.084,6);for(let i=0;i<12;i++)A(x+.044*sin(i*T/12),.898,-.052*cos(i*T/12),.013,.043,.016,k===68?16:19,a+1)}
if(k===68){G(32,4,(u,v)=>[z+.052*sin(T*u),.218-.05*cos(T*u)+v*.029,.012-.059*cos(T*u),l+1,16]);C([[S*.014,1.65,-.136],[S*.063,1.621,-.105],[S*.09,1.685,-.065]],.003,16)}
if([62,67,68].includes(k))for(let i=0;i<4;i++){let y=.678+.012*abs(i-1),d=(i-1.5)*.021;C([[x,y+.016,d],[x,y,d],[x-S*.024,y-.029,d]],.011,k===62?19:22,(S>0?15:20)+i,.001)}
if(k>=69)continue
for(let back of [0,1]){if(k===61&&!back)continue;let small=k===63||k===64,scale=small?.3:1
for(let outer of k===68||k===61?[1,0]:[0]){function stamp(u,v){return B(PI*back+S*u*scale,9.74+(v-9.74)*scale,(outer?.017:.022)*(small?.18:1),outer?k===68?16:8:22)}
G(10,26,(u,v)=>stamp(u*(.145+.046*outer)*sin(PI*v)**.53,(k===62?4.5:7.5)+(k===62?8.4:4.65)*v));for(let i=0;i<4;i++){let P=[[0,10.2-i*.44],[.66,11.84-i*1.47],[i===3?.49:1.52,[13.3,12.52,7.3,4.85][i]]];for(let j=0;j<2;j++){let [x,y]=P[j],[X,Y]=P[j+1],L=Math.hypot(X-x,(Y-y)*.2);G(18,5,(u,v)=>{let d=(v-.5)*(.105+.071*outer)*(1-.79*j*u)/L;return stamp(x+(X-x)*u+d*(Y-y)*.2,y+(Y-y)*u-d*(X-x)*5)})}}}}}}
export const ink7=`
fn seventh(c:VertexOutput,n:vec3f,eye:vec3f,t:f32,k:f32,s:f32)->Lit{
 let p=c.cloth.xyz;let edge=abs(dot(n,eye));let L=dot(faceForward(n,-eye,n),normalize(.71*eye+vec3f(.64,.76,.22)));let uv=p.xy+vec2f(.69,-.52)*p.z;
 if(s==0.){let tv=k==63.;var col=select(vec3f(.41,.009,.017),vec3f(.62,.045,.059),tv);if(t==11.){col=select(vec3f(.005,.068,.104),vec3f(.023,.108,.294),tv);}if(t==5.){col=vec3f(.86,.89,.94);}if(t==22.||t==6.){col=vec3f(.006);}
 let q=uv*select(368.,251.,tv);let weave=sin(q.x*6.28+sin(q.y*3.14))*cos(q.y*6.28);let fine=1.-smoothstep(.44,1.31,length(fwidth(q)));col*=1.+weave*.19*fine+.036*sin(186.*p.y+29.*sin(11.*p.x));return Lit(col,c.at,normalize(n+vec3f(.083*weave*fine,0.,0.)),select(.387,.87,tv),.01,col*.126);}
 if(s==15.){var col=vec3f(.89,.008,.016);if(t==11.){col=vec3f(.047,.086,.51);}if(t==9.||t==19.){col=vec3f(.71,.81,.98);}col*=select(vec3f(.32,.23,.53),vec3f(1.),L>.35);if(edge<.33&&L>.14||L>.97){col+=vec3f(.38,.39,.49);}if(edge<.155||t==6.||t==22.){col=vec3f(.002,.001,.012);}if(t==5.){col=vec3f(1.);}if(t==15.){col=vec3f(1.6,1.,.005);}return Lit(vec3f(0.),c.at,eye,1.,0.,col);}
 var outp=sixth(c,n,eye,t,k,s);
 if(k==66.&&t==11.){outp.emissive*=vec3f(.95,.44,.78);}if(k==61.&&t==11.){outp.emissive*=vec3f(.96,.23,.59);}
 if(k==62.&&t==19.){outp.emissive*=vec3f(1.64,1.45,1.29);}
 if(k==68.&&t==21.){outp.emissive=vec3f(.213,.041,.39)*select(.24,1.,L>.25);if(edge<.126){outp.emissive=vec3f(.002);}}
 if(k==67.&&(t==8.||t==10.)){let r=uv*62.;let vein=abs(sin(r.x+.49*sin(r.y*2.3))+sin(.79*r.y+sin(r.x*.86))+.22*sin(3.9*r.y+2.*r.x));outp.emissive=select(vec3f(.002,.001,.005),vec3f(.96,.057,.014)*select(.31,1.,L>.04),vein<select(.32,1.26,t==10.));}
 if(t==24.){let q=uv*28.+.19*sin(uv.yx*83.+camera.time*2.);let v=fract(q)-.5;let h=hash(u32(100.+floor(q.x)),u32(100.+floor(q.y))).x;let legs=abs(fract((v.y+.093*sin(10.*abs(v.x)+camera.time*3.))*4.)-.5);let light=select(select(.36,.018,legs<.16),.7+h*.54,length(v*vec2f(1.3,.91))<.21);outp.emissive=vec3f(.088,.139,.176)*light*select(.17,1.,L>.2);}
 return outp;
}`
