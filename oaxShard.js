export function shard(g,far,r){const {sin,cos}=Math
function c(t){g.color(t).emissive(t,.115)}
function b(t,x,y,z,w,h,d){c(t);g.box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2],.008)}
function pole(t,x,y,z,w,h,u=w,n=9){c(t);g.cylinder([x,y,z],[x,y+h,z],w,u,n)}
const och='#efa957',ox='#ab4a24',roof='#b83a23',lime='#ffe8ba',dark='#482437',leaf='#237253',sun='#ffb431'
for(let j=0;j<(far?17:35);j++){let a=j*2.4,d=Math.sqrt(j/(far?17:35))*1.12,x=d*sin(a),z=d*cos(a),h=.36+r()*.43+(.98-d)*.69;pole(j%2?'#884122':'#643031',x,-h,z,.038,h-.08,far?.43:.29,5)}
pole('#0dbbca',0,-.125,0,1.34,.135,1.34,28);pole(och,0,.01,-.16,1.19,.09,1.14,22)
for(let j=0;j<15;j++){let x=sin(j*2.4)*.83,z=cos(j*2.4)*.57-.28;pole(j%3?ox:'#e18338',x,.07,z,.29,.11+r()*.29,.18,6)}
for(let j=0;j<5;j++)pole(['#a04932','#ca642d','#e29141','#eba865',lime][j],.69,.2+j*.213,-.42,.38-j*.052,.26,.31-j*.047,7)
for(let j=0;j<5;j++)pole('#a6502e',.69+sin(j*1.2)*.3,.22,-.42+cos(j*1.2)*.23,.13,.38+.35*r(),.066,6)
b(lime,-.55,.11,.23,.66,.4,.43);b(roof,-.55,.51,.23,.71,.065,.5);b(lime,-.55,.11,.44,.54,.51,.125);b(dark,-.55,.11,.511,.102,.219,.023);b(lime,-.55,.62,.44,.14,.058,.094);b(dark,-.55,.66,.44,.012,.106,.023);b(dark,-.55,.728,.44,.057,.012,.023)
for(let x of [-.794,-.306]){b('#dbc08e',x,.125,.44,.167,.464,.168);b('#9a3524',x,.589,.44,.166,.225,.164);b(dark,x,.616,.529,.071,.135,.018);for(let y of [.58,.81])b(lime,x,y,.44,.193,.023,.199);pole('#857656',x,.829,.44,.088,.096,.032);pole(lime,x,.92,.44,.022,.054);b(dark,x,.97,.44,.011,.095,.013);b(dark,x,1.027,.44,.058,.012,.013)}
pole('#b21d24',.31,.1,.42,.455,.31,.455,10);pole(lime,.31,.411,.42,.47,.034,.47,10);pole('#148699',.31,.446,.42,.41,.055,.28,10)
b('#f9d7a0',.31,.101,.837,.63,.28,.08);b('#e62224',.31,.351,.88,.7,.087,.046);for(let j=-1;j<=1;j++)b(dark,.31+j*.157,.111,.884,.107,.19,.025)
if(far)return
for(let j=0;j<11;j++){let x=r()*1.85-.89,z=r()*.84-.25;if(Math.abs(x-.27)<.48&&z>0)continue;pole(leaf,x,.12,z,.03,.26);b(leaf,x,.255,z,.15,.04,.045);pole(leaf,x+.06,.27,z,.021,.08)}
for(let i=0;i<=16;i++){let x=i*.098-.85,y=.845-.17*sin(i*.196);if(!i||i===16)pole(dark,x,.11,.685,.012,.75);b([sun,'#dd297b','#29cbc3','#df2a23'][i%4],x,y,.685,.08,.064,.009)}
// The bird and pollen occupy a separate local height band for animation.
for(let i of [-1,1]){c('#763618');g.tri([.69,1.48,-.4],[.69,1.48,-.5],[.69+.215*i,1.54,-.385]);c(sun);g.tri([.69,1.48,-.4],[.69+.2*i,1.54,-.39],[.69+.08*i,1.49,-.35])}pole(sun,.69,1.47,-.45,.033,.054)
for(let i=0;i<32;i++){c('#ffcc55');g.sphere([r()*2.1-1,2+r(),r()*1.6-.8],.011,5)} }
export const breeze=`if(miniature(k)==10.){var p=v.at;let a=camera.time*1.43;if(p.y>1.99){p.y-=1.56+.13*sin(p.x*20.+a);p.x+=.23*sin(a+p.z*3.);}else if(p.y>1.45){let q=p.xz-vec2f(.69,-.45);p=vec3f(.69+cos(a)*(.48+q.x)-q.y*sin(a),p.y+.08*sin(a*2.)+.32*abs(q.x)*sin(9.*a),-.45+sin(a)*(.48+q.x)+q.y*cos(a));}else if(p.z>.67&&p.z<.70&&p.y>.64){p.z+=.035*sin(p.x*13.+a*4.);}c.at=toWorld(p,k);}`
