export const schema='u8',local=true,pointerEvents='none',vertexCount=6
export const pipeline={blend:{color:{srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}},depthWriteEnabled:false}
export const shader=`struct VertexOutput{at:vec3f,uv:vec2f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 let uv=quad(v.vertexIndex)-.5;
 if(qPulse(k)>3.5){return VertexOutput(toWorld(vec3f(0.),k)+camera.right*uv.x*size_x(k)+camera.up*uv.y*size_y(k),2.*uv);}
 return VertexOutput(toWorld(vec3f(uv.x,0.,uv.y),k),2.*uv);
}
fn fragment(c:VertexOutput)->vec4f{
 let k=qPulse(c.thing);let u=c.uv;let d=length(u);let t=camera.time;
 let edge=1.-smoothstep(.98,1.,d);
 if(k<1.5){let sweep=fract(atan2(u.x,u.y)/6.283+t*1.6);return vec4f(.02,2.,.49,edge*(.04+.6*pow(sweep,8.)+.7*smoothstep(.967,.984,d)+.24*step(.96,fract(d*4.))));}
 if(k<2.5){let rip=sin(50.*d-t*19.+sin(u.y*29.+t)*2.+sin(u.x*33.-t*3.));return vec4f(mix(vec3f(.035,.33,.58)+.25*rip,vec3f(4.,.13,.02),1.-smoothstep(.05,.54,d)),edge*(.58+.38*smoothstep(.62,1.,rip)));}
 if(k<3.5){return vec4f(2.,1.41,.78,edge*smoothstep(.69,.97,d));}
 if(k<5.5){let p=abs(u);let line=step(.75,max(p.x,p.y))*step(min(p.x,p.y),.41);return vec4f(select(vec3f(.04,2.,.39),vec3f(2.,.53,.04),k>4.5),.93*line+.2*step(.5,sin(u.y*57.+t*10.)));}
 let w=d+.055*sin(14.*u.x+t*4.)*sin(15.*u.y-t*2.)+.045*sin(u.x*9.+u.y*8.+t*4.);
 if(k>7.5){return vec4f(1.05,.085,.13,.84*(1.-smoothstep(.23,1.,w)));}
 return vec4f(select(vec3f(.68,.84,.43),vec3f(1.35,1.34,1.3),k>6.5),.59*(1.-smoothstep(.25,1.,w)));
}`
