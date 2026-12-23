// A blank two-tone unitard. Tags identify continuous panels, never web ribs.
export function oneSave(grid){return {
 pattern(rows){let j=rows[0][4];if(j===2){for(let r of rows){r[1]*=1.124;r[2]*=1.065;r[0]=1.55+(r[0]-1.55)*1.08}}
 if(j===0)for(let r of rows){if(r[0]>1.2&&r[0]<1.45)r[1]*=.96}
 return [()=>j===0?8:j===2||j>=15?1:j<9?9:10,0]},
 trim(body,face){
 for(let s of [-1,1])for(let [size,depth,tag] of [[1,.004,3],[.736,.006,5]])grid(36,16,(u,v)=>{
 let t=.5+(u-.5)*size,w=Math.pow(Math.max(0,Math.sin(Math.PI*u)),.56)*(1.31-.65*u)
 return face(s*(.075+1.10*t),4.53+.29*t+1.22*t*t+w*size*(v*2.32-1.22),depth,tag)})
 grid(10,2,(u,v)=>face(-.086+.099*u*u+.012*(2*v-1),4.01-.64*u,.002,3))
 }} }
export const flatSuit=`if(spiderBody_cut(c.thing)==97.){
 let p=c.cloth.xyz;let x=abs(p.x);let orange=vec3f(1.52,.092,.006);let violet=vec3f(.052,.006,.098);let ink=vec3f(.003,.001,.005);
 var paint=orange;
 if(tag==8.){let width=.102+.14*smoothstep(1.22,1.45,p.y);let front=p.z<0. && x<width;let top=p.y>1.368-.05*smoothstep(.06,.19,x);paint=select(violet,orange,(front||top)&&p.y>1.001+1.8*x*x);}
 if(tag==9.){paint=select(violet,orange,p.y<.355-.035*p.z);}
 if(tag==10.){paint=select(violet,orange,x>.206-.041*smoothstep(1.27,1.44,p.y)||p.y<.975||p.y>1.385);}
 if(tag==5.){paint=vec3f(1.54,1.18,.082);}
 if(tag==3.||abs(dot(n,eye))<.245&&tag!=5.){paint=ink;}
 return Lit(vec3f(0.),c.at,eye,1.,0.,paint);
}`
