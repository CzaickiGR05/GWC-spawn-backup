export const schema='bool',local=true,vertexCount=6
export const pipeline={blend:{color:{srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}},depthWriteEnabled:false}
export const shader=`fn fragment(c:VertexOutput)->vec4f{
let v=normalize(c.at-camera.at);let gleam=pow(1.-abs(dot(v,c.normal)),3.);let a=(c.at.x+c.at.z*.4)*.37+c.at.y*.28+v.x*1.2;let stripe=smoothstep(.966,1.,cos(a*5.));let rim=1.-smoothstep(0.,.035,min(min(c.uv.x,1.-c.uv.x),min(c.uv.y,1.-c.uv.y)));return vec4f(vec3f(.042,.128,.151)+vec3f(.13,.18,.16)*(stripe+gleam),.17+gleam*.42+.13*stripe+.12*rim);}`
