const blue='#1263cc',rim='#053171',ink='#071428',chrome='#cedbe6',steel='#566d88',gold='#ffcf21',red='#d41128',ice='#89eeff',P=Math.PI
export function jet(g,k){
function paint(c){return g.color(c).metalness(c===chrome?.79:.36).roughness(c===chrome?.235:.31)}
function box(c,x,y,z,w,h,d,b=.025){paint(c).box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],b)}
function rod(c,x,y,z,d,r,q=r){paint(c).cylinder([x,y,z],[x,y,z+d],r,q,40)}
function mark(){let outline=[[-1,.28],[-.69,.62],[.69,.62],[1,.28],[0,-.71]];for(let [c,r,z] of [[ink,1.05,0],[red,1,.027],[gold,.86,.052]]){g.save().translate(0,0,z);paint(c).extrude(outline.map(([x,y])=>[x*r,y*r]),.04,.012);g.restore()}g.save().translate(0,0,.078);paint(red).extrude([[-.82,.23],[-.63,.5],[-.3,.55],[-.54,.35],[-.48,.23],[.42,.13],[.62,.04],[.15,-.44],[-.15,-.44],[-.46,-.15],[.08,-.24],[.23,-.14],[.13,-.09],[-.59,-.01]],.036,.01);paint(red).extrude([[.08,.54],[.63,.52],[.79,.32],[.53,.24],[.46,.4]],.036,.006);g.restore()}
if(k===222){box(ink,0,0,.06,.74,.15,.67,.07);box(ink,0,.31,.34,.76,.76,.17,.07);for(let s of [-1,1]){box(red,s*.32,.33,.24,.084,.72,.16);box(steel,s*.3,.02,0,.13,.2,.66)}return}
if(k===223){for(let s of [-1,1]){let x=s*.244;paint(steel).cylinder([x,-.32,-.14],[x,0,0],.043,.026);box(ink,x,0,0,.075,.2,.09);box(red,x,.1,0,.065,.023,.064,.01)}return}
if(k===224){box(steel,0,0,0,.53,.64,.63,.09);for(let j=-1;j<=1;j++)box(chrome,j*.17,0,.02,.16,.68,.54,.05);for(let i=0;i<4;i++){let y=(i-1.5)*.169;box(ink,0,y,-.32,.51,.174,.19,.054);for(let j=-1;j<=1;j++){box(chrome,j*.168,y,-.37,.161,.16,.24,.052);rod(chrome,j*.168,y,-.494,.02,.041)}}box(chrome,.257,.163,-.171,.17,.33,.44,.07);return}
if(k===225){rod(steel,0,0,0,1,.164);for(let i=0;i<6;i++)rod(chrome,0,0,i/6,.151,.178+i*.012);return}
if(k===226){g.emissive(ice,3);rod(ice,0,0,0,1,.23,.002);return}
if(k===227){paint('#ff8c35').emissive(gold,1.5).torus([0,0,0],[0,0,1],.96,.012,64);return}
if(k===228){paint(ice).emissive(ice,4).sphere([0,0,0],[.15,.055,.058]);return}
if(k===229){paint(ice).emissive(ice,2).torus([0,1.33,0],[0,1,0],1,.018,80);return}
// longitudinal sections with recessed cockpit
let rings=[[-3.3,.02,.72,.025],[-3.19,.55,.74,.24],[-2.95,.91,.76,.38],[-2.5,1.23,.79,.48],[-1.8,1.45,.8,.57],[-1.17,1.55,.8,.61],[0,1.64,.81,.65],[1.2,1.5,.83,.63],[2,1.16,.86,.55],[2.73,.57,.88,.37],[2.93,.012,.88,.03]]
for(let i=1;i<rings.length;i++){let [z,w,y,h]=rings[i-1],[Z,W,Y,H]=rings[i];for(let j=0;j<5;j++){let e=[-3.14159,-1.83,-1.72,1.72,1.83,3.14159];for(let n=0;n<60;n++){let pt=(a,d)=>[(w+(W-w)*d)*Math.sin(a),y+(Y-y)*d+Math.cos(a)*(h+(H-h)*d),z+(Z-z)*d],a=e[j]+n*(e[j+1]-e[j])/60,b=a+(e[j+1]-e[j])/60,q=pt((a+b)/2,.5);if(q[1]>1&&q[0]**2+(q[2]/1.35)**2<.83)continue;paint(j===1||j===3?ink:blue).quad(pt(a,0),pt(b,0),pt(b,1),pt(a,1))}}}
g.save().rotate(0,Math.PI,0).translate(0,1.35,2.19).rotate(-1.38,0,0).scale(.83,.98,.82);mark();g.restore()
g.save().scale(1,1,1.35);paint(rim).torus([0,1.33,0],[0,1,0],.97,.11,72);paint(red).torus([0,1.38,0],[0,1,0],.97,.046,80);g.restore();box(ink,0,.62,0,1.51,.24,2.22);box(steel,0,1.24,-.85,1.29,.22,.37);for(let i=-5;i<=5;i++){g.save().emissive(i%3?ice:red,1);box(i%3?ice:red,i*.102,1.26,-.66,.065,.09,.021,.006);g.restore()}
g.save().rotate(0,-P/2,0);paint(blue).extrude([[1,1.19],[2.01,2.83],[3.27,2.92],[3.5,.85],[2,.81]],.23,.048);g.restore()
for(let s of [-1,1]){g.save().translate(s*.135,2.32,2.63).rotate(0,s*P/2,0).scale(.5,.54,.5);mark();g.restore();for(let j=0;j<4;j++)box(j%2?rim:blue,s*.127,1.64+j*.05,2.61,.056,.046,1.42,.009)
g.save().scale(s,1,1);g.save().translate(0,.85,0).rotate(-P/2,0,0);paint(blue).extrude([[.73,.64],[1.54,.45],[3.39,-.47],[3.32,-2.95],[1.23,-2.46]],.62,.104);g.restore();box(ink,2.51,.86,-.08,1.46,.43,.19);for(let i=0;i<13;i++)box(rim,1.9+i*.104,.86,-.18,.045,.39,.12,.012);for(let j=0;j<6;j++)box(ink,3.05,1.16,1.9+j*.103,.4,.021,.054,.01);box(rim,3.36,.8,1.72,.06,.083,2.19);for(let x of [2.15,2.87]){rod(ink,x,.86,2.58,.43,.362,.324);rod(steel,x,.86,3,.06,.31);g.save().emissive(ice,2);rod(ice,x,.86,3.06,.03,.247);g.restore()}
for(let j=0;j<2;j++){box(rim,1.45,1.065,-1.08+j*.6,.19,.39,.54,.065);box(blue,1.466,1.082,-1.08+j*.6,.18,.35,.49,.063);box(steel,1.568,1.06,-1.08+j*.6,.025,.086,.16,.01)}rod(rim,1.666,.74,-1.45,1.65,.35,.43);rod(steel,1.666,.74,-1.5,.137,.31);if(k===221){g.save().translate(1.666,.74,-2.82).scale(1,1,1.41);jet(g,225);g.restore();g.save().translate(1.666,.74,-3.09).rotate(0,0,P);jet(g,224);g.restore()}g.restore()}
if(k===221){g.save().translate(0,.94,.17);jet(g,222);g.restore();g.save().translate(0,1.38,-.4);jet(g,223);g.restore()}}
