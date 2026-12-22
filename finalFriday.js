const captures=["cdn/value.f871e7116577b2627690027d964ee1253e7508993d6b11cf8c205542f751deb4.webp", "cdn/value.c4460f3e3240c1cc4990b37a71555bac8ae10dc1da45ad77122d5401473a5de4.webp", "cdn/value.d9b71fd7e57d8dd23dea240c9588519fa28a3731844bb64e1b284b7cbff1f18d.webp", "cdn/value.d346665f767b007df64f18636064b8d80e371dd965a3b971a26e5d58453c44cd.webp", "cdn/value.5f50cd0f9fbe9b26a83b3b6981de0a4058d91992e1c8da99bb6647ae10130e30.webp", "cdn/value.b9172efff7084110982f39876b7e72fabdd2970a2b678e8dcf946260c826cd1d.webp"]
export const finale=[
 ['goes_to_hell','Jason Goes to Hell','1993','The mask has sunk into the flesh.'],['x','Jason X','2001','Nanites rebuilt what the cold left behind.'],['freddy_vs_jason','Freddy Vs. Jason','2003','Heavy canvas over a shredded black shirt.'],['remake','Remake','2009','Quilted field coat and muddy cargo pants.'],['nes','NES','1989','Eight bits. One life left.'],['savini','Savini','2017','Forged below. Still wearing the chains.']
].map(([id,name,year,description],i)=>{let shaderProfile=i===4?'cel_comic':'pbr_realistic';return {thumbnailAsset:captures[i],id:'jason_'+id,name,slot:i+8,category:'Standalone',categoryId:'Standalone',isDefault:false,isUnlocked:true,description,firstAppearance:name+', '+year,shaderProfile,visualOverride:{shaderProfile,jCut:i+7}}})
const black=[.108,0,0],cyan=[.898,.154,183],purple=[.51,.265,322],rust=[.394,.067,48],iron=[.281,.027,54],silver=[.65,.013,254],fire=[.73,.19,48],flesh=[.451,.069,46],red=[.46,.16,25]
export function pixels(k,box){
 function block(c,x,y,z,w,h,d){box(black,x,y,z,w+.014,h+.014,d,0);box(c,x,y,z,w,h,d+.009,0)}
 if(!k){block(purple,0,.283,0,.231,.347,.149);block(purple,0,.625,0,.097,.102,.091);box(black,0,.28,-.161,.013,.315,.006,0);box(black,0,.04,0,.25,.017,.167,0);for(let i=0;i<5;i++)box(black,.034,.145+i*.082,-.163,.012,.012,.006,0)}
 if(k===1){let rows=['  XOOX  ',' XOOOOX ',' XOOOOX ','XOOOOOOX','XPPOOPPX','XPPOOPPX',' XOOOOX ',' XOXOXO ','  XOOX  ','  XXXX  '];box(black,0,0,.004,.113,.15,.117,0);for(let i=0;i<10;i++)for(let a=0;a<8;a++){let c=rows[i][a];if(c!==' ')box(c==='X'?black:c==='O'?cyan:purple,(a-3.5)*.032,.15-i*.033,-.077,.0161,.0166,.071,0)}}
 if(k===2||k===3)block(purple,0,k===2?-.101:-.127,0,.099,k===2?.18:.146,.098)
 if(k===3){block(cyan,0,-.353,0,.072,.078,.071);for(let y of [-.38,-.33])box(black,0,y,-.067,.061,.009,.02,0)}
 if(k>=4)block(purple,0,-.181,0,.099,.208,.105)
 if(k===5)block(cyan,0,-.426,-.07,.097,.05,.173)
}
export const finish=`
if(cutJ==11.){let band=select(.63,1.,dot(normal,vec3f(.45,.8,-.29))>.22);let ink=select(vec3f(.002),select(vec3f(.43,.006,.79),vec3f(.001,1.,.91),c.color.g>.2),c.color.b>.05);return Painted_(vec3f(0.),c.at,normal,1.,0.,ink*band,1.,false);}
if(cutJ==8.&&metalness>.4){let vj=reflect(normalize(c.at-camera.at),normal);color=color*.42+vec3f(.49,.56,.66)*pow(abs(sin(7.*vj.y+vj.x*2.)),14.);}
if(cutJ==10.&&piece<4.&&piece!=1.&&color.r<.1){let stitch=fract(vec2f(q.x+q.z,q.x+q.z)+vec2f(q.y,-q.y));color*=.55+.45*smoothstep(.01,.23,min(fract(stitch.x*13.),fract(stitch.y*13.)));}
if(cutJ==12.&&c.emissive.r>.1){return Painted_(color,c.at,normal,.56,0.,c.emissive*(.85+.15*sin(camera.time*6.+q.y*25.)),1.,false);}`
export function last(g,k,j,S,D,H,L,W,e,p,box,plate){
 const sides=[-1,1],{sin,cos}=Math
 function metal(fn){g.save();g.metalness(.84);g.roughness(.21);fn();g.restore()}
 function glow(fn){g.save();g.emissive(j===8?red:fire,j===8?6:3);fn();g.restore()}
 if(k===1){
 if(j===7||j===10||j===9){for(let i=0;i<29;i++){let a=i*.145-2,x=sin(a)*.118,z=.026+.112*cos(a);p(iron,[[x*.68,.114,z*.72],[x,.041,z],[x*1.09,-.107+.035*sin(i*8),z+.026],[x*1.14,-.21+.048*sin(i*5),z+.058]],[.011,.014,.008,.001])}}
 if(j===7){for(let s of sides)for(let i=0;i<14;i++){let a=i*.244;e(i%3?flesh:[.56,.079,47],s*(.047+.073*sin(a)),.14*cos(a),-.036,.041+.011*sin(i*7),.043,.055);if(i%3===0)p(rust,[[s*.092,.12*cos(a),-.074],[s*.14,.103*cos(a),-.068],[s*.146,.11*cos(a)-.032,-.05]],.006)}}
 if(j===8)metal(()=>{for(let s of sides){p(silver,[[0,.039,-.154],[s*.068,.071,-.144],[s*.104,.091,-.105]],[.016,.026,.014]);p(silver,[[s*.11,.048,-.098],[s*.102,-.008,-.128],[s*.065,-.036,-.143],[s*.069,-.108,-.106]],[.022,.023,.015,.022]);p(silver,[[s*.022,-.017,-.158],[s*.034,-.09,-.144],[s*.02,-.139,-.11]],.011)}})
 if(j===8||j===12)for(let s of sides){e(black,.051*s,.014,-.151,.036,.021,.009);glow(()=>{e(j===8?red:fire,.051*s,.014,-.161,.016,.009,.006);e([.95,.04,81],.051*s,.014,-.167,.006,.005,.002)})}
 }
 if(j===7||j===12){if(!k){box(iron,0,.05,0,.234,.031,.169,.023);box(rust,0,.05,-.172,.049,.029,.009);box(black,0,.05,-.182,.036,.017,.004)}
 if(j===7&&k!==1){for(let i=0;i<(k?4:15);i++){let x=k?.041*sin(i*21):.155*sin(i*13),y=k?-.03-i*.061:.11+.4*(i%7)/7,z=k?-.094:-.162+.026*(x/.16)**2,r=i%3?.012:.033;e(black,x,y,z,r,.94*r,.013);e(flesh,x,y,z-.009,r*.74,r*.61,.008);p(S,[[x-r,y,z-.013],[x,y+r,z-.014],[x+r,y-r,z-.016]],[.007,.008,.001])}if(k===3)for(let i=0;i<4;i++)e(red,.012,-.4,i*.026-.05,.042,.029,.015)}
 if(j===12){for(let i=0;i<(k?3:8);i++){let x=k?.048*sin(i*7):.135*sin(i*18),y=k===1?.105-i*.072:k?-.041-i*.115:.18+i*.047,z=k===1?-.156+.023*(y/.1)**2:k?-.099:-.176+.022*(x/.14)**2;let w=.022+.017*sin(i*36+k*2),u=i%2?-1:1;let path=[[x-w*u,y+.057,z+.009],[x-.011*u,y+.021,z],[x+w*.31*u,y+.005*sin(i*3),z],[x+w*u,y-.028-.018*cos(i*5),z+.006]];p(rust,path,[.002,.014,.011,.001]);glow(()=>{p(fire,path.map(([a,b,c])=>[a,b,c-.009]),[.001,.005,.003,.001]);p(fire,[[x-.011*u,y+.021,z-.01],[x+.011*u,y+.032,z-.008],[x+.015*u,y+.053,z-.006]],[.002,.0015,.0004])})}
 if(!k)for(let r=0;r<3;r++)for(let i=0;i<34;i++){let a=i*Math.PI/17;g.color(...(i%2?iron:rust));g.metalness(.5);g.torus([.244*sin(a),r===0?.32+.245*sin(a):.031+r*.038-.052*cos(a),-.19*cos(a)],i%2?[sin(a),0,-cos(a)]:[0,1,0],.023,.007,10)}}}
 if(j===8){if(!k)metal(()=>{e(silver,.128,.447,-.11,.15,.112,.094);e(silver,.213,.525,0,.13,.117,.153);for(let i=0;i<6;i++){let y=.094+.057*i;p(silver,[[.01,y,-.17],[.091,y+.014,-.169],[.174,y+.031,-.127],[.218,y+.075,-.044]],[.021,.035,.038,.022]);e(iron,-.009,y,-.165,.024,.022,.016)}})
 if(plate)metal(()=>{let r=k>=4?.115:.1;e(silver,0,-.099,0,r+.009,.159,r+.012);p(silver,[[0,-.036,-r],[.036,-.163,-r],[.003,k>=4?-.375:-.29,-.075]],[.052,.049,.024]);for(let i=0;i<3;i++)e(silver,0,-.043-.041*i,-r,r*.71,.028,.036);if(k===5)e(silver,0,-.404,-.097,.1,.079,.15);if(k===3)e(silver,0,-.36,0,.071,.073,.068)})}
 if(j===9||j===10){if(!k){let shirt=j===9?[.206,.011,256]:[.669,.06,63];box(shirt,0,.289,-.149,.127,.299,.037,.032);for(let i=0;i<9;i++)p(iron,[[.071*sin(i*6),.114+i*.049,-.188],[.086*sin(i*5),.121+i*.049,-.188]],[.009,.001]);for(let s of sides){p(S,[[s*.183,-.145,-.074],[s*.181,.156,-.09],[s*.18,.46,-.092],[s*.133,.586,-.091]],[.103,.098,.115,.086]);p(S,[[s*.089,-.17,-.16],[s*.103,.376,-.193],[s*.114,.554,-.194],[s*.158,.652,-.097]],[.026,.027,.042,.064]);box(S,s*.18,.125,-.178,.07,.077,.022);for(let i=0;i<8;i++)p(S,[[s*(.092+i*.022),-.1,-.12],[s*(.1+i*.019),-.205+.043*sin(i*12),-.168]],[.023,.002])}}
 if(k===4&&j===10)for(let s of sides)box(D,.102*s,-.166,0,.032,.093,.074,.017)
 if(k===2||k===3)for(let i=0;i<7;i++)p(S,[[.08*sin(i),-.19,.08*cos(i)],[.085*sin(i),-.29+.029*cos(i*4),.09*cos(i)]],[.028,.004])}
}
