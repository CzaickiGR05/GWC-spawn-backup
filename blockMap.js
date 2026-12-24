import {smokedPanel} from './colliderUI'
import {touchFX,focusFX,enter,wheelFX} from './kinetic'
import {sites,ground,mat} from './overworld'
import {colors,structures} from './blocks'
export let islandCard
let started=false
export function renderIsland(){if(started)return;started=true;let c=new OffscreenCanvas(720,600),g=c.getContext('2d');g.fillStyle='#83cbff';g.fillRect(0,0,720,600);let rows=[];for(let z=-245;z<240;z+=4)for(let x=-243;x<244;x+=4){let y=ground(x,z);rows.push([x,y-3,z,4,3,4,mat(x,z,y)])}structures((...a)=>rows.push(a));for(let [x,y,z,w,h,d,k] of rows.sort((a,b)=>a[2]-b[2]||a[1]-b[1])){let X=360+(x-42-w/2)*5,Y=340+(z-14)*2.2-(y+h)*4;g.fillStyle='#'+colors[k];g.fillRect(X,Y,w*5+1,h*4+d*2.2);g.fillStyle='#0004';g.fillRect(X,Y+d*2.2,w*5+1,h*4)}c.convertToBlob().then(b=>islandCard=URL.createObjectURL(b))}
function print(){let c=new OffscreenCanvas(560,560),g=c.getContext('2d');for(let x=-280;x<280;x+=2)for(let z=-280;z<280;z+=2){let y=ground(x,z);g.fillStyle=y< -1?'#194561':'#'+colors[mat(x,z,y)];g.fillRect(280+x,280+z,2,2)}structures((x,y,z,w,h,d,k)=>{g.fillStyle='#'+colors[k];g.fillRect(x+280-w/2,z+280-d/2,w,d)});url='pending';c.convertToBlob().then(b=>url=URL.createObjectURL(b))}
let panel,root,marks,title,go,exit,arrow,url,idx=0
export function blockMap(p,n){if(p.at.space!==10||p.voyage.mode!==5){if(root)destroy(root);root=null;return}let w=Math.min(canvas.width*.96,Math.max(160,canvas.height-149)),pos=(x,z)=>`position:absolute;left:${50+x/5.6}%;top:${50+z/5.6}%;transform:translate(-50%,-50%);`,box=(style,text)=>spawn({style,text,press:{}});if(!root){if(!url)print();marks=sites.map(([name,x,z],i)=>box('',w>750?name:String(i+1)));arrow=box('','◆');title=box('position:absolute;top:2%;z-index:3;font:bold 17px Arial','');go=box('padding:13px;background:#155372','ENTER   /   TRAVEL');exit=box('padding:13px;background:#28424e','BACK');root=spawn({style:enter()+';position:absolute;inset:0;'+smokedPanel+'display:flex;align-items:center;justify-content:center;font:bold 13px Arial;',children:[title,panel=spawn({style:'',children:[...marks,arrow]}),spawn({style:'position:absolute;bottom:3%;display:flex;gap:16px;',children:[exit,go]})]})}panel.style=`position:relative;width:${w}px;height:${w}px;background:url(${url}) center/cover;`;if(n.left||n.up||n.right||n.down)idx=(idx+(n.left||n.up?9:1))%10;marks.forEach((m,i)=>{if(m.press.pressed)idx=i;m.style=touchFX+(idx===i?focusFX:'')+';'+pos(sites[i][1],sites[i][2])+`padding:5px;background:${idx===i?'#cf452e':'#102330'};border:1px solid #fdc78a;white-space:nowrap;`});arrow.style=pos(p.at.x,p.at.z)+'color:cyan;pointer-events:none';let [name,x,z]=sites[idx];title.text='MINECRAFT   /   '+(idx+1)+'   '+name;if(n.back||n.pause||p.voyage.map.pressed||exit.press.pressed)return 0;if(n.ok||go.press.pressed){let X=x,Z=z+[62,9,11,22,6,8,8,12,7,8][idx],Y=idx===6?1.34:0;p.at=[10,X,ground(X,Z)+1.1,Z];p.motion.move.vy=0;p.rotation.y=Y;for(let c of having('eye'))c.eye.look.turn=Y;return 0}return -1}let captured=false,exposed=0
on('frame',(_,dt)=>{
 if(captured)return
 let c=mainCamera,a=c?.at
 if(a?.space!==10||Math.abs(a.x-42)>4||a.z<57||a.z>73||Math.cos(c.rotation.y)<.97||c.rotation.x<.07||c.rotation.x>.38){exposed=0;return}
 exposed+=dt;if(exposed<1.3)return
 captured=true
 createImageBitmap(canvas,{hud:false}).then(im=>{let t=new OffscreenCanvas(768,700),g=t.getContext('2d'),w=Math.min(im.width,im.height*768/700);g.drawImage(im,(im.width-w)/2,0,w,w*700/768,0,0,768,700);im.close();return t.convertToBlob()}).then(b=>{if(b?.size)islandCard=URL.createObjectURL(b)}).catch(()=>{})
})
