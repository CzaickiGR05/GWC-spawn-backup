import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',bounds=400
export const shader=material().replace('return Painted_(color,',`let eyeB=normalize(c.at-camera.at);let rayB=reflect(eyeB,c.normal);let glossB=smoothstep(-.45,.52,rayB.y+.033*sin(rayB.x*34.));
if(color.b>color.r*3. && color.r<.06){let pB=vec2f(select(c.at.x,c.at.z,abs(c.normal.x)>.7),c.at.y);let uvB=pB/vec2f(2.18,3.24);let tileB=fract(uvB);let kB=fract(sin(dot(floor(uvB),vec2f(17.7,89.3)))*311.9);let edgeB=min(tileB,1.-tileB);let skyB=mix(vec3f(.014,.053,.11),vec3f(.09,.29,.49),glossB);color=skyB*vec3f(.22,.29,.37)*(.68+.28*kB+.23*smoothstep(.76,.84,tileB.y));if(edgeB.x<.018||edgeB.y<.017){color*=.27;}}else{color*=.87+.18*glossB+.07*grained(c.at.xy*.02).x;}
return Painted_(color,`)
export function mesh(m){build({vertex(x,y,z,...a){m.vertex(x,y+12*Math.min(1,Math.max(0,(y-12)/85)),z,...a)}},g=>{
 const pi=Math.PI,glass=[.42,.103,245],silver=[.856,.018,89],edge=[.683,.037,236],deep=[.29,.039,235],chrome=[.685,.074,226],ink=[.322,.044,222],lit=[.93,.061,207]
 function paint(c){g.color(...c);g.roughness(c===glass?.16:.32);g.metalness(c===glass?.22:.37);g.emissive(...c,c===lit?1.27:c===glass?.34:.067)}
 function join(a,b){for(let j=0;j<a.length;j++){let k=(j+1)%a.length;g.quad(a[j],a[k],b[k],b[j])}}
 function cap(a){for(let i=2;i<a.length;i++)g.tri(a[0],a[i-1],a[i])}
 function block(c,x,y,z,w,h,d){paint(c);let row=Y=>[[x-w/2,Y,z-d/2],[x+w/2,Y,z-d/2],[x+w/2,Y,z+d/2],[x-w/2,Y,z+d/2]],a=row(y),b=row(y+h);join(a,b);cap(a);cap(b)}
 function width(y){return 20.7+6.7*Math.exp(-y/32)}
 function depth(x,y){return 14.6+4.6*(x/width(y))**2}
 function sheet(c,y,Y,x,X,u,U,offset=0){paint(c);let p=(x,h)=>[x,h,depth(x,h)+offset];g.quad(p(x,y),p(X,y),p(U,Y),p(u,Y))}
 // bridge and main curtain walls
 for(let s of [-1,1]){g.save();if(s<0)g.rotate(0,pi,0)
 for(let [lo,hi,c] of [[0,104,glass],[112,117,edge],[117,153,glass],[153,153.8,silver]])for(let j=0;j<40;j++){
 let a=j/20-1,b=(j+1)/20-1;for(let y=lo;y<hi;y+=4){let Y=Math.min(y+4,hi);sheet(c,y,Y,a*width(y),b*width(y),a*width(Y),b*width(Y))}}
 // the lower silver apron sweeps into the side ribs
 for(let side of [-1,1]){
 for(let j=0;j<42;j++){
 let y=j*2,Y=y+2,cut=h=>side*(width(h)-2)*Math.sqrt(Math.max(0,1-Math.max(0,(84-h)/65)**2));let a=cut(y),b=cut(Y)
 for(let i=0;i<12;i++){let x=(t,h,k)=>t+(side*width(h)-t)*k/12;sheet(y<8||y<12&&i<5?glass:silver,y,Y,x(a,y,i),x(a,y,i+1),x(b,Y,i),x(b,Y,i+1),.14)}}
 for(let j=0;j<10;j++){let x=side*(.5+j)*2.45;block(edge,x,.2,depth(x,0)+.23,.116,7.8,.32)}
 }
 // recessed arches at the belt
 for(let x of [-12,0,12])for(let j=0;j<24;j++){let a=j/24,b=(j+1)/24,X=x-4.55+9.1*a,U=x-4.55+9.1*b;paint(ink);g.quad([X,112.42,depth(X,114)+.12],[U,112.42,depth(U,114)+.12],[U,113+2.61*Math.sin(pi*b)**.64,depth(U,114)+.12],[X,113+2.61*Math.sin(pi*a)**.64,depth(X,114)+.12])}
 for(let y of [8,103.65,112,116.86,153])for(let j=-20;j<20;j++){let x=j*width(y)/20,X=(j+1)*width(y)/20;sheet(y===8?edge:silver,y,y+.34,x,X,x,X,.29)}
 // four emblem, machined rim and bevel
 function ring(rad,z){return Array.from({length:112},(_,i)=>[rad*Math.sin(i*pi/56),135+rad*Math.cos(i*pi/56),z])}
 for(let [a,b,c,d,k] of [[11.55,11.55,14.4,17,ink],[11.55,11.37,17,17.21,edge],[11.37,10.59,17.21,17.21,chrome],[10.59,10.48,17.21,14.6,ink]]){paint(k);join(ring(a,c),ring(b,d))}
 function bar(x,y,X,Y,w){g.save();g.translate(x,y,15.96);g.rotate(0,0,Math.atan2(x-X,Y-y));block(chrome,0,0,0,w,Math.hypot(X-x,Y-y),2.76);block(edge,-w*.5+.053,0,1.39,.106,Math.hypot(X-x,Y-y),.08);g.restore()}
 bar(1.41,127.25,1.41,142.98,2.12);bar(-7.02,131.33,6.42,131.33,1.02);bar(-6.52,131.4,1.27,142.47,1.64)
 g.restore()}
 // silver perimeter blades finish above the roof in swept horns
 for(let s of [-1,1]){function fin(y){let w=width(y),t=Math.max(0,(y-153.8)/11.2),d=19.85-18.9*t**3;return [[-2,d],[-.85,d+.47],[.36,d+.38],[1.02,d-.1],[1.29,d-1],[1.29,-d+1],[1.02,-d+.1],[.36,-d-.38],[-.85,-d-.47],[-2,-d],[-2.18,-d+.97],[-2.18,d-.97]].map(([x,z])=>[s*(w+x*(1-t*.86)),y,z])}
 for(let j=0;j<110;j++){let y=j*1.5,a=fin(y),b=fin(y+1.5);for(let i=0;i<12;i++){let k=(i+1)%12;paint(i===4?edge:i===11?deep:silver);g.quad(a[i],a[k],b[k],b[i])}}paint(silver);cap(fin(165));for(let j=-8;j<=8;j++)block(silver,s*22.06,93,j*2,.16,60,.14)}
 for(let y of [103.34,111.6,152.94]){paint(silver);for(let i=-20;i<20;i++){let x=i*width(y)/20,X=(i+1)*width(y)/20;let row=h=>[[x,h,-depth(x,y)],[X,h,-depth(X,y)],[X,h,depth(X,y)],[x,h,depth(x,y)]];let a=row(y),b=row(y+.72);g.quad(...a);g.quad(...b);join(a,b)}}
 for(let s of [-1,1]){block(deep,s*6.3,153.67,0,5,.38,8);block(edge,s*6.3,154,0,.14,5,.14);block(lit,s*6.3,159,0,.19,.21,.19);block(edge,s*3.34,0,15.34,.49,5,1.48);block(ink,s*1.53,.25,15.24,2.98,4.67,.16);block(lit,s*.4,1.43,15.41,.09,1.62,.12)}block(edge,0,4.83,17,13,.56,5.5);block(lit,0,4.91,19.77,12.81,.102,.08)
})}
