export const schema='bool',local=true
export function mesh(m){for(let i=0;i<3;i++)for(let s of [-.5,.5])for(let [x,y] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){let q=[x-.5,y-.5];q.splice(i,0,s);m.vertex(...q)}}
export const shader=`fn fragment(c:VertexOutput)->Lit{let p=c.at;let n=c.normal;if(p.y>219.99&&n.y>.9){let f=fract(p.xz/vec2f(1.25,4.));let t=grained(p.xz*46.).x;let rain=grained(p.xz*.24).x;let v=select(.55,1.,min(f.x,f.y)>.012)*(.059+.078*t+.039*rain);return Lit(vec3f(v,v*1.08,v*1.15),p,n,select(.79,.23,rain>.73),.08,vec3f(.0));}let a=select(p.x,p.z,abs(n.x)>.5);let uv=vec2f(a/1.8,(p.y-4.)/2.04);let f=fract(uv);let frame=min(f.x,f.y)<.029;let pane=hash(u32(520.+floor(uv.x)),u32(520.+floor(uv.y))).x;
let glazing=vec3f(.023,.046,.084)*(.85+.19*pane+.17*f.y);
let edge=min(f.x,f.y);let trim=select(vec3f(.007,.011,.018),vec3f(.064,.079,.094),edge>.022);
let light=select(vec3f(0.),vec3f(.87,.58,.34)*(1.-winterDay()),pane>.84&&fract(uv.y*.5)<.5&&!frame);
let reflected=reflection(p,n,.035);return Lit(select(glazing*.09,trim,frame),p,n,.65,.05,select(light*.19+reflected*vec3f(.23,.24,.255),vec3f(0.),frame));}`
