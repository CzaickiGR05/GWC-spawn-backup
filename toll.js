import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const local=true,schema='u8'
export const shader=material({}, {},0,{fragment:`s.emissive+=vec3f(.05,1.,.42)*(.5+.48*sin(length(c.local)*37.-camera.time*11.));`})+`fn keep(c:VertexOutput)->bool{return fract(dot(floor(c.pixel.xy),vec2f(.754,.569)))<.72;}`
export function mesh(m,l,t){build(m,g=>{let i=t.toll;g.color('#14ce73').emissive('#00ff75',.39);let ring=(r,y=0)=>g.torus([0,y,0],[0,1,0],r,.014,64)
if(i===1){g.lathe([[.49,-.67],[.5,-.61],[.41,-.54],[.31,-.33],[.26,-.03],[.21,.07],[.11,.12],[.05,.13],[.04,.5],[0,.52]],48);ring(.49,-.62);ring(.32,-.33);g.sphere([0,-.67,0],.11);g.torus([0,.52,0],[0,0,1],.095,.023)}
if(i===2){ring(1);ring(.83);ring(.68)}
if(i===3){for(let s of [-1,1])g.tube([[0,0,0],[0,.46,0],[.17*s,.57,0],[.17*s,1.6,0]],.048)}
if(i===4){g.sphere([0,0,0],[.94,.94,.1]);for(let r of [.31,.82,.94])g.torus([0,0,-.07],[0,0,1],r,.034)}
if(i===5){for(let n=-8;n<=8;n++)g.tube(Array.from({length:31},(_,k)=>[Math.sin(k*.08-1.2),n*.078,-Math.cos(k*.08-1.2)]),.019)}
if(i===6){g.cylinder([0,0,0],[0,0,-1],.075,.064);for(let n=0;n<24;n++)g.torus([0,0,-n/24],[0,0,1],.18,.006)}
if(i===7)for(let n=-6;n<=6;n++){let a=n*.227;g.tube(Array.from({length:49},(_,k)=>{let b=k*.131,y=.49+.49*Math.cos(b),x=.096*Math.sin(b);return [x*Math.cos(a)+y*Math.sin(a),y*Math.cos(a)-x*Math.sin(a),0]}),.007)}
})}
