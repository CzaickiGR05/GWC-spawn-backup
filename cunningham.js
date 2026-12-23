export const sites=[['Camp Crystal Lake',300,-560],['Alice’s Home',-600,-370],['Jarvis House',1250,-200],['Voorhees Home',-650,540],['Jason’s Shack',-940,60],['Higgins Haven',760,300],['Packanack Lodge',140,620],['Pinehurst',1160,-850],['Crystal Lake Town',-940,1000],['Eternal Peace Cemetery',40,1040],['Camp Forest Green',-1030,-720],['Crystal Lake Dam',-410,-1060],['Blood Ridge Lookout',260,-1320],['Cunningham Railway',1140,840],['Crystal Lake Marina',1770,260],['Blackwood Caverns',-1460,100]]
export const routes=[ [10,11,12,7,2,14,13,9,8,15,10],[10,1,0,7],[0,2,5,6,3,4,1],[3,8],[6,9],[5,14],[4,15]]
export const lines=[];for(let [j,path] of routes.entries())for(let i=1;i<path.length;i++){let [,x,z]=sites[path[i-1]],[,u,v]=sites[path[i]],a=x,b=z+38;for(let k=1;k<=10;k++){let t=k/10,r=Math.sin(t*6.283)*41,c=x+(u-x)*t+r,d=z+38+(v-z)*t-r*.7;lines.push([a,b,c-a,d-b,j===7?2:5]);a=c;b=d}}
let bins=new Map;for(let l of lines){let [x,z,u,v]=l;for(let i=Math.floor((Math.min(x,x+u)-30)/128);i<=Math.floor((Math.max(x,x+u)+30)/128);i++)for(let j=Math.floor((Math.min(z,z+v)-30)/128);j<=Math.floor((Math.max(z,z+v)+30)/128);j++){let k=i*100+j;if(!bins.has(k))bins.set(k,[]);bins.get(k).push(l)}}
export function road(x,z){let d=100;for(let [a,b,u,v,w] of bins.get(Math.floor(x/128)*100+Math.floor(z/128))||[]){let t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v)));d=Math.min(d,Math.sqrt((x-a-u*t)**2+(z-b-v*t)**2)-w)}return d}
const {min,max,sin,cos,sqrt,abs}=Math
export function radius(x,z){return sqrt(x*x+z*z*1.6)}
export function lake(x,z){let r=radius(x,z),n=sin(.014*x+z*.008)*25+18*cos(z*.026-x*.006)+7*sin(.065*x+.05*z),d=r-728+n+85*cos(x*.009+z*.003),edge=2050-r+n*1.9,sw=x< -830&&abs(z)<400,rd=road(x,z),peak=max(0,(-z-700)*.135),h=min(edge*(z>850||x>1650?.12:.6),d*.19,peak+13+n*.15+5*sin(x*.04)*cos(z*.037));if(sw&&edge>20)h=min(h,.8+sin(x*.027+n*.19+z*.013)*2.6+cos(z*.026+x*.015+n*.08)*2.1+n*.08);if(r<420)h=max(h,(94-radius(x+235,z-90)+n*.45)*.3,(42-radius(x-270,z+80))*.36);h=max(-38,h);let flat=peak+2.2;
 if(abs(x-140)<140&&abs(z-620)<140)return shore(x-140,620-z,h,rd);h+=(flat-h)*max(0,min(1,(17-rd)/15));for(let [,a,b] of sites){let t=max(abs(x-a),abs(z-b));if(t<115){let y=max(0,(-b-700)*.135)+2.2;return h+(y-h)*min(1,(115-t)/49)}}return h}

function ease(a,b,t){let q=min(1,max(0,(t-a)/(b-a)));return q*q*(3-2*q)}
function shore(u,d,h,rd){
 const raw=h,blend=ease(134,53,Math.hypot(u,d)),run=ease(1.55,5,abs(u-15)),
 bend=run*(2.8*sin(.16*u)+1.3*cos(.34*u)+.6*sin(.4*d+.13*u)),
 q=d-bend,bank=4.8*(1-ease(9,25,q)),
 steps=min(4.8,max(0,(23.5-d)*.4)),
 dune=(bank-steps)*run+steps,
 ridge=ease(20,43,abs(u))*(1.5+sin(.22*u+.16*d)+.55*cos(.33*d)),
 sand=ease(22,36,d)*(.13*sin(u*.86+d*.21)+.14*cos(.54*d)),
 beach=dune+ridge*(1-ease(13,31,q))+sand-.19*max(0,q-26)-.18*max(0,q-39),
 apron=beach+(2.2-beach)*ease(9,30,-d);
 let y=raw+(apron-raw)*blend;
 for(let [a,b] of [[3,54],[-18,55],[26,55],[-36,-19],[31,4]])y+=(2.2-y)*ease(14,7,max(abs(u-a),abs(-d-b)));
 return y+(2.2-y)*ease(13,2,rd)
}
