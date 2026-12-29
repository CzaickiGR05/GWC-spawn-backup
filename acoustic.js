import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true
export const shader=material({}, {},0,{fragment:`let p=c.local*420.;let grain=sin(p.y+sin(p.x*.6)+sin(p.z*.25));let rim=1.-abs(dot(normalize(camera.at-c.at),s.normal));s.color*=.92+.08*grain; s.emissive+=s.color*(.12+.35*rim*rim);`})
export function mesh(m,l,t){build(m,g=>{let i=t.acoustic,D='#192032',G='#087754',F='#45be8a',P='#a29bb0',B='#545369',S=Math.sin,C=Math.cos,T=6.283185
function paint(c){return g.color(c).roughness(c===G?.29:.44).metalness(c===G||c===F?.55:.1)}function line(c,a,r){paint(c).tube(a,r,10)}function egg(c,x,y,z,a,b,d){paint(c).sphere([x,y,z],[a,b,d],32)}
if(i===1){egg(D,0,.27,0,.228,.36,.146);egg(G,0,.52,0,.352,.232,.19);egg(D,0,.025,0,.179,.142,.137)
for(let s of [-1,1]){for(let n=0;n<22;n++){let y=.06+n*.021;line(n<13?'#323748':n%3?G:F,[[0,y,-.14],[s*.13,y+.038,-.135],[s*(.19+n*.005),y+.105,-.065],[s*.175,y+.06,.12],[0,y,.162]],[.003,.011,.015,.012,.004])}for(let n=0;n<8;n++)line(G,[[0,.35+n*.024,-.19],[s*.18,.46+n*.024,-.159],[s*.298,.53+n*.012,-.092]],[.006,.018,.004])}
egg(D,0,.45,-.19,.119,.119,.036);g.emissive('#43ffa9',2).color('#99ffde').torus([0,.45,-.215],[0,0,1],.097,.01,40);g.translate(0,.45,-.228).lathe([[.067,-.046],[.041,-.018],[.035,.03],[.02,.05],[.008,.067],[0,.07]],28);g.sphere([0,-.058,0],.014)}
if(i===2){function skull(u,v){let x=2*u-1,r=Math.sqrt(Math.max(0,1-x**4)),a=T*v,h=.055*S(x*3.6)**2;return [.416*x,h+r*.194*C(a),.21*r*S(a)+.064*x*x]}
paint(P).parametric(skull,70,48);egg(B,0,-.067,-.053,.212,.164,.164)
for(let s of [-1,1])for(let n=0;n<10;n++){let path=[],rs=[];for(let k=0;k<=32;k++){let u=k/32,x=u*(.99-.013*n),y=.053*S(x*3.6)**2+.073*S(x*4.15)-.122+n*.024,z=-.21*Math.sqrt(Math.max(.02,1-x**4-((y-.055*S(x*3.6)**2)/.194)**2))+.064*x*x;path.push([s*x*.416,y,z-.009]);rs.push(.004+(.009+.006*S(n*2))*S(u*3.14))}line(n%3?'#c7bfd0':B,path,rs)}
for(let s of [-1,1])for(let n=0;n<5;n++){let x=s*(.26+n*.029);line(P,[[x,.114,-.09],[x,.04,-.093],[x,-.066,-.078],[x*.96,-.192+n*.011,.011]],[.021,.034,.028,.002])}}
if(i===3)egg('#83778b',0,-.188,-.134,.126,.058,.085)
if(i>=4&&i<=7){let leg=i>=6,h=[.45,.47,.44,.412][i-4],w=[.095,.071,.113,.072][i-4];for(let n=-1;n<10;n++){let path=[],rs=[];for(let k=0;k<=16;k++){let u=k/16,r=w*(.6+.45*S(u*4)+.24*u),a=n*T/10+u*.79;path.push([n<0?0:r*C(a),.04-u*(h+.07),.054*S(6*u)+(n<0?0:r*S(a))]);rs.push(n<0?r:.012*S(3.14*u)+.002)}line(leg?n<0?D:'#30394d':n%3?G:F,path,rs)}}
if(i===8){egg(D,0,-.042,-.033,.067,.084,.085);for(let k=-1;k<=1;k++)line('#384659',[[0,0,0],[.046*k,-.06,-.073],[.114*k,-.126,-.171+.065*k*k],[.139*k,-.127,-.22+.06*k*k]],[.039,.033,.03,.009])}
if(i===9)egg(G,0,-.055,0,.043,.091,.067)
if(i===10||i===11){line('#548477',[[0,0,0],[0,-.087,0],[.018,-.148,0],[.022,-.176,0]],[.021,.015,.012,.021]);if(i===11)g.emissive('#12ff87',4).torus([0,-.032,0],[0,1,0],.024,.009)}
})}
