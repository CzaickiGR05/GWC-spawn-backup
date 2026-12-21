export const coast=[[-232,219],[-203,192],[-155,185],[-151,153],[-108,119],[-69,25],[-48,-17],[-20,-11],[0,-8],[24,-12],[57,-18],[92,-50],[158,-83],[210,-151],[240,-161],[249,-126],[235,-86],[261,-59],[286,-120],[324,-139],[345,-90],[341,-55],[365,-16],[409,38],[405,54],[360,54],[337,29],[306,35],[295,67],[318,87],[355,68],[413,68],[454,136],[456,171],[434,194],[447,249],[428,268],[355,271],[239,267],[156,275],[43,287],[-54,301],[-107,339],[-151,321],[-183,278],[-212,263]]
export const spit=[[464,145],[500,119],[516,85],[521,167],[509,240],[476,222],[449,195],[469,166]]
export const loop=[[-174, 247],[-178, 241],[-179, 235],[-177, 229],[-172, 222],[-162, 213],[-139, 197],[-96,144],[-51,40],[-33,10],[41,10],[116,-30],[199,-64],[251,-32],[322,-36],[380,34],[380,105],[390,156],[413,224],[350,238],[181,228],[35,245],[-82,267],[-140,282],[-174,247]]
export const paths=[[[41,10],[111,119],[181,228]],[[ -96,144],[111,119],[248,146],[350,156]],[[248,146],[251,-32]],[[ -140,282],[-114,220],[-96,144]],[[181,228],[181,267]],[[350,238],[350,263]]]
export const marketStreet=[[-48.6,36],[-30,36],[43,36],[49,35],[53,31],[54,26],[54,3.07]]
export const roads=[loop,marketStreet,[[337,156],[453,156]],[[410,129],[410,189]],[[390,156],[337,156]],[[310,-35.324],[310,-104]]]
export const ponds=[[32,266,18,10],[103,253,10,20],[212,249,17,12],[268,249,8,16],[-113,285,16,11]]
function field(x,z,points){let d=1e7,s=1;for(let i=0,j=points.length-1;i<points.length;j=i++) {let [a,b]=points[j],[c,e]=points[i],u=c-a,v=e-b;if((b>z)!=(e>z)&&x<a+u*(z-b)/v)s=-s;let t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v)));d=Math.min(d,(x-a-u*t)**2+(z-b-v*t)**2)}return -s*Math.sqrt(d)}
const cache=new Float32Array(920*660)
function sample(x,z){let i=x+306+(z+236)*920;if(i<0||i>=cache.length||x< -306||x>613)return -90;if(cache[i])return cache[i];let d=field(x,z,coast);if(x>425)d=Math.max(d,field(x,z,spit));if(z>220)for(let [a,b,w,h] of ponds)d=Math.min(d,(Math.hypot((x-a)/w,(z-b)/h)-1)*Math.min(w,h));cache[i]=d;return d}
export function bank(x,z){let i=Math.floor(x),j=Math.floor(z),u=x-i,v=z-j;return (1-v)*((1-u)*sample(i,j)+u*sample(i+1,j))+v*((1-u)*sample(i,j+1)+u*sample(i+1,j+1))}

// Salt water only. Inland ponds have no breakers.
export function saltDistance(x,z){return Math.max(field(x,z,coast),field(x,z,spit))}
