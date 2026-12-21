export {mesh} from './repulse'
export const schema='bool',local=true,pointerEvents='none'
export const shader=`fn fragment(c:VertexOutput)->vec4f{let q=abs(dot(c.normal,normalize(camera.at-c.at)));return vec4f(5.,.012+.39*pow(q,8.),.052+.16*pow(q,8.),1.);}`
