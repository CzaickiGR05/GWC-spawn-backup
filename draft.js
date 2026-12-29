import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true
export const shader=material({}, {},0,{fragment:`s.emissive+=vec3f(.02,.65,.32)*select(.15,1.,fract((c.local.y+camera.time*.3)*8.)<.07);let h=floor(draft(c.thing)/40.);if(h>0.){let glow=s.emissive.g;let a=select(select(vec3f(1.,.035,.51),vec3f(.44,1.,.018),h>1.5),select(vec3f(1.,.56,.12),vec3f(.31,.08,1.),h>3.5),h>2.5);s.color=a*s.color.g;s.emissive=glow*mix(a,select(a,vec3f(1.,.98,.91),h==3.),smoothstep(.4,.9,glow));}`})+`fn keep(c:VertexOutput)->bool{return fract(dot(floor(c.pixel.xy),vec2f(.754,.569)))<.84;}`
export function mesh(m,l,o){build(m,g=>{let i=o.draft%20,wire=o.draft%40>=20;function rod(a,b,r=.014){g.color('#97ffcc').emissive('#22ff93',.96).cylinder(a,b,r,r,8)}function box(x,y,z,w,h,d){let a=x-w/2,b=y-h/2,c=z-d/2;if(!wire)g.color('#04754b').emissive('#00ff77',.14).box([a,b,c],[a+w,b+h,c+d],Math.min(.028,w/5,h/5,d/5));for(let X of [a,a+w])for(let Y of [b,b+h])rod([X,Y,c],[X,Y,c+d],.009);for(let Z of [c,c+d]){rod([a,b,Z],[a+w,b+h,Z]);rod([a,b+h,Z],[a+w,b,Z])}}
function gun(x,y,z,L){box(x,y,z,.32,.32,.8);rod([x,y,z],[x,y,z-L],wire?.024:.071);for(let s of [-1,1])box(x+s*.109,y,z-L*.52,.044,.126,L);for(let n=0;n<8;n++)g.color('#67ffc3').emissive('#00df78',.64).torus([x,y,z-L*(.15+n*.12)],[0,0,1],.104,.014,16);box(x,y,z-L,.3,.23,.27)}
if(i===1){rod([0,0,0],[0,0,-1.25]);box(0,0,-.42,.08,.23,.92);rod([0,.11,-.85],[0,0,-1.25]);rod([0,-.11,-.85],[0,0,-1.25])}
if(i===2){gun(0,0,0,1.3);box(0,0,-1.48,.72,.68,.23)}
if(i===3||i===5){for(let n=-2;n<=2;n++)box(n*.74,0,0,.73,i===3?.4:2.35,.28)}
if(i===4){for(let n=0;n<8;n++)g.save().rotate(0,n*.785,0),box(0,0,.75,.59,2.26,.14),g.restore()}
if(i===6){for(let n=0;n<3;n++)rod([0,.03,0],[Math.sin(2.094*n)*.64,-1.1,Math.cos(2.094*n)*.64],.055);gun(0,.15,0,1.03)}
if(i===7){for(let n=0;n<10;n++)box(0,0,4.5-n,2.6,.2,.99);for(let s of [-1,1])box(s*1.25,-.19,0,.12,.34,10)}
if(i===8||i===10){gun(0,0,0,i===8?1.56:3.4);box(0,-.27,0,.19,.28,.2);if(i===10)rod([0,.25,.22],[0,.25,-.67],.1)}
if(i===9){for(let n=-2;n<=2;n++)box(n*.16,0,0,.15,1-Math.abs(n)*.24,.42)}
if(i===11){box(0,0,0,1.52,1.1,2.2);for(let s of [-1,1]){gun(s*.41,.27,-.9,3.2);box(s*.96,.07,0,.62,.94,1.27);for(let h=-1;h<=1;h++)for(let w of [-1,1])rod([s*.96+w*.14,.07+h*.26,-.68],[s*.96+w*.14,.07+h*.26,-.89],.103)}box(0,-.58,0,1.96,.26,1.35);for(let s of [-1,1]){for(let a=0;a<4;a++){let X=s*(.26+a*.24);rod([X,.31,1.08],[X,.31,1.36],.09);g.color("#045e44").emissive("#038852",.14).torus([X,.31,1.36],[0,0,1],.082,.035,14)}for(let a=0;a<5;a++)box(s*.37,-.29+a*.079,1.16,.61,.036,.13);gun(s*1.38,.36,.4,3.8)}}
if(i===12)rod([0,0,0],[0,0,-1],.035);if(i===13)for(let a=-4;a<=4;a++){rod([a/4,0,-1],[a/4,0,1],.006);rod([-1,0,a/4],[1,0,a/4],.006)}
})}
