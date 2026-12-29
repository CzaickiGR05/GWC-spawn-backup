import {equipped} from './outfits'
import {smith} from './smith46'
import {sound} from 'lib/sound'
const {min,max,sin,cos,hypot:H}=Math
export function butterfly(p,j,I,targets,hurt,area,aim,at,r,x,z,t,m,v,d){let O=at(),play=f=>sound(f,p,{gain:.58}),dist=b=>b.o.at?H(b.o.at.x-O[1],b.o.at.y+b.h-O[2],b.o.at.z-O[3]):999,fx=(n,A,S=1,R=[0,r,0],life=.051)=>spawn({chrome46:n,at:A,passable:true,size:[S,S,S],rotation:R,ends:t+life}),boom='cdn/sfx-sonic-boom-metal-helmet-ring.mp3';j.ammo??=7
if(I.ultimate&&v.charge>=100&&!(j.um>t)){j.um=t+3.6;j.blast=true;v.charge=0;j.r=r;play('cdn/sfx-deep-alien-cavern-rumble-shimmering-swarm.mp3')}
if(j.um>t){let l=t+3.6-j.um,u=min(1,l*2,j.um-t),a=j.r,F=(X,Y,Z)=>at(X*cos(a)-Z*sin(a),Y,-X*sin(a)-Z*cos(a));fx(23,F(0,4,9),u,[0,a,0]);for(let i=0;i<44*detail;i++){let q=(l*.52+i*.37)%1;fx(22,F(sin(i*51+q)*q*11,4-4*q+sin(t*5+i),9-q*13),u,[t*11+i,a,t+i])}if(l>2&&j.blast){j.blast=false;area(O,21,330,7,true,new Set());play('cdn/sfx-huge-blast-glam-rock-electric-guitar-power-chord.mp3');spawn({at:O,color:[.72,.2,230],'light/lamp':{range:22,intensity:650},ends:t+.18,passable:true})}if(l>2)fx(25,O,(l-2)*16);return}
if(I.fight&&!(j.swing>t)){if(m.airborne){j.drop=true;m.vy=-33}else{j.combo=j.swing>t-.7?(j.combo+1)%3:0;j.swing=t+.5;j.connect=t+.21;p.rotation.y=r;play('cdn/sfx-fast-whoosh.mp3')}}if(j.connect&&j.connect<t){j.connect=0;area(at(x,0,z),1.88,21+12*j.combo,1+j.combo);play(['cdn/sfx-meaty-punch-thud.mp3','cdn/sfx-sharp-metal-sign-clang.mp3','cdn/sfx-tomahawk-cleave.mp3'][j.combo])}
if(j.drop){if(m.airborne)m.vy=-35;else{j.drop=false;j.land=t+.44;j.wave=t;for(let b of targets())if(dist(b)<=5.5)hurt(b,77,1.2,6);play(boom)}}
if(I.trick||I.holding)j.tap??=t
if(j.tap!=null){if(t-j.tap>.38){if(!j.held){j.scan=t+6;j.held=true;play('cdn/sfx-crystalline-sonar-ping.mp3')}}if(!I.holding){if(!j.held&&!(j.cd>t)){j.wave=t;j.guard=t+.65;j.cd=t+3;j.boom=t+.69;area(O,6,44,4);play(boom);j.bird=t;j.target=targets().filter(b=>!b.box&&dist(b)<22).sort((a,b)=>dist(a)-dist(b))[0];play('cdn/sfx-bald-eagle-screech-wing-flaps.mp3')}j.tap=null;j.held=false}}
if(j.reflect){j.reflect=false;area(O,12,24,1)}if(t-j.wave<.46)fx(equipped(p,smith).slot===7?28:24,O,Math.max(.02,(t-j.wave)*15),[0,r+2*(t-j.wave),0])
if(j.scan>t){fx(25,O,(t+6-j.scan)%1*19);for(let o of [...targets().map(b=>b.o),...near(p,30,'motorArt')])if(o.at&&H(o.at.x-O[1],o.at.z-O[3])<32)spawn({at:[o,0,.7,0],passable:true,echoMark:true,ends:t+.05})}
if(H(m.x,m.z)>.1||I.fire||I.fight||I.trick)j.rest=t;j.rest??=t
let q=t-j.bird,idle=(t-j.rest)%28>15&&!raycast(O,[0,1,0],12,p);if(q<2||idle){let b=j.target,u=b?.o.at,L=q-1,A=q<2?u?[O[0],u.x+L*5,u.y+1+L*L*8,u.z+3*L]:at(x*5+L*6,1+L*L*6,z*5):at(6*cos(t),5,6*sin(t));fx(20,A,1,[0,q<2?-2.11:-t+3.14,0]);for(let s of [-1,1])fx(21,A,1,[0,q<2?-2.11:-t+3.14,(s<0?3.14:0)+s*.46*sin(t*13)]);if(q>=1&&q<2&&u&&!j.dived){hurt(b,38,1.5,2);j.dived=true}if(q<1)j.dived=false}
if(j.reload&&t>=j.reload){j.ammo=7;j.reload=0}if(I.reload&&j.ammo<7&&!j.reload){j.reload=t+1.1;play('cdn/sfx-pistol-magazine-reload-slide-click.mp3')}
if(I.aim||I.fire||j.reload){p.rotation.y=r;j.ready=t+.42;if(I.fire&&!j.reload&&j.ammo&&!(j.shot>t)){j.shot=t+.33;p.shotAt=t;j.ammo--;let B=aim(95);for(let b of targets()){let u=b.o.at;if(u&&H(u.x-B[1],u.y+b.h-B[2],u.z-B[3])<b.r+.15){hurt(b,57,.66,1);break}}fx(27,at(x*.94,.5,z*.94),1,[0,r,0],.07);j.shell=t;play('cdn/sfx-thunderous-heavy-pistol-gunshot-outdoor-echo-brass-clink.mp3')}}if(t-j.shell<.52){let l=t-j.shell;fx(26,at(x*.55-z*l*2,.45+2*l-6*l*l,z*.55+x*l*2),1,[l*17,r,l*22])}}
import {raycast} from 'lib/ray'
