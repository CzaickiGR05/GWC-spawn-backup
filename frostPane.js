export const schema='bool',local=true,pipeline={blend:true,depthWriteEnabled:false}
export function mesh(m){for(let [x,y] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])m.vertex(x-.5,y-.5,0)}
export const shader=`fn fragment(c:VertexOutput)->vec4f{let v=normalize(c.at-camera.at);let f=pow(1.-abs(v.z),3.);let a=environment(reflect(v,vec3f(0.,0.,1.)));return vec4f(.32*a+vec3f(.09,.16,.22),.104+.47*f);}`
