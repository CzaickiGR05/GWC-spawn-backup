import {column} from './land/ground'
import {owls,MarvelWorldManager} from './marvel'
import {unthread} from './aerial'
import {sound} from 'lib/sound'
let guide,pin,route,root,buttons=[],sel=0,key=''
export function neighborhood(p,m,tell){let a=p.voyage.seat?.at||p.at;if(m!==3||a.x> -1500){if(pin)destroy(pin);pin=null;if(guide)destroy(guide);guide=null;return}let best,dist=1e6
for(let o of owls){let d=Math.hypot(a.x-o.x,a.z-o.z-17);if(d<dist){best=o;dist=d}}
let v=p.voyage,token='|'+best.i+'|';if(dist<35&&!v.nyFound.includes(token)){v.nyFound+=token}
if(route&&Math.hypot(a.x-route.x,a.z-route.z-17)<8)route=null
if(route){if(!guide)guide=spawn({style:'position:absolute;left:50%;top:12%;transform:translateX(-50%);background:#071a2add;color:#ffdc94;padding:7px 13px;border-bottom:2px solid #ef5241;font:bold 14px Arial',text:''});let dx=route.x-a.x,dz=route.z+17-a.z,angle=Math.atan2(dx,-dz)+mainCamera.rotation.y;guide.text=['↑','↗','→','↘','↓','↙','←','↖'][(8+Math.round(angle*4/Math.PI))%8]+'   '+route.name+'    '+Math.round(Math.hypot(dx,dz))+' m'}else if(guide){destroy(guide);guide=null}
let dest=route||best;if(!pin)pin=spawn({at:[7,dest.x,5,dest.z+20],style:'padding:7px 11px;background:#061929de;border-bottom:3px solid #ee5037;color:#ffe3a8;font:bold 14px Arial',text:''});let d=Math.hypot(a.x-dest.x,a.z-dest.z-17);pin.at=[7,dest.x,6,dest.z+20];pin.text=(dest.i===30||dest.i===13||dest.i>=37||dest.i===33||dest.i===36?'◆   ':d<5?'E / △   ':'◆   ')+dest.name+'   '+Math.round(d)+' m';if(best.i!==30&&best.i!==13&&best.i<37&&best.i!==33&&best.i!==34&&best.i!==36&&dist<5&&!v.seat)return {nyDoor:true,name:best.name,x:best.x,z:best.z+17}}
function close(p){if(root)destroy(root);root=null;buttons=[];key='';p.voyage.mode=3}
export function atlas(p,n){let v=p.voyage,act=buttons.find(b=>b.press.pressed)?.code;if(n.back||n.pause||v.map.pressed||act==='close'){close(p);return -1}
if(typeof act==='number')sel=act;sel=(sel+owls.length+(n.right||n.down?1:n.left||n.up?-1:0))%owls.length
let o=MarvelWorldManager.transit('marvel_new_york').owls[sel];if(act==='route'||v.info.pressed){route=o;close(p);return -1}if((act==='travel'||n.ok)&&!v.seat&&!p.deck){unthread(p);p.at=o.door;p.motion.move.x=p.motion.move.z=p.motion.move.vy=0;for(let c of having('eye'))c.eye.look.turn=0;route=null;close(p);return -1}
let [x,y,w,h]=canvas.safeArea,S=Math.min(w*.96/2680,(h-156)/3400),sig=[sel,w,h].join();if(sig===key)return -1;key=sig;if(root)destroy(root);buttons=[];let items=[]
function box(style,text='',code){let b=spawn({style:'position:absolute;display:flex;justify-content:center;align-items:center;color:white;font:bold 14px Arial;'+style,text,...(code!==undefined?{press:{}}:{})});items.push(b);if(code!==undefined){b.code=code;buttons.push(b)}}
let X=u=>w/2+(u-140)*S,Y=z=>h/2+(z+64)*S
function rect(u,z,a,b,c){box(`left:${X(u)}px;top:${Y(z)}px;width:${a*S}px;height:${b*S}px;background:${c}`)}
// Rasterize the actual coastline into merged horizontal map runs.
let last=new Map()
for(let z=-1740;z<1620;z+=8){let next=new Map(),start=null
 for(let u=-1150;u<=1470;u+=10){let dry=column(u-3000,z,7)>-.9
 if(dry&&start===null)start=u
 if(!dry&&start!==null){let k=start+':'+u,b=last.get(k);if(!b)b={start,z,w:u-start};next.set(k,b);start=null}}
 for(let [k,b] of last)if(!next.has(k))rect(b.start-5,b.z-4,b.w,z-b.z+1.3,'#316455');last=next}
for(let i=-2;i<=8;i++)for(let j=-7;j<=5;j++)if(!(i<0&&j<=-6)&&((i<2&&j<5&&j>=-5)||(i>=4&&j>=-2)||(j<=-6&&i<=2)))rect(i*80-34,j*80-34,68,68,j<=-6||i>=-1&&i<=0&&j>=-3&&j<=-2?'#316455':'#183748')
rect(-3,-560,6,87,'#688685');rect(-31,-578,62,32,'#183748');rect(-8,-554,16,11,'#183748');for(let [u,z,t] of [[-45,-463,'MANHATTAN'],[465,-260,'QUEENS'],[350,718,'BROOKLYN'],[490,-1480,'THE BRONX'],[-621,1095,'STATEN ISLAND'],[945,1005,'ROCKAWAYS'],[-593,-343,'HUDSON'],[-92,710,'UPPER BAY'],[225,117,'EAST RIVER']])box(`left:${X(u)}px;top:${Y(z)}px;transform:translate(-50%,-50%);font-size:11px;color:#a1dbe1`,t)
for(let j=-1;j<=1;j++)for(let k of [-1,1])rect(641+180*j,-1005+k*103,158,150,'#192f43');box(`left:${X(840)}px;top:${Y(-199)}px;width:${259*S}px;height:${518*S}px;background:#536982;border-radius:0 ${259*S}px ${259*S}px 0`);box(`left:${X(725)}px;top:${Y(-55)}px;width:${230*S}px;height:${230*S}px;background:#183748;border-radius:50%`);rect(405,-585,360,345,'#21494b');rect(540,-540,116,82,'#749499');rect(592,-458,16,236,'#688685');rect(410,-370,342,16,'#688685');for(let i=-5;i<=0;i++)for(let j=-4;j<=6;j++)if(i<=-3&&j<=4||j===5&&i>=-3||j===6&&(i===-2||i===-1))rect(i*80-34,j*80-34,68,68,'#183748');rect(-360,-40,240,240,'#ad5b41');for(let i=-4;i<=-2;i++)for(let j=0;j<=2;j++)rect(i*80-35,j*80-35,70,70,'#503039');box(`left:${X(-240)}px;top:${Y(-46)}px;transform:translate(-50%,-100%);color:#ffb599;font-size:11px;white-space:nowrap`,'HELL’S KITCHEN');for(let a of owls){let d=Math.min(29,Math.max(11,S*70));box(`left:${X(a.x+3000)-d/2}px;top:${Y(a.z)-d/2}px;width:${d}px;height:${d}px;border-radius:50%;background:${a===o?'#ea442d':v.nyFound.includes('|'+a.i+'|')?'#197c87':'#061924'};border:2px solid ${a===o?'white':'#ffcb87'};font-size:${Math.min(12,Math.max(8,d*.52))}px;cursor:pointer;&:hover{background:#ed4627}`,String(a.i+1),a.i)}
let a=v.seat?.at||p.at;box(`left:${X(a.x+3000)-5}px;top:${Y(a.z)-5}px;width:10px;height:10px;background:#5ff;border-radius:50%;pointer-events:none;`)
box('top:15px;left:5%;font-size:17px;color:#ffe3ac','MARVEL   /   NEW YORK');box('top:40px;left:5%;font-size:11px','WORLD COLLIDER TRANSIT   •   01   /   NYC');box('top:12px;right:4%;padding:10px;background:#943624','×','close');box('bottom:60px;width:100%;text-align:center;color:#ffd48d;',`${sel+1} / ${owls.length}    ${o.name}`);box('bottom:10px;left:6%;width:42%;height:40px;background:#24556c',v.info.label+'  Waypoint','route');box('bottom:10px;right:6%;width:42%;height:40px;background:#a23624',v.seat?'Exit to travel':v.ok.label+'  Fast Travel','travel');root=spawn({style:`position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:#061a29f7;z-index:140`,children:items});return -1}
