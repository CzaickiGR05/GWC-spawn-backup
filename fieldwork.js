import {plots,lot,hamlets} from './hamlets'
import {rand} from './overworld'
export const schema='u8',local=true,bounds=100,attributes={cob:'float32x4'}
export function mesh(m,l,t){let i=t.fieldwork,[x,z]=hamlets[i]
 function cross(a,b,h,w,H,k,n){for(let s of [-1,1]){
 let v=(u,y)=>m.vertex(a-x+(u-.5)*w,h+y*H,b-z+s*(u-.5)*w,u,y,k,n)
 v(0,0);v(1,0);v(1,1);v(0,0);v(1,1);v(0,1)
 }}
 for(let p of plots[i]){let pos=lot(i,p)
 if(p[3]==='field'){
 for(let a=-4;a<=4;a++)for(let b of [-2,-1,1,2]){if(a===-4&&b===-2)continue
 let [X,Z]=pos(a,b),n=rand(X,Z),k=b===-1||n<.22?2:b===1&&n>.71?3:1
 if(i===2&&n>.3)continue
 for(let s of [-1,1])cross(X+s*.216,Z,6.607,.66,(k===1?.78:.55)+n*.22,k,n+s*.056)
 }}else if(i===2){for(let a of [-1,1]){let [X,Z]=pos(a*1.44,p[3]==='chapel'?5.59:p[3]==='cabin'?3.63:4.56);cross(X,Z,8,1.22,1.2,4,.17);if(a===1)cross(X-.4,Z+.4,6.06,1.2,1.34,4,.4)}}
 }
 for(let a=-26;a<=26;a++)for(let b=-27;b<=27;b++){
 let A=Math.abs(a),B=Math.abs(b),n=rand(a+x,b+z);if(A<4||B<3||n>.38||Math.abs(A-16)<2||Math.abs(B-16)<2)continue
 if((A>=20&&B>=20)||(A<14&&B===14)||(A===4&&B>18))cross(a+.5+x,b+.5+z,6,.73,n+.42,n<.045&&i===0?6:5,n)
 }
}
export const shader=`struct VertexOutput{at:vec3f,cob:vec4f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{return VertexOutput(toWorld(v.at,k),v.cob);}
fn farmInk(f:vec4f)->i32{
 let a=vec2i(floor(f.xy*16.));let k=i32(round(f.z));let n=u32(f.w*256.+80.);let seed=hash(u32(a.x),n);let x=a.x;let y=a.y;let d=abs(x-8);
 if(k==4){let h=abs(y-8);return select(0,4,h==d||h==0||d==0||((h+d)%6==1&&max(h,d)<7)||h+d==4);}
 if(k==6){return select(select(0,5,x==8&&y<11),6,d<=3&&y>=9&&y<15&&d+abs(y-12)<6);}
 if(k==1){let top=10+i32(seed.y*6.);return select(0,select(1,7,y>top-6),y<=top&&(x%3==1||y>=top-5&&y%2==0||y<7&&seed.x>.58));}
 if(k!=5&&y<4&&d<5){return k;}
 return select(0,5,f32(y)<(9.+7.*seed.x-.48*f32(d))&&(seed.y>.27||y<6));
}
fn keep(c:VertexOutput)->bool{return farmInk(c.cob)>0;}
fn fragment(c:VertexOutput)->Lit{let f=c.cob;let k=farmInk(f);let s=hash(u32(f.x*16.),u32(f.y*16.)+u32(f.w*328.+80.));var a=vec3f(.124,.423,.027);if(k==1){a=vec3f(.57,.363,.042);}if(k==7){a=vec3f(.945,.71,.216);}if(k==2){a=vec3f(.94,.221,.021);}if(k==3||k==6){a=vec3f(.7,.023,.014);}if(k==4){a=vec3f(.85);}
 return Lit(a*(.58+s.y*.57+.26*f.y),c.at,c.normal,.97,0.,vec3f(0.));}`
