import {sample} from 'lib/curve'
import {clark} from './clark'
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,bounds=4
export const surfaces={knit:'cdn/texture-fabric.png.pbr.json',boot:'cdn/texture-leather.png.pbr.json',metal:'cdn/texture-brass.png.pbr.json',wool:'cdn/texture-canvas.png.pbr.json'}
const tone=new OffscreenCanvas(384,512),brush=tone.getContext('2d')
brush.fillStyle='#a9755c';brush.fillRect(0,0,384,512)
function blend(x,y,w,h,color){brush.save();brush.translate((.506-x/202)*384,(.471-(y+5)/265)*512);brush.scale(w*1.9,h*1.93);let grad=brush.createRadialGradient(0,0,0,0,0,1);grad.addColorStop(0,color);grad.addColorStop(1,color.slice(0,7)+'00');brush.fillStyle=grad;brush.fillRect(-1,-1,2,2);brush.restore()}
for(let s of [-1,1]){blend(34*s,-3,34,21,'#46212173');blend(45*s,-35,29,25,'#b6473314');blend(12*s,-48,15,8,'#501b1755');blend(30*s,-74,8,9,'#441e1d66')}
blend(0,-98,59,35,'#3e424820');blend(0,-86,26,9,'#4a1c2144')
export const textures={features:{source:tone}}
export const shader=material(surfaces,textures,0,{recolor:Object.keys(surfaces)})
export function mesh(m,l,o){build(m,g=>{let k=o.hope,B='#07569a',T='#207fc1',R='#aa1022',C='#c11129',F='#a9755c',G='#ffbe44',D='#660916',{sin,cos,PI}=Math
function ink(c){return g.surface(c===F?null:c===G?'metal':c===C?'boot':c===R?'wool':'knit',c===R?.24:.15).color(c).roughness(c===G?.32:c===C?.41:.68).metalness(c===G?.64:0)}
function orb(c,x,y,z,a,b,d){ink(c).sphere([x,y,z],[a,b,d],32)}function line(c,P,r=.004){ink(c).tube(P,r,10)}
function form(c,rows){ink(c).smooth();for(let i=1;i<rows.length;i++)g.parametric((u,v)=>{let [y,w,d,z]=rows[i].map((x,j)=>x*v+(rows[i-1][j]||0)*(1-v));return [sin(u*2*PI)*w,y,(z||0)-cos(u*2*PI)*d]},48,2)}
function shield(back){let P=[[-.15,.03],[-.095,.087],[.095,.087],[.15,.03],[0,-.116]];function plate(c,A,z){g.save().translate(0,0,z);ink(c).extrude(A,.008,.0018);g.restore()}plate(G,P,0);plate(back?'#e6a134':R,P.map(([x,y])=>[x*.94,y*.94]),-.005);for(let A of [[[-.06,.066],[.086,.066],[.122,.03],[.099,.008],[.075,.026],[-.065,.054]],[[-.094,.005],[.044,-.025],[.053,-.036],[0,-.09]]])plate(back?R:G,A,-.011)}
if(k===1){form(B,[[0,.158,.105],[.16,.16,.109],[.27,.185,.112],[.4,.239,.14],[.49,.26,.131],[.555,.209,.093],[.599,.083,.08]]);orb(F,0,.651,0,.065,.11,.069);form(B,[[.55,.108,.087],[.622,.084,.083],[.625,.079,.079]])
for(let s of [-1,1]){for(let h of [0,.014])line(T,[[.076*s,.606,-.046],[.094*s,.55-h,-.102],[.189*s,.53-h,-.089],[.247*s,.473-h,-.051]]);line(T,[[.197*s,.361,-.067],[.109*s,.291,-.099],[.095*s,.134,-.095]]);orb(R,.16*s,.548,.045,.097,.044,.079)}
g.save().translate(0,.414,-.142).scale(-1,1,1);shield(false);g.restore();form(R,[[-.12,.043,.05],[-.066,.198,.132],[.032,.19,.133],[.114,.166,.112]]);for(let n=-10;n<10;n++){g.save().rotate(0,n*PI/10,0).translate(0,.102,-.129-.045*sin(n*PI/10)**2);g.translate(-.024*sin(n*PI/10),0,0);ink(G).box([-.028,-.029,-.006],[.028,.029,.009],.004);ink(Math.abs(n)===2?R:'#ed9621').box([-.022,-.022,-.009],[.022,.022,0],.003);g.restore()}}
if(k===2||k===3){g.save().scale(1,1.06,1);clark(g,8,k===3);g.restore()}
if(k===18){let curl=sample([[.012,.118,-.073],[.028,.104,-.092],[.042,.086,-.096],[.05,.067,-.088],[.045,.053,-.087],[.034,.05,-.09],[.027,.056,-.094],[.022,.057,-.094]],38,false);for(let j=-2;j<=2;j++)g.color(j%2?'#1b1920':'#111018').roughness(.62).tube(curl.map(([x,y,z],n)=>[x+j*.002*(1-n/38),y-.34*Math.max(0,y-.063)+.001*j,z]),curl.map((_,n)=>.00015+(.009-.0013*Math.abs(j))*(1-n/38)**1.4),12)}
if(k===4||k===5){let b=k===4;orb(B,0,0,0,b?.095:.067,b?.091:.069,b?.097:.067);form(B,b?[[0,.096,.095],[-.115,.081,.086],[-.192,.078,.081],[-.31,.056,.059]]:[[0,.065,.065],[-.089,.071,.073],[-.229,.047,.049],[-.27,.044,.044]]);for(let s of [-1,1])line(T,[[s*.064,-.017,-.043],[s*.051,-.13,-.053],[s*.03,-.25,-.037]])}
if(k===6)orb(F,0,-.046,0,.038,.066,.056);if(k===7)line(F,[[0,0,0],[0,-.038,0],[.012,-.054,0],[.019,-.054,0]],[.014,.013,.011,.007]);if(k===8){orb(B,0,-.192,0,.102,.251,.116);orb(B,0,-.413,0,.074,.084,.081)}if(k===9){form(B,[[0,.071,.078],[-.13,.058,.061]]);form(C,[[-.069,.081,.089],[-.176,.081,.091,.013],[-.34,.05,.055],[-.426,.064,.07]]);line('#da2534',[[-.061,-.058,-.051],[0,-.112,-.082],[.061,-.058,-.051]],.008);line(R,[[0,-.11,-.082],[0,-.35,-.054]]);orb(C,0,-.433,-.059,.068,.057,.135);ink(D).box([-.067,-.478,-.197],[.067,-.45,.065],.013);for(let i=0;i<12;i++)ink(D).box([-.057,-.486,-.18+i*.02],[.057,-.476,-.169+i*.02],.003)}
if(k>=10&&k<18){function fabric(u,v){let x=2*u-1,n=k-10+v;return [x*(.224+.038*n),-.19*v,.028*cos(x*13)+.009*cos(x*29)+.014*n]};ink(R).parametric(fabric,84,6);for(let u of [0,1])line(D,[fabric(u,0),fabric(u,1)]);if(k===11){g.save().translate(0,-.082,.077).rotate(0,PI,0).scale(-.81,.73,.81);shield(true);g.restore()}}
})}
