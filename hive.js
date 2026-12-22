import {lastSix,coat,shade} from './nightwear'
export const hive=['Camelot','Raimi',"90's Cartoon",'Maximum Carnage Game','Anti-Venom','Pork Grind','Sleeper','2099','Cosmic','Riot'].map((name,i)=>{let shaderProfile=[1,4,8,9].includes(i)?'pbr_realistic':i===2?'cel_animated':'cel_comic';return {thumbnailAsset:['cdn/value.07a73ea2633f8d846b243edb4d26f921b37f51e6a76e40ab6ea90bd55aa2e04a.webp', 'cdn/value.494429586a88e6458a0040b185283f3763cbf16438506f3641646cc26d9a85e2.webp', 'cdn/value.a91d1ac04f53a7187441dae4f149494513c75f6d6ebf36c3983fbf85e992dbe6.webp', 'cdn/value.965583ec80b4c510f59c92068c15b8476d7654221f46543924b194c0c908b024.webp', 'cdn/value.a6e1e5d8a0e05939765ef8eb78de464ad95f291e4c55cfcf97d1e52aea9e8366.webp', 'cdn/value.880be90241ada679b8a3a73ca7722d5218b38bbb8dd05f41e448363fdbcb5bee.webp', 'cdn/value.0970b3215addeb6ad58af32c0de23bbe212ea592b2d0b6b30a60a62b74d0b73c.webp', 'cdn/value.99bae223a2e88578829704dcaef63897cb3ba9029423b801c2606783282f7d89.webp', 'cdn/value.897b04d1bcd2917d1d532edc5604f73e05eef04c40773e9180c9fed896571fce.webp', 'cdn/value.bbf56678e85c320cf63244044a68e3c59f45503f0bf31c37261b936993c67109.webp'][i],description:name,id:'venom_'+name.toLowerCase().replace("'",'').replace(/[ -]/g,'_'),name,category:'Standalone',categoryId:'Standalone',slot:i+2,isUnlocked:true,isDefault:false,shaderProfile,visualOverride:{shaderProfile,vnCut:i+1}}})
hive.push(...lastSix)
export const finish=`let vc=floor(symbiote(c.thing)/16.);
${shade}if(vc>0.){
 let eyeV=normalize(camera.at-c.at);let edge=abs(dot(eyeV,normal));let lightV=dot(normal,normalize(vec3f(-.48,.85,-.4)));
 if(vc==3.||vc==4.||vc==1.||vc==6.||vc==7.||vc==8.){
 var ink=color*select(.39,1.,lightV>-.18);
 if(color.r<.09&&color.g<.09){ink=select(vec3f(.005,.006,.017),vec3f(.05,.106,.19),lightV>.53||edge<.38);
 if(vc==3.){ink=select(vec3f(.002),select(vec3f(.008,.43,1.),vec3f(1.,.042,.009),dot(normal,camera.right)>0.),edge<.47);}
 if(vc==4.){let cell=floor(c.pixel.xy/4.);let litV=lightV+.24*((cell.x+cell.y)%2.);ink=select(vec3f(.003,.004,.021),select(vec3f(.012,.066,.38),vec3f(.032,.29,.91),litV>.74),litV>.19||edge<.36);}}
 if(edge<.105){ink=vec3f(.001);}
 return Painted_(ink*.075,c.at,normal,.89,0.,ink+c.emissive,c.color.a,false);}
 if(vc==10.||vc==2.){let grain=sin(c.at.y*242.+sin(c.at.x*95.)*5.+c.at.z*107.);color*=.84+.16*grain;roughness=.24+.09*grain;}
 if(vc==5.){roughness=.66;metalness=.04;}
 return Painted_(color,c.at,normal,roughness,metalness,c.emissive+color*.09,c.color.a,false);}`
const {sin,cos}=Math
export function tailor(g,n,k,e,p,B,W,R){let dark=[.115,.015,260],silver=[.63,.02,256],lime=[.94,.23,117],mark=n===5?dark:n===9?lime:W
function glow(){g.emissive(lime,.65)}function off(){g.emissive(null)}
if(n>=11)return coat(g,n,k,e,p,B,W,R)
if(n===2&&[0,3,4,5,6].includes(k)){
 g.metalness(.69);for(let i=0;i<7;i++){let pts=[];for(let j=0;j<=32;j++){let a=j*Math.PI/16,r=k===0?.227:k===4||k===6?.139:.159;pts.push([sin(a)*r*(k===0?1.28:1),(k===0?.17+i*.088:-.04-i*.056)+.014*cos(8*a),cos(a)*r])}p(pts,.005,silver)}for(let j=0;j<8;j++){let a=j*.7854,r=k===0?.227:k===4||k===6?.139:.159;p([[sin(a)*r,.0,cos(a)*r],[sin(a)*r*(k===0?1.28:1),k===0?.76:-.39,cos(a)*r]],.005,silver)}g.metalness(.22)}
if(k===0&&n!==10){if(n===9||n===7)glow();if(n!==7){e(0,.56,-.275,.091,.143,.043,mark);p([[0,.46,-.26],[0,.32,-.238],[0,.18,-.215]],[.085,.058,.005],mark)}
for(let s of [-1,1]){if(n===9)e(.038*s,.587,-.315,.027,.031,.016,dark)
for(let i=0;i<4;i++){let y=.48+i*.051,x=.27+i*.028;let pts=[[.039*s,y,-.29],[.16*s,y+(n===2?-.076:0),-.289],[x*s,y+.039,-.25],[s*.433,y+.14,-.152],[s*.436,y+.131,.09],[s*.28,y+.04,.245],[s*.04,y-.063,.229]];if(n===7)pts=pts.map(([a,b,c],j)=>[a,b+.08*sin(i+j*2),c]);if(n===4){g.color(...W);for(let j=0;j<14;j++){let a=.026*j,b=y+(j>9?.036:0);g.box([s*a-.016,b,-.302],[s*a+.016,b+.038,-.272])}}else p(pts,n===8?[.022,.018,.014,.027,.009,.015,.003]:n===7?.015:.021,n===7?lime:mark)}
 if(n===1){for(let i=0;i<3;i++)p([[0,.17+i*.08,-.22],[.25*s,.23+i*.08,-.15],[.29*s,.26+i*.08,0]],.023,silver)}
}off()}
if(k===0&&n===10)for(let i=-4;i<=4;i++)p([[i*.05,.69,-.27],[i*.043,.57,-.277],[i*.025,.46,-.242]],[.009,.005,.001],[.37,.12,18])
if(k===3||k===4){if(n===1&&k===3){e(0,0,0,.217,.189,.215,B);g.torus([0,-.084,0],[0,1,0],.194,.015,24)}
 if(n===5&&k===3){e(0,-.23,0,.174,.066,.158,dark);for(let i=-2;i<=2;i++)p([[i*.049,.07,0],[i*.111,.23+.06*cos(i),-.1]],[.069,.001],W)}
 if(n===7){glow();for(let i=0;i<6;i++){let a=i*1.047;p([[.156*sin(a),-.39,.156*cos(a)],[.166*sin(a+.7),-.19,.166*cos(a+.7)],[.18*sin(a),0,.18*cos(a)],[.238*sin(a-.44),k===3?.24:-.08,.23*cos(a)],[.33*sin(a+.7),k===3?.38:-.14,.21*cos(a)]],[.01,.031,.02,.012,.001],lime)}off()}
 if((n===10||n===8)&&k===4)for(let i=-3;i<=3;i++)p([[.028*i,-.24,-.105],[.046*i,-.41,-.118],[.065*i,-.56,-.153],[.072*i,-.75,-.263]],[.044,.035,.023,.001],n===8?B:[.49,.024,252])}
if(k===1){if(n===7||n===1){e(0,.025,0,.179,.241,.193,B);e(0,-.136,-.039,.134,.124,.132,B)}
 for(let s of [-1,1]){
 if(n===1){p([[s*.019,.061,-.193],[s*.074,.031,-.178],[s*.131,.124,-.115]],[.012,.082,.015],W);e(s*.077,.042,-.198,.054,.049,.026,[.78,.095,47]);e(s*.073,.044,-.224,.035,.009,.007,dark);for(let i=0;i<4;i++)p([[s*i*.026,-.06,-.186],[s*(i+.5)*.024,-.173-.044*cos(i),-.192]],[.019,.001],W)}
 else if(n===7){for(let i=0;i<2;i++){let y=.02+.066*i;glow();p([[s*.031,y,-.196],[s*.088,y+.019,-.174],[s*.15,y+.055,-.112]],[.004,.031,.001],lime);off();e(s*.08,y+.018,-.2,.022,.02,.011,R)}}
 else{if(n===9)glow();let eye=n===9?lime:n===8?R:n===5?dark:W;p([[s*.012,.017,-.185],[s*.079,.063,-.169],[s*.125,.11,-.119],[s*.137,.178,-.051]],[.012,.067,.042,.001],eye);off();if(n===5||n===8)e(s*.074,.051,-.229,.036,.012,.009,n===5?R:W)}
 if(n===6){p([[.094*s,.15,0],[.205*s,.257,.039],[.31*s,.262,-.05]],[.071,.081,.006],B);p([[s*.104,-.196,-.151],[s*.179,-.131,-.247],[s*.189,-.034,-.256],[s*.157,.018,-.237]],[.041,.036,.02,.002],W);e(0,-.046,-.221,.137,.079,.08,B);e(.051*s,-.049,-.299,.025,.034,.012,dark)}
 if(n===8)for(let j=0;j<5;j++)p([[s*.031*j,.008,-.174],[s*.04*j,.119,-.142],[s*(.109+.046*j),.209,-.083],[s*(.08+.041*j),.283+.03*j,-.036],[s*(.191+.036*j),.351+.032*j,.01]],[.032,.042,.018,.009,.001],W)
 }}
 if(k===2&&n===4){g.color(...R);for(let i=0;i<17;i++){let x=i*.023,y=-.08*sin(i*.26),z=-i*.024;g.box([x-.033,y-.025,z-.023],[x+.033,y+.025,z+.023])}}
 if(k===2&&n===8){p([[0,0,0],[.089,-.134,-.24],[.22,-.26,-.32],[.34,-.23,-.41]],[.023,.018,.01,.002],R);for(let i=1;i<9;i++)p([[.021*i,-.026*i,-.034*i-.05],[.014*i,-.026*i+.04,-.034*i-.05]],[.011,.001],R)}
}
