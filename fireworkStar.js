export const schema={start:'f32',style:'u8',trail:'bool',wet:'bool'},local=true,vertexCount=6,instances=256,bounds=15,pointerEvents='none'
export const shader=`
struct VertexOutput {at:vec3f,glint:vec3f}
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{
 let style=fireworkStar_style(k);let trail=fireworkStar_trail(k)>0.;let wet=fireworkStar_wet(k)>0.;
 let t=max(0.,fireworkStar_start(k));let seed=f32(i/4u);let lag=f32(i%4u);
 let a=seed*2.39996+style;let y=(seed+.5)/32.-1.;let r=sqrt(1.-y*y);
 let h=fract(sin(seed*77.12+style)*623.2);let u=max(0.,t-.021*lag);
 let radial=vec3f(cos(a)*r,y,sin(a)*r);
 var offset=radial*(1.-exp(-3.8*u))*(3.1+1.8*h)-vec3f(0,3.35*u*u,0);
 var radius=(.095+.046*h)*(1.-.215*lag)*smoothstep(0.,.42,.72+.14*h-t);
 var col=tint(k)*5.;if(seed%4.==0.){col=vec3f(4.,2.3,.4);}
 if(trail){offset=radial*(.035+u*.9);radius=select(0.,.066*(1.-smoothstep(0.,.25,t)),i<16u);}
 col=mix(col,vec3f(6.),1.-smoothstep(.01,.1,t));
 if(wet){col=vec3f(.27,.62,.8);offset=offset*.42+vec3f(0,u*3.,0);radius*=.56;}
 let xy=quad(v.vertexIndex)-.5;
 let at=toWorld(vec3f(0.),k)+offset+radius*(camera.right*xy.x+camera.up*xy.y);
 return VertexOutput(at,col*(1.-lag*.23)*(.79+.21*cos(57.*t+seed)));
}
fn fragment(c:VertexOutput)->vec4f{return vec4f(fogged(c.glint,c.at),1.);}`
export function step(){for(let s of having('fireworkStar'))s.fireworkStar.start=(s.fireworkStar.trail?.26:.87)-(s.ends-time.now)}
