import {noise2} from 'lib/noise'
export const surfaces={beach:'cdn/texture-soft-pale-golden-fine-beach-sand-delicate-wind-ripples-smooth-pure-grains.png.pbr.json',grass:'cdn/texture-salty-coastal-scrub-grass-dirt.png.pbr.json',road:'cdn/texture-faded-old-cracked-asphalt-with-gravel.png.pbr.json'}
import {bank} from '../geography'
function lineD(x,z,a,b,u,v){let t=Math.min(1,Math.max(0,((x-a)*u+(z-b)*v)/(u*u+v*v)));return Math.sqrt((x-a-u*t)**2+(z-b-v*t)**2)}
export function roadsD(x,z){let d=1000;d=Math.min(d,lineD(x,z,-191,230,52,-33));d=Math.min(d,lineD(x,z,-139,197,43,-53));d=Math.min(d,lineD(x,z,-96,144,45,-104));d=Math.min(d,lineD(x,z,-51,40,18,-30));d=Math.min(d,lineD(x,z,-33,10,74,0));d=Math.min(d,lineD(x,z,41,10,75,-40));d=Math.min(d,lineD(x,z,116,-30,83,-34));d=Math.min(d,lineD(x,z,199,-64,52,32));d=Math.min(d,lineD(x,z,251,-32,71,-4));d=Math.min(d,lineD(x,z,322,-36,58,70));d=Math.min(d,lineD(x,z,380,34,0,71));d=Math.min(d,lineD(x,z,380,105,10,51));d=Math.min(d,lineD(x,z,390,156,23,68));d=Math.min(d,lineD(x,z,413,224,-63,14));d=Math.min(d,lineD(x,z,350,238,-169,-10));d=Math.min(d,lineD(x,z,181,228,-146,17));d=Math.min(d,lineD(x,z,35,245,-117,22));d=Math.min(d,lineD(x,z,-82,267,-58,15));d=Math.min(d,lineD(x,z,-140,282,-51,-52));d=Math.min(d,lineD(x,z,337,156,116,0));d=Math.min(d,lineD(x,z,410,129,0,60));d=Math.min(d,lineD(x,z,390,156,-53,0));d=Math.min(d,lineD(x,z,322,-36,-12,-61));return d}
export function pathsD(x,z){let d=1000;d=Math.min(d,lineD(x,z,41,10,70,109));d=Math.min(d,lineD(x,z,111,119,70,109));d=Math.min(d,lineD(x,z,-96,144,207,-25));d=Math.min(d,lineD(x,z,111,119,137,27));d=Math.min(d,lineD(x,z,248,146,102,10));d=Math.min(d,lineD(x,z,248,146,3,-178));d=Math.min(d,lineD(x,z,-140,282,26,-62));d=Math.min(d,lineD(x,z,-114,220,18,-76));d=Math.min(d,lineD(x,z,181,228,0,39));d=Math.min(d,lineD(x,z,350,238,0,25));return d}
function sat(t){return Math.max(0,Math.min(1,t))}
export function column(x,z,space){
 const h=terrainHeight(x,z,space)
 if(space!==1||z<206||h>=.045)return h
 // A continuous dry roadbed where the coastal route skirts the ponds.
 const t=sat((9-roadsD(x,z))/4.5)*sat((z-206)/10)
 return h+(.045-h)*t*t*(3-2*t)
}
function terrainHeight(x,z,space){if(space!==1)return -5000;let d=bank(x,z);if(d< -20)return Math.max(-32,d*.24-1.35);let n=noise2(x/9,z/9),west=sat((-x-117)/64)*sat((286-z)/46),h=Math.min(0,d*(.15+west*.7*sat((d+20)/12)))+Math.min(1.35,Math.max(0,d)*.117)-1.35+west*sat(d/14)*24
let town=sat(Math.max(0,Math.min(325-x,80-Math.abs(z-156)))/30),hill=sat((d-27)/70)*sat((230-z)/44)*sat(Math.max(Math.abs(x)-48,z-36)/38)*sat(Math.max(340-x,Math.abs(z-156)-38)/42)
h+=hill*(12+10*noise2(x/63,z/52)+3*noise2(x/29,z/26))+sat((d-14)/34)*sat((-z-37)/38)*8
h+=sat((x-314)/20)*sat((455-x)/25)*sat((50-Math.abs(z-156))/23)*Math.max(0,(445-x)*.026)
if(Math.abs(x)<58&&z<34){let w=sat((58-Math.abs(x))/12)*sat((34-z)/8);h=h*(1-w)+w*Math.min(0,(z+3+Math.min(14,.009*x*x)+1.4*Math.sin(x*.22))*.19)}
if(x>434&&x<486&&Math.abs(z-156)<8)h=Math.max(h,-Math.max(0,Math.min(x-447,474-x))*.44);if(Math.abs(x-380)<6&&z>32&&z<91)h=Math.max(h,-Math.max(0,Math.min(z-44,78-z))*.42);if(z>242&&x>165&&x<414&&d>0)return Math.min(0,(d-5)*.27)+sat((d-2)/8)*(.18*noise2(x/11,z/5)+.055*Math.sin(z*2+x*.21+noise2(x/3,z/4))+.44*sat((251-z)/9)*noise2(x/14,z/9));return h+sat((d-2)/4)*sat((21-d)/7)*sat((roadsD(x,z)-5)/4)*sat((Math.abs(x)-4)/9)*(.16*noise2(x/7,z/4)+.048*Math.sin(z*1.6+x*.35+n))+n*.38*sat((roadsD(x,z)-5)/9)*sat((Math.abs(x)-48)/16)}
export function land(x,y,z,h,cell,space){return h-y}
export function lies(x,y,z,up,deep){let r=Math.min(1,Math.max(0,4.35-roadsD(x,z))),g=Math.min(1,Math.max(0,Math.min(pathsD(x,z)-1,Math.min(Math.max((242-z)*.32,(y-.45)*2),Math.max(y*3, Math.min((z-5)*.4,(y+.32)*4)))+.65*noise2(x/5,z/6))));return [(1-g)*(1-r),g*(1-r),r]}
export const dye=[.51,.36,.23]
