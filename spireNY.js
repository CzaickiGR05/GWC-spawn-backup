export const schema='u8',bounds=1130
export const attributes={stoneNY:'float32',spanNY:'float32x2'}
export function mesh(m,l,t){
 const id=t.spireNY
 function pt(x,y,z,k,u=0,v=0){m.vertex(x,y,z,k,u,v)}
 function tier(y,h,w,d,k,W=w,D=d,c=1){
 function base(a,b){a/=2;b/=2;let e=Math.min(c,a*.44,b*.44);return [[a-e,b],[a,b-e],[a,-b+e],[a-e,-b],[-a+e,-b],[-a,-b+e],[-a,b-e],[-a+e,b]]}
 let p=base(w,d),q=base(W,D);for(let i=0;i<8;i++){let j=(i+1)%8,A=p[i],B=p[j],C=q[j],F=q[i],s=Math.hypot(A[0]-B[0],A[1]-B[1]);for(let [a,b,r] of [[A,y,0],[B,y,s],[C,h,s],[A,y,0],[C,h,s],[F,h,0]])pt(a[0],b,a[1],k,r,b-y);pt(0,h,0,0);pt(F[0],h,F[1],0);pt(C[0],h,C[1],0)} }
 function mast(a,b,r){for(let i=0;i<5;i++){let w=r*(1-i*.187),y=a+(b-a)*i/5,H=y+(b-a)/5;tier(y,H,w,w,3,w*.81,w*.81,5);tier(H-.52,H,w+.28,w+.28,5)}}
 if(id===1){for(let [a,b,w,d] of [[0,22,68,60],[22,52,62,54],[52,74,54,48],[74,92,48,44],[92,257,43,38],[257,288,39,34],[288,308,34,30],[308,320,28,25]]){tier(a,b,w,d,1);tier(b-.86,b,w+.85,d+.85,0);for(let s of [-1,1])for(let j=-1;j<=1;j++){let X=s*(w/2),Z=j*d*.27;for(let [x,z] of [[X,Z],[j*w*.27,s*d/2]]){let f=(u,v)=>[x+u,z+v];let p=[f(-.74,-.74),f(.74,-.74),f(.74,.74),f(-.74,.74)];for(let i=0;i<4;i++)for(let [r,y] of [[i,a],[i+1,a],[i+1,b+1],[i,a],[i+1,b+1],[i,b+1]])pt(p[r%4][0],y,p[r%4][1],0)}}}
 tier(320,322,29,26,3);tier(322,329,22,21,2);tier(329,332,23,22,5);tier(332,348,19,19,3,12,12,7);tier(348,370,10,10,3,7,7,5);tier(370,374,10,10,2,10,10,5);tier(374,381,8,8,3,5,5,5);mast(381,443,4)}
 if(id===2){for(let [a,b,w] of [[0,31,60],[31,67,53],[67,137,45],[137,198,38],[198,219,33]]){tier(a,b,w,w,1);tier(b-1.4,b,w+1,w+1,3)}for(let j=0;j<7;j++){let r=33-j*4,y=219+j*9;tier(y,y+9,r,r,4,r-4,r-4,4);tier(y,y+.6,r+.6,r+.6,5)}mast(282,319,4)}
 if(id===3){tier(0,57,61,61,3);for(let i=0;i<4;i++){let a=i*Math.PI/2,f=(x,z,y)=>[x*Math.cos(a)-z*Math.sin(a),y,z*Math.cos(a)+x*Math.sin(a)],A=f(-30.5,30.5,57),B=f(30.5,30.5,57),C=f(0,31,417),D=f(31,0,417);for(let [p,u] of [[A,0],[B,61],[C,30.5],[B,0],[D,39],[C,0]])pt(...p,2,u,p[1]);pt(0,417,0,0);pt(...C,0);pt(...D,0)}tier(417,426,31,31,3,31,31,15);mast(426,541,6)}
 for(let s of [-1,1])for(let j=-3;j<=3;j++){let x=j*2.6,z=s*30.49;for(let [u,y] of [[-1,0],[1,0],[1,6],[-1,0],[1,6],[-1,6]])pt(x+u,y,z,2,u,y)}
}
export const shader=`struct VertexOutput{at:vec3f,k:f32,uv:vec2f}
fn vertex(v:VertexInput,t:Thing)->VertexOutput{var o:VertexOutput;o.at=toWorld(v.at,t);o.k=v.stoneNY;o.uv=v.spanNY;return o;}
fn fragment(c:VertexOutput)->Lit{let uv=c.uv;let id=spireNY(c.thing);let k=c.k;var stone=select(vec3f(.57,.47,.35),vec3f(.57,.56,.52),id>1.5);let v=normalize(camera.at-c.at);let r=reflect(-v,c.normal);let pane=vec3f(.022,.044,.069)+vec3f(.24,.39,.52)*smoothstep(-.35,.64,r.y);var metal=.07;var gloss=.69;var light=vec3f(0.);let f=fract(uv/vec2f(2.48,3.74));let n=fract(sin(dot(floor(uv/vec2f(2.48,3.74)),vec2f(18.12,63.44)))*7452.);
if(k>.5&&k<1.5&&f.x>.19){stone=vec3f(.115,.104,.09);if(f.y>.2&&f.y<.89&&abs(f.x-.6)>.018){stone=pane*(.29+.33*n);gloss=.19;metal=.48;}}
if(k>1.5&&k<2.5){stone=pane*(.78+.24*n);if(f.x<.04||f.y<.055){stone*=.31;}gloss=.16;metal=.47;}
if(k>2.5){stone=vec3f(.57,.62,.68)*(.83+.14*cos(uv.x*9.));metal=.6;gloss=.28;if(k>3.5&&k<4.5&&abs(fract(uv.x/4.)-.5)<.38*(1.-uv.y/8.)){stone=pane*.35;}if(k>4.5){light=vec3f(1.,.72,.43);}}
stone*=.94+.11*grained(c.at.xy*.033+c.at.zz*.018).x;return Lit(stone,c.at,c.normal,gloss,metal,light);}`