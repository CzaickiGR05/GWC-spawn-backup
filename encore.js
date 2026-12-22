import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const local=true,schema='u8',shader=material({}, {},0)
export function mesh(m,l,t){build(m,g=>{g.scale(.32,.32,.32);function neon(b){let c=b?[.84,.14,190]:[.65,.26,351];g.color(...c);g.emissive(...c,2)}function dark(){g.color(.25,.11,305);g.emissive(.4,.18,310,.7)}
let k=t.encore;if(k===1){for(let i=0;i<2;i++){neon(i);g.torus([0,.06+i*.12,0],[0,1,0],1.48-i*.13,.013,72)}return}
if(k===2){for(let i=0;i<4;i++){neon(i%2);g.tube(Array.from({length:27},(_,j)=>{let a=i*1.57+j*.079;return [.78*Math.sin(a),.6+i*.22+j*.01,.78*Math.cos(a)]}),Array.from({length:27},(_,j)=>.03*j/26),6)}return}
if(k===3){for(let i=0;i<12;i++){neon(i%2);g.tube([.21,.27,.31,.39].map((r,j)=>[Math.sin(i*.524+j%2*.1)*r,1.64+Math.cos(i*.524+j%2*.1)*r,0]),.009,5)}return}
for(let s of [-1,1]){for(let i=0;i<2;i++){let x=s*(.22+i*.32),z=-.6+i*.38,y=1-i*.16;dark();g.cylinder([x,y-.26,z],[x,y,z],.201);neon(i);for(let h of [y,y-.25])g.torus([x,h,z],[0,1,0],.201,.014);g.cylinder([x,0,z],[x,y-.26,z],.013)}let x=s*.81;neon(1);g.cylinder([x,0,-.42],[x,1.37,-.42],.013);g.cylinder([x,1.32,-.42],[x,1.38,-.42],.31,.065);neon(0);g.torus([x,1.32,-.42],[0,1,0],.31,.013)}dark();g.cylinder([0,.36,-.85],[0,.36,-.37],.35);neon(0);g.torus([0,.36,-.86],[0,0,1],.35,.024)
},{},{},l)}
on('frame',()=>{for(let w of having('encore'))if(w.encore===1&&w.birth!=null){let r=1+(time.now-w.birth)*(w.crash?66:43);w.size=[r,w.crash?10:3,r]}})
