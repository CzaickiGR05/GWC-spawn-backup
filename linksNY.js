// centre lines, half-open approaches; fifth number = crest above tide
export const jerseyRoads=[[-1080,-200,-440,-200,25],[-1080,-200,-1520,-200],[-1520,-990,-1520,310],[-1520,310,-1760,310],[-1760,310,-1760,95],[-1650,-640,-1390,-640],[-1650,-820,-1390,-820],[-1590,-940,-1450,-940]]
export const links=[...jerseyRoads,[-320,880,160,880,20],[160,880,320,880],[320,360,320,1050],[320,480,1160,480],[1160,480,1160,160],[1160,160,1200,160],[960,480,960,1050,12],[960,1050,1110,1050],[1110,1050,1110,1260,9],[1110,1260,650,1364],[120,-360,120,-441],[120,-441,294,-441],[294,-441,294,-806,12],[294,-806,294,-1440],[294,-1440,720,-1440],[294,-806,70,-806],[70,-806,70,-1050],[-12,-1050,70,-1050,4],[-12,-1050,-51,-789],[-40,-440,40,-440],[40,-440,40,-395],[-200,-360,-200,-440],[-200,-440,-40,-440]]
export const parkway=makeLoop()
function makeLoop(){let parkway=[]
function bend(A,B,C,D,N){let p=A;for(let i=1;i<=N;i++){let t=i/N,k=1-t,q=A.map((a,j)=>Math.round(10*(a*k*k*k+3*B[j]*k*k*t+3*C[j]*k*t*t+D[j]*t*t*t))/10);parkway.push([...p,...q]);p=q}}
bend([-320,880],[-545,879],[-393,995],[-592,1082],10)
bend([-592,1082],[-685,1122],[-710,1296],[-889,1332],9)
bend([-889,1332],[-1030,1358],[-791,1053],[-718,1006],10)
bend([-718,1006],[-649,960],[-628,843],[-464,930],8)
return parkway}
links.push(...parkway)
export function highway(x,z){let best=100,H=.21;for(let [a,b,c,d,h] of links){if(x<Math.min(a,c)-96||x>Math.max(a,c)+96||z<Math.min(b,d)-96||z>Math.max(b,d)+96)continue;let u=c-a,v=d-b,t=Math.min(1,Math.max(0,((x-a)*u+(z-b)*v)/(u*u+v*v))),r=Math.hypot(x-a-t*u,z-b-t*v);if(r<best){best=r;H=.21+(h||0)*Math.sin(Math.PI*t)**2}}return [best,H]}
function streets(rows){return rows.map(([a,b,c,d])=>`{let v=vec2f(${(c-a).toFixed(2)},${(d-b).toFixed(2)});let q=p-vec2f(${a.toFixed(2)},${b.toFixed(2)});let r=length(q-v*clamp(dot(q,v)/dot(v,v),0.,1.));if(r<dist.x){dist=vec2f(r,dist.x);}else{dist.y=min(dist.y,r);}}`).join('\n')}
export const linkWG=streets(links.slice(0,-parkway.length))+'if(p.x< -300.&&p.y>810.){'+streets(parkway)+'}'
export const crossings=[...links.filter(l=>l[4]),...[40,-120,200].map(z=>[129,z,271,z,7.6])]
export function spanAt(x,z){for(let [a,b,c,d,h] of crossings){if(x<a-11||x>c+11||z<Math.min(b,d)-11||z>Math.max(b,d)+11)continue;let t=a===c?(z-b)/(d-b):(x-a)/(c-a);if(t>=0&&t<=1&&Math.abs(a===c?x-a:z-b)<=11.8)return .35+h*Math.sin(Math.PI*t)**2}return -100}
