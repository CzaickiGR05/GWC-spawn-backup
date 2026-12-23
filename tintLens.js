export const schema='u8',local=true,vertexCount=6,pipeline={blend:true,depthWriteEnabled:false}
export const shader=`fn fragment(c:VertexOutput)->vec4f{return vec4f(select(vec3f(.01,.55,.97),vec3f(1.,.012,.006),tintLens(c.thing)>1.),.53);}`
