import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,shader=material({}, {},0,{fragment:`let rim=pow(max(0.,1.-abs(dot(normalize(camera.at-c.at),s.normal))),3.);let grid=step(.97,max(cos(c.local.y*26.-camera.time*9.),cos(c.local.x*26.)));s.color*=.54;s.emissive*=.45;s.emissive+=vec3f(.05,1.,.2)*(.15+rim+grid*.4);s.alpha=.38+.42*rim+.14*grid;
let kind=hardLight(c.thing);
if(kind==17.){s.alpha=.24+.73*rim;s.emissive=vec3f(.13,2.6,.55);}
if(kind<=4.||kind==7.||kind==8.){s.alpha=.74+.22*rim;s.emissive+=vec3f(.04,.7,.12)*(.5+grid+rim);}
if(kind==5.){s.alpha=.09+.52*rim+.085*grid;}
if(kind==15.){s.alpha=.018+.71*rim*rim;s.emissive=vec3f(.04,2.,.36);}
if(kind==14.||kind==16.){let fade=clamp(size_x(c.thing),0.,1.);s.alpha=fade*fade*.48;s.emissive=mix(vec3f(0.,.96,.29),vec3f(.16,1.9,.55),fade*fade);}

let cut=round(color_h(c.thing));var glow=vec3f(.07,1.,.29);let pulse=.5+.5*sin(camera.time*11.+c.at.y*3.);
if(cut==3.){glow=vec3f(.035,.29,.52)*(1.+pulse);}if(cut==4.){glow=vec3f(.49,1.52,1.8);}if(cut==5.){glow=vec3f(.74,.83,1.);}if(cut==6.){glow=vec3f(.35+.62*pulse,1.,.05);}if(cut==8.){glow=vec3f(.42,1.3,.81);}if(cut==9.){glow=vec3f(1.6,.016,.008);}if(cut==10.){glow=vec3f(1.22)+.23*sin(c.at.y*4.+camera.time+vec3f(0.,2.,4.));}if(cut==11.){glow=vec3f(.04,1.,.24)*(.65+step(.76,pulse));}
if(cut==14.){glow=vec3f(1.8,.97,.012);}if(cut==14.||(cut>=3.&&cut<=11.&&cut!=7.)){s.color=glow*.26;s.emissive=glow*s.emissive.g;}
`}),pipeline={blend:{color:{srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}},depthWriteEnabled:false}
export function mesh(m,l,t){shape(m,t.hardLight)}
export function shape(m,i){build(m,g=>{let S=Math.sin,C=Math.cos;g.color('#12cf53').emissive('#08af42',.53);function box(x,y,z,w,h,d){g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],Math.min(w,h,d)*.15)}function gun(x,y,r){g.cylinder([x,y,.48],[x,y,-1.4],r,r*.82,12);for(let k=0;k<4;k++)g.torus([x,y,-1.32+k*.35],[0,0,1],r,.04)}
if(i===17){g.sphere([0,0,0],.73,16);g.torus([0,0,0],[1,0,0],1,.045,24);g.torus([0,0,0],[0,1,0],.95,.037,24)}
if(i===14){for(let R of [.028,.076,.13])g.cylinder([0,0,0],[0,0,-1],R,R,10)}
if(i===15)g.sphere([0,0,0],1,28)
if(i===16)for(let s of [-1,1])g.cylinder([0,0,0],[0,s*.19,0],.055,0,5)
if(i===1){g.sphere([0,0,0],[.58,.52,.66]);g.sphere([.44,-.16,.06],[.25,.21,.37]);gun(0,0,.35)}if(i===2){g.cylinder([0,0,.5],[0,0,-3],.06,.26);g.sphere([0,0,-3],.26)}if(i===3){g.cylinder([0,0,1.3],[0,0,-2],.45,.014,10);for(let s of [-1,1]){g.hull([[0,0,-1],[2*s,0,1],[s*1.93,0,1.29],[0,0,1.2],[0,.17,.6]]);g.cylinder([s*.34,0,1.53],[s*.34,0,-.61],.21,.12);g.hull([[.3*s,0,.41],[.48*s,.68,1.3],[.4*s,0,1.4],[.36*s,0,.65]])}}
if(i===4){box(0,0,0,1.1,.65,.85);for(let s of [-1,1])box(0,.42*s,0,2,.25,1);g.cylinder([1,.4,0],[1.81,.43,0],.31,.01)}if(i===5)g.sphere([0,0,0],1,36);if(i===6){box(0,0,0,5,2,.14);for(let k=-5;k<=5;k++)box(k*.45,0,.1,.05,2,.06)}if(i===7)for(let n=0;n<6;n++)gun(.13*S(1.047*n),.13*C(1.047*n),.052);if(i===8)g.cylinder([0,0,0],[0,0,-1],.028,.017,10);if(i===9)g.torus([0,0,0],[0,1,0],1,.029,42);if(i===10){for(let s of [-1,1]){for(let n=0;n<3;n++){g.save().translate(s*(2.24+.11*n),5.65-.31*n,0).rotate(0,0,-s*.33);box(0,0,0,1.94,.54,2.08);g.restore()}for(let n=0;n<3;n++)box(s*1.1,.52+.29*n,.94,1.47,.17,.26);gun(1.52*s,6.42,.32)}g.torus([0,4.89,1.22],[0,0,1],.55,.1);for(let s of [-1,1]){box(1*s,1.7,0,1.51,3.1,1.6);box(s*1.18,.55,-.47,1.75,1,2.8);box(s*1.13,1.85,-.87,1.12,.95,.59);box(s*2.21,5,0,1.73,1.42,1.94);gun(1.52*s,5.98,.39);g.cylinder([.39*s,6,0],[.83*s,7.14,0],.19,.02)}for(let n=0;n<6;n++)box(0,2.84+n*.48,0,2+n*.49,.72,1.6+n*.14);box(0,6,0,1.44,1.48,1.55);g.emissive('#b6ff8a',2);box(0,6,-.79,1,.14,.12);g.torus([0,4.91,-1.2],[0,0,1],.39,.12);for(let s of [-1,1])box(0,4.91+s*.53,-1.22,1.17,.15,.16)}if(i===11){box(0,-1,0,1.22,2.5,1.32);box(0,-3,0,1.48,2.08,1.57);for(let n=0;n<4;n++)box(-.57+n*.38,-4.38,-.18,.39,.99,1.4)}if(i===12)g.cylinder([0,-.15,0],[0,.16,0],.058,0,5);if(i===13)g.torus([0,0,0],[0,1,0],.129,.034)
})}
