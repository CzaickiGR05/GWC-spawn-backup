import {patina} from './patina'
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true
// Pixel thresholds: joinery, relief, flat window panes, filtered facade.
export const lods=[265,127,62]
export const surfaces={tufa:'cdn/texture-warm-creamy-gold-limestone-cobblestone.png.pbr.json',cedar:'cdn/texture-weathered-gray-brown-salt-stained-oak-grain.png.pbr.json',moor:'cdn/texture-stone.png.pbr.json',marseilles:'cdn/texture-old-new-england-red-brick-white-mortar.png.pbr.json'}
export const shader=material(surfaces,{},0,{recolor:['tufa','cedar','moor','marseilles'],vertex:`if(boulevards007(k)>=50. && boulevards007(k)<60.){let a=v.at;let q=sin(camera.time*5.8+at_x(k)*.25)*sign(a.x);c.at+=rotate(vec3f(0.,abs(q)*max(0.,.38-a.y)*.22,q*(.43*max(0.,.9-a.y)-select(0.,.22,abs(a.x)>.2&&a.y<1.3))),k);}`,fragment:`${patina(.056,.28)}
// Far faces carry the same glass grid as the raised windows. Integrate
// subpixel slats into a stable average rather than drop whole storeys.
let feet=c.local;let across=select(feet.x,feet.z,abs(feet.x)>7.77);
let du=max(.025,fwidth(across));let dy=max(.025,fwidth(feet.y));
if(c.color.a<.8){
 let tower=boulevards007(c.thing)>=24. && boulevards007(c.thing)<28.;
 let p=c.local;let u=select(p.x,p.z,abs(p.x)>7.77);
 let span=select(2.88,14.0,tower);

 let x=select(abs(fract(u/span+.5)-.5)*span,abs(u),tower);
 let y=abs(fract((p.y-select(1.88,1.81,tower))/3.55+.5)-.5)*3.55;
 let hw=select(.75,6.9,tower);let hh=select(1.06,1.36,tower);
 let a=mix(saturate(.5+(hw-x)/du),2.*hw/span,smoothstep(.39,1.,du/span));
 let b=mix(saturate(.5+(hh-y)/dy),2.*hh/3.55,smoothstep(.39,1.,dy/3.55));
 let win=a*b*saturate(.5+p.y/dy)*select(0.,1.,abs(normal.y)<.2);
 s.color=mix(s.color,vec3f(.0222,.0595,.1046),win);s.roughness=mix(s.roughness,.16,win);
}
`})+`
fn keep(c:VertexOutput)->bool{
 let k=c.thing;let i=boulevards007(k);let d=distance(mainCamera.at.xz,vec2f(at_x(k),at_z(k)));
 let band=select(select(vec2f(1860.,2460.),vec2f(144.,202.),i>=50.),vec2f(328.,454.),i>=60.);
 if(d<band.x){return true;}
 let noise=fract(52.982*fract(dot(floor(c.pixel.xy),vec2f(.06711,.005837))));
 return noise>=smoothstep(band.x,band.y,d);
}`
export function mesh(m,l,t){build(m,g=>{
 const i=t.boulevards007,n=i%4,j=i>>2,near=l<2,G='#e7c878',W='#fff7e3',K='#1b2535',V='#29455b',sides=[-1,1],red='#a43c34'
 function panel(c,x,y,z,w,h){g.color(c).surface(null).roughness(.16).emissive(c,0).quad([x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z])}
 function box(c,x,y,z,w,h,d,r=0,s=null,e=0){g.color(c).surface(s,3.5).roughness(c===V?.16:.74).emissive(c,e).box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2],r)}
 if(i<40){let far=l>=3,roof=j<2,h=(j===6?6+n*4:roof?2+n%2:3+n)*3.55,wall=['#a39983','#e7d2ae','#f6d497','#d27f53','#ffebc9','#b9cab6','#538598','#edd6ac'][j],stone=['moor','cedar','tufa','marseilles','tufa','tufa','moor','tufa'][j],awning=[red,'#0c6268','#387d63','#bd733f'][n]
 g.opacity(far?.5:1);box(wall,0,-6,0,15.6,h+6,14,near?.09:0,far?null:stone);g.opacity(1);box('#cabb9c',0,-5,0,16.8,5.19,15.2,near?.07:0,far?null:'moor');box(W,0,h,0,16.5,.43,14.8,near?.09:0);box(K,0,h-.2,0,16,.17,14.5)
 if(roof){for(let s of sides){g.save().translate(s*4,h+2,0).rotate(0,0,-s*.45);box(j?'#653e2e':K,0,0,0,9.7,.42,16,.03,'cedar');if(j)box('#f0f9ff',0,.42,0,9.84,.27,16.1);g.restore()}g.color(wall).hull([[-8,h,-7],[8,h,-7],[0,h+4,-7],[-8,h,7],[8,h,7],[0,h+4,7]]);box(wall,-5,h,3,1.4,5,1.4,0,stone)}else{box(wall,2,h,1,6,2.5,5,near?.04:0,far?null:stone);if(j===3||j===4)g.color(j===3?'#50817a':W).sphere([2,h+2,1],[3.3,3.4,3.3],far?7:14)}
 if(near&&!far){for(let s of sides){let x=s*7.32;box(wall,x,.15,7.18,.43,h,.42,0,stone);for(let a of [.25,.67,h-.23])box(W,x,a,7.21,.65,.19,.61);g.color('#433b35').surface(null).cylinder([s*6.87,.21,7.4],[s*6.87,h,7.4],.078,.078,8);for(let y=1;y<h;y+=2.6)box(K,s*6.87,y,7.4,.2,.06,.21)}
 for(let r=0;r<3;r++)box(r===1?wall:W,0,h-.57+r*.19,0,16+r*.24,.165,14.4+r*.25,0,stone)
 if(!roof){for(let k=0;k<n+1;k++){let X=-5.8+k*3.3;box(K,X,h+.4,-3,2,1.34,2,.05,'moor');for(let y=0;y<7;y++)box('#80837e',X,h+.6+y*.13,-1.96,1.8,.052,.12);box(wall,X,h+.39,3,.83,2.4+k*.38,.8,.02,stone);box(W,X,h+2.72+k*.38,3,1.06,.22,1.07)}}}
 if(far){if(j===6){box(K,7,3,7.3,1.6,10,.67);box('#f03576',7,4,7.7,.8,7,.14,0,null,.72)}return}
 if(l===0){let s=n%2?1:-1,x=s*6.37
 function pipe(u,y,z,r,h,r2=r,c=K){g.color(c).surface(null).metalness(.47).roughness(.36).emissive(c,0).cylinder([u,y,z],[u,y+h,z],r,r2,10)}
 pipe(x,-.88,9,.21,1.28);pipe(x,.4,9,.104,3.12,.062);pipe(x,3.52,9,.12,.21,.28);pipe(x,3.73,9,.19,.47,.24,W);pipe(x,4.2,9,.33,.31,.03);pipe(x,4.51,9,.054,.13);box(G,x,3.42,9,.23,.05,.23);box(K,x,2.36,9,1.61,.42,.13);box(G,x,2.39,9.07,1.5,.032,.035);box(G,x,2.71,9.07,1.5,.032,.035)
 for(let k of sides){pipe(k*1.82,-.78,8.54,.096,1.6,.074);pipe(k*1.82,.68,8.54,.09,.06,.09,G);box(K,k*1.77,2,7.38,.22,.61,.19);box('#ffd297',k*1.77,2.19,7.52,.167,.34,.18,.02,null,1.8)}
 for(let u of [-5.98,-3.87])box('#97948a',s*u,-.41,8.42,.28,.89,.62,.03,'moor');box(W,s*-4.93,.47,8.42,2.8,.16,.76,.034,'moor')
 for(let k=0;k<11;k++){let u=s*(3.47+k*.24);pipe(u,.19,7.56,.026,.89);pipe(u,1.08,7.56,.065,.14,0)}box(K,s*4.67,.96,7.56,2.53,.06,.07)
 for(let k=0;k<18;k++){let u=s*(3.34+Math.sin(k*4)*.64),v=8.48+.33*Math.cos(2*k);g.surface(null).metalness(0).color(k%2?'#37552a':'#63803b').sphere([u,.64+.19*Math.sin(k),v],[.22,.28,.22],6)}box('#9c6342',s*3.34,-.22,8.48,1.77,.73,1.14,.062,'moor')
 for(let k=0;k<22;k++){let u=s*(7.13+.26*Math.sin(k)),v=.46+k*.22;g.color(k%3?'#354e23':'#647736').surface(null).sphere([u,v,7.46],[.23,.23,.116],5)}
 }
 for(let side=0;side<4;side++){g.save().rotate(0,side*1.570796,0);let z=side%2?7.8:7
 for(let f=0;f<h/3.55-.1;f++){let y=f*3.55;if(j===6){if(near)box(V,0,y+.45,z,13.8,2.72,.19);else panel(V,0,y+.45,z+.095,13.8,2.72);if(near)for(let a=-3;a<4;a++)box(K,a*2,y+.42,z+.1,.1,2.85,.2);continue}
 if(f>0)box(roof?'#603e33':W,0,y,z,14.2,.23,.62)
 for(let b=-2;b<=2;b++){let x=b*2.88,door=b===0&&!f;if(!near)panel(door?K:V,x,y+(door?.21:.82),z+.08,door?2.34:1.5,door?2.8:2.12);else box(door?K:V,x,y+(door?.21:.82),z,door?2.34:1.5,door?2.8:2.12,.16);if(near){let edge=door?1.26:.84;for(let a of sides){box(wall,x+edge*a,y+(door?.18:.72),z+.17,.18,door?2.87:2.31,.36,0,stone);if(side===0&&!door){box('#eee2c8',x+.61*a,y+.88,z+.098,.17,2,.042);if((b+f+n)%3===0)box('#eab576',x+.31*a,y+1,z+.09,.52,1.78,.017,0,null,.31)}}box(K,x,y+2.43,z+.133,edge*2,.072,.1);if(door){box('#674231',x,.22,z+.11,2.21,2.15,.073,0,'cedar');for(let a of sides)for(let Y of [.33,1.1])box('#352c24',x+.52*a,Y,z+.17,.85,.61,.07,.02,'cedar');box(G,x+.14,1,z+.26,.065,.48,.087);box(G,x-.14,1,z+.26,.065,.48,.087);box(W,x,.08,z+.45,2.93,.15,.95)}box(W,x,y+3,z,2,.14,.45);if(!door){box(W,x,y+.69,z,1.9,.17,.46);box('#a6baba',x,y+.85,z+.1,.063,2.1,.065);if(!(side%2))for(let s of sides)box(awning,x+s*.98,y+.85,z,.4,2.1,.21)}else box(G,x+.72,y+1.2,z+.12,.07,.58,.08)}}
 if(f===1&&side===0&&j>0){box(W,0,y,z+.63,14,.2,1.3);box(K,0,y+1.04,z+1.18,14,.1,.11);if(near)for(let k=-15;k<=15;k++)box(K,k*.45,y,z+1.18,.052,1,.052)} }
 if(!side&&!roof){for(let b of sides){box(awning,b*4.3,2.85,z+.85,5.7,.25,1.8);if(near)for(let k=-3;k<=3;k++)box(k%2?awning:W,b*4.3+k*.79,2.59,z+1.7,.79,.51,.16)}if(j===6){box(K,7,3,z+.3,1.6,10,.67);for(let k=0;k<8;k++)box(k%3?'#f03576':'#63edff',7,4+k,z+.7,.92,.52,.14,0,null,2)}}g.restore()}
 }else if(i<50){let h=7+n*1.6;g.color('#624533').cylinder([0,-1,0],[0,h,0],.39,.14,8);for(let k=0;k<7;k++)g.color(k===6&&n>1?'#d2e2ee':k%2?'#1b4337':'#33533b').cylinder([0,h*(.24+k*.111),0],[0,h*(.57+k*.108),0],3-k*.32,.06,9)}
 else if(i<60){let skin=['#b87b52','#eca377','#845034','#c8845c'][n],coat=['#a74922','#fff1cf','#234661','#0d7779','#554632','#781e32','#49566a','#30293d','#ab8146','#1d2a38'][i-50];g.color(skin).sphere([0,1.62,0],[.126,.16,.133],12);g.color('#301f1b').sphere([0,1.71,.024],[.136,.115,.148],12);if(n===0)g.color(W).cylinder([0,1.74,0],[0,1.79,0],.31,.16,14);box(coat,0,.76,0,.44,.72,.3,.1);for(let s of sides){box(K,s*.105,.11,0,.163,.72,.19,.055);box(K,s*.105,0,-.045,.175,.14,.29,.04);box(coat,s*.265,.93,0,.126,.49,.17,.05);box(skin,s*.266,.74,0,.113,.24,.12,.053);box(K,s*.06,1.63,-.116,.081,.04,.036)}if(n===2)box(coat,0,.43,0,.51,.45,.38,.08)}
 else{if(near){for(let s of sides){box('#a6b1af',s*.953,.45,0,.038,.06,4.16);for(let k of [-.41,1.01])box('#c3bfac',s*.966,.83,k,.05,.044,.24);box(K,s*.97,1.04,-.76,.31,.14,.18,.05);for(let k of sides){box('#ccd2ce',0,.3,2.31*k,1.76,.12,.15,.041);for(let j=0;j<7;j++){let a=j*.898;g.color('#e2e2dc').cylinder([s*1.034,.36,k*1.41],[s*1.034,.36+.19*Math.cos(a),k*1.41+.19*Math.sin(a)],.022,.016,6)}}}for(let j=-6;j<=6;j++)box('#aaaaa4',j*.083,.45,-2.39,.029,.24,.035);box('#faf1c8',0,.43,2.361,.54,.14,.02)}let c=['#454c52','#842031','#e1b15b','#dbe9de'][n];box(c,0,.32,0,1.92,.66,4.69,.19);box(V,0,.88,.22,1.74,.61,2.64,.24);box(c,0,1.4,.23,1.69,.125,2.29,.059);box(K,0,.43,-2.34,1.22,.28,.08);for(let s of sides){box(W,.73*s,.64,-2.31,.31,.18,.11,.052,null,.62);box(red,.68*s,.61,2.32,.47,.14,.1,.03,null,.51);box(c,s*.86,.94,.23,.07,.48,.134);for(let a of sides){g.color(K).cylinder([s*.74,.36,a*1.41],[s*1,.36,a*1.41],.36,.36,14);g.color('#b8b4ad').cylinder([s, .36,a*1.41],[s*1.03,.36,a*1.41],.223,.223,12)}}}
},surfaces,{},l)}