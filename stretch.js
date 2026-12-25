import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const shader=material({},{}),local=true,schema='u8',pointerEvents='none'
const red='#ab1014',ink='#0d0d10',gold='#d7500b',skin='#ffbc94',hair='#682619',T=6.283185,{sin,cos}=Math
export function mesh(m,lod,o){build(m,g=>{let i=o.stretch;g.smooth(1.45)
function oval(c,x,y,z,w,h,d){g.color(c).sphere([x,y,z],[w,h,d],32)}
function tube(c,p,r){g.color(c).tube(p,r,12)}
function form(c,rows){g.color(c);let last;for(let [y,w,d,z=0] of rows){let row=[];for(let j=0;j<=48;j++){let a=j*T/48;row.push([w*sin(a),y,z-d*cos(a)]);if(last&&j)g.quad(last[j-1],last[j],row[j],row[j-1])}last=row}}
function spline(a,n=4){let out=[];for(let i=0;i<a.length-1;i++)for(let j=0;j<n;j++){let u=j/n;out.push(a[i].map((x,k)=>{let y=a[i+1][k],p=a[Math.max(0,i-1)][k],q=a[Math.min(a.length-1,i+2)][k];return x+(y-x)*u*u*(3-2*u)+.5*u*(1-u)*((y-p)*(1-u)-(q-x)*u)}))}return out.concat([a[a.length-1]])}
function patch(c,n,l,f){g.color(c);let last;for(let a=0;a<=n;a++){let row=[];for(let b=0;b<=l;b++){row.push(f(a/n,b/l));if(last&&b)g.quad(last[b-1],last[b],row[b],row[b-1])}last=row}}
function shape(c,rows){form(c,spline(rows))}
g.roughness(.57)
if(i===0){shape(red,[[.055,.176,.128,0],[.099,.156,.112,0],[.143,.128,.094,0],[.205,.108,.082,0],[.27,.117,.088,0],[.316,.139,.118,-.014],[.355,.155,.141,-.023],[.382,.162,.135,-.022],[.419,.169,.11,-.009],[.449,.166,.093,0],[.469,.142,.078,0],[.494,.076,.058,0]])
shape(ink,[[-.102,.015,.029,0],[-.079,.101,.094,.006],[-.036,.167,.133,.009],[.007,.197,.143,.009],[.05,.188,.136,.007],[.083,.17,.122,.003],[.11,.151,.109,0]])
shape(gold,[[.092,.162,.118,0],[.096,.162,.118,0],[.123,.144,.106,0],[.127,.14,.103,0]])
shape(ink,[[.475,.13,.076,0],[.489,.101,.069,0],[.503,.059,.053,0],[.513,.056,.052,0]])
shape(skin,[[.504,.055,.051,0],[.535,.049,.048,0],[.59,.058,.056,0]])
let badge=(x,y,d)=>[x,.366+y,-.167+2.8*x*x+7*y*y+.18*y-d];for(let [c,w,h,d] of [[gold,.095,.062,0],[ink,.076,.059,.002]])patch(c,48,10,(a,b)=>badge(w*b*cos(a*T),h*b*sin(a*T),d));patch('#ffb619',8,14,(a,b)=>badge(.026*(a-.5)-.019*b+.012,.064*b-.048,.004));oval('#fff6c9',-.01,.401,-.157,.015,.015,.008)
}else if(i===1){shape(skin,[[-.112,.005,.012,-.077],[-.106,.032,.038,-.06],[-.089,.056,.059,-.048],[-.061,.084,.085,-.025],[-.028,.104,.105,-.009],[.008,.108,.112,-.003],[.055,.106,.109,0],[.105,.074,.079,0],[.125,.005,.005,0]])
shape(skin,[[-.05,.005,.005,-.115],[-.044,.015,.014,-.118],[-.037,.013,.017,-.117],[-.017,.009,.011,-.114],[.004,.006,.008,-.112]])
let face=(x,y,d)=>[x,y,-.116*Math.sqrt(Math.max(.05,1-x*x/.0122))+.72*y*y-d];
for(let s of [-1,1]){patch(ink,36,12,(a,b)=>{let x=a*.108;return face(s*x,.013*a-.006+(.068+.019*sin(a*3.14))*(b-.5)*(1-.7*a**5)+.019*a**6,.005+.009*Math.exp(-a*a*90))});let eye=(a,b)=>{let x=.014+.065*a,y=.012*a-.007+(.016*b-.012*(1-b))*sin(a*Math.PI)**.8;return face(s*x,y,.007+.005*sin(a*Math.PI))};patch('#fff7ef',28,10,eye);g.save().translate(.043*s,0,-.12).rotate(0,-s*.41,0);oval('#8b4824',0,0,0,.013,.014,.003);oval('#251217',0,.002,-.002,.009,.011,.003);oval('#fff',-.004,.006,-.005,.0035,.0035,.001);g.restore();tube(ink,Array.from({length:21},(_,j)=>eye(j/20,1)),.0023);tube('#482018',spline([[.018*s,.033,-.118],[.052*s,.048,-.103],[.084*s,.042,-.076]]),.003)}
for(let l=0;l<2;l++)tube(l?'#a13a32':'#d86856',spline([[-.026,-.063,-.107],[-.01,-.068,-.112],[.006,-.068,-.113],[.021,-.065,-.109],[.031,-.059,-.106]]).map(([x,y,z])=>[x,y+l*.004,z]),Array.from({length:17},(_,j)=>.0006+.0036*sin(j*Math.PI/16)))
}else if(i===2){g.roughness(.42);oval("#712719",0,.077,.008,.122,.08,.127);let hairAt=(a,b,d)=>{let r=(.151+.008*sin(8*a+2*b)+.002*sin(24*a+4*b)+d)*sin(Math.min(1,b*1.57)*1.57),v=Math.max(0,cos(a)),edge=-.122+.191*v**3-.027*sin(3*a)*v;return [.029*(1-b)+r*sin(a),.166+(edge-.166)*b**1.65,.029-r*cos(a)+.034*b**4]};patch('#652414',96,32,(a,b)=>hairAt(a*T,b,0));for(let s of [-1,1])for(let j=0;j<13;j++){let u=j/12;let p=spline([[.047,.119,-.08+.099*u],[.009+s*.033,.141-.026*u,-.089+.1*u],[s*.09,.106-.016*u,-.105+.135*u],[s*.128,.052,-.066+.15*u],[s*.143,-.028,-.019+.145*u],[s*(.115+.027*u),-.102+.021*u,.022+.11*u],[s*.088,-.111,.052+.083*u]]);tube(['#752914','#81321b','#692415'][j%3],p,p.map((_,i)=>.003+.03*sin(i/24*Math.PI)**.55))}
for(let j=0;j<9;j++){let u=j/8,p=spline([[.061,.111,-.081],[.026,.091+.043*u,-.113],[-.029,.059+.052*u,-.124],[-.084,.042+.034*u,-.095],[-.117,.021,-.055]],6);tube(['#782815','#8c391e','#803019'][j%3],p,p.map((_,i)=>.004+.012*sin(i/24*Math.PI)))}
}else if(i===7){oval(ink,0,-.029,0,.023,.046,.037);for(let j=0;j<4;j++){let z=(j-1.5)*.016;let l=.135-.008*Math.abs(j-1)-.009*(j===3);tube(ink,spline([[0,-.048,z],[0,-.082,z*1.11],[.004,-l+.018,z*1.13],[.01,-l,z*1.12]]),.008);oval(ink,.01,-l,z*1.12,.008,.008,.008)}tube(ink,spline([[0,-.022,-.021],[.005,-.046,-.043],[.014,-.079,-.049]]),.011)
}else if(i===8){shape(ink,[[.064,.034,.039,0],[.012,.033,.04,0],[-.028,.037,.052,-.013],[-.045,.036,.059,-.023],[-.052,.029,.043,-.048],[-.072,.045,.073,-.099],[-.091,.042,.076,-.107],[-.1,.034,.066,-.105]]);tube(ink,[[0,-.031,.017],[0,-.063,.021],[0,-.10,.023]],[.022,.012,.01])}
else if(i===9){for(let a=0;a<64;a++)for(let j=0;j<12;j++){let f=(k,l)=>{let u=k*T/64,v=l/12;return [v*cos(u),.56*(1-v*v)+.03*v*sin(8*u),.72*v*sin(u)]};g.color(j>10?ink:red).quad(f(a,j),f(a+1,j),f(a+1,j+1),f(a,j+1))}}
else if(i===10){g.emissive('#fd63c2',.16).color('#a5b4cc').metalness(.65).box([-1,0,-3],[1,1.87,3],.42);g.color('#182342').box([-1.014,.66,-3.02],[1.014,1.59,3.02],.31);for(let s of [-1,1]){for(let k=-2;k<=2;k++)g.emissive('#fff',0).color('#738199').box([s*1.014-.04,.55,k],[s*1.014+.04,1.7,k+.1],.03);for(let n=0;n<18;n++){let x=s*(1+.04*n),z=2.8-.32*n;g.emissive('#ffa12c',3).cylinder([x,.1,z],[x+.16*s,.05+.4*(n%3),z+.53],.015,.001,5)}g.emissive('#ff388a',3).box([s*.92,.13,-3],[s*.92+.04,.22,3]);g.emissive('#bf54ff',2).box([s*.68,-.22,-14],[s*.68+.06,-.1,8])}}
})}
