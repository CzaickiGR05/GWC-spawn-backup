import {sound} from 'lib/sound'
let cab,inner,panels,q
const smooth=f=>{f=Math.min(1,Math.max(0,f));return f*f*(3-2*f)}
export function installCab(a){function add(y,k){let b=spawn({at:[21,300,y,k?184.51:182.85],passable:!k,towerCab:k});a.push(b);return b}cab=add(6.06,0);inner=[add(6,1),add(6,1)];for(let door of inner){door.at.z=184.27;door.passable=true}panels=[6.06,-18].map(y=>[-1,1].map(s=>{let b=add(y,1);b.at.x=300+s*.75;return b}));q=null}
export function operate(p,v,carried,hint,dt){if(!cab?.at||!panels[0][0]?.at||v.mode!==3||carried){p.inCab=null;q=null;return}
 let {x,y,z}=p.at,lower=y<0,home=lower?-18:6.06
 function label(text,click=true){hint.text=(click?(pointer.touch?'TAP':v.padCheck.label?'△':'E')+'   /   ':'')+text;hint.style='position:absolute;left:50%;z-index:45;bottom:'+(pointer.touch?'52%':'36%')+';transform:translateX(-50%);background:#091523ed;color:#ffe2a1;border:1px solid #baa06e;border-radius:4px;padding:12px;font:bold 13px Arial;white-space:nowrap';return click&&(v.use.pressed||hint.press.pressed)}
 const ding=()=>sound('cdn/sfx-elevator-ding-and-sliding-door.mp3')
 if(!q){p.inCab=null;if(Math.abs(y-home-1)>2||Math.abs(x-300)>2.45||z<184.4||z>189.9||!label('Enter elevator'))return;q={floor:home,start:home,target:lower?6.06:-18,n:lower?1:0,x,z,t:0,state:0};ding()}
 let h=q,t=h.t+=dt,s=h.state,open=1,px=300,pz=183.21,done=false
 function next(i){h.state=i;h.t=0}
 if(s===0){open=smooth(t/.68);let f=smooth((t-.57)/1.16);px=h.x+(300-h.x)*f;pz=h.z+(183.21-h.z)*f;if(t>1.74)next(1)}
 if(s>0&&s<4){let dx=(h.px??300)-300-p.walk.move.right*dt*1.86,dz=(h.pz??183.21)-183.21+p.walk.move.forward*dt*1.86;px=300+Math.max(-1.01,Math.min(1.01,dx));pz=183.21+Math.max(-.64,Math.min(.64,dz));h.px=px;h.pz=pz}
 if(s===1){if(label(h.n?'G   ·   Lobby':'B1   ·   Applied Sciences')){next(2);sound('cdn/sfx-hydraulic-metal-sliding-door-close.mp3')}else if(p.walk.jump.pressed||t>9){next(4)}}
 if(s===2){open=1-smooth(t/.68);if(t>.75){next(3);sound('cdn/sfx-elevator-motor-low-whir-four-seconds.mp3')}}
 if(s===3){open=0;h.floor=h.start+(h.target-h.start)*smooth(t/4);label((h.n?'▲   G':'▼   B1')+'     /     '+Math.round(6.06-h.floor)+' m',false);if(t>=4){h.n=1-h.n;next(4);ding()}}
 if(s===4){open=smooth(t/.67)*(1-smooth((t-1.94)/.75));let f=smooth((t-.6)/.95);px=300+((h.px||300)-300)*(1-f);pz=(h.pz||183.21)*(1-f)+188.26*f;done=t>=1.56}
 cab.at.y=h.floor+.014;for(let j=0;j<2;j++){inner[j].at.y=h.floor;inner[j].at.x=300+(2*j-1)*(.75+1.51*open)}for(let i=0;i<2;i++)for(let j=0;j<2;j++)panels[i][j].at.x=300+(2*j-1)*(.75+(i===h.n?1.51*open:0))
 p.at=[21,px,h.floor+p.size.y*.5+.025,pz];let go=p.motion.move;go.swims=false;go.airborne=false;go.vy=0;go.y=0;p.dip=null;p.waterDrive=false;if(s===0||s===4){go.x=go.z=0;p.rotation.y=s===0?0:Math.PI;}p.inCab=(s!==0||t>1.66)&&(s!==4||t<1.3)?h:null
 if(s===4){mainCamera.eye.look.turn=Math.PI;mainCamera.eye.look.tilt=.08}
 if(done){q=null;p.inCab=null;for(let pair of [inner,panels[h.n]])for(let j=0;j<2;j++)pair[j].at.x=300+(2*j-1)*.75}
}
