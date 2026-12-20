export const schema='bool'
export const vertexCount=6
export const shader=`fn vertex(v:VertexInput,k:Thing)->VertexOutput{return VertexOutput(camera.at+camera.forward*31.+(camera.right*(quad(v.vertexIndex).x-.5)+camera.up*(quad(v.vertexIndex).y-.5))*280.);}
fn fragment(c:VertexOutput)->vec4f{let d=normalize(c.at-camera.at);return vec4f(vec3f(.001,.002,.01)+vec3f(.006,.014,.052)*exp(-3.*abs(d.y)),1.);}`