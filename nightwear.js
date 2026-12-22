const photos=['cdn/value.a9b1904e5e40799e867ef4ba11cfa5b34c32f8f329c5252a93fa04b2b4bb615d.webp', 'cdn/value.11c6c9e7649c0e8a7da69533d6a053339d19104cf12f2cb728e19d34bdc0339a.webp', 'cdn/value.b410ede99e37526516300aa13bec9127b72bbc6417c1ddc67dce9cafb539b287.webp', 'cdn/value.4ca7ec93ae5d03acf585dde7052d5c4e220b51e5c6fa01f16d6eec3a09ee0b3f.webp', 'cdn/value.3950511f2b44521d0049c475bc3a3e0e663b43037a7efb96dde2ddaed5c2fc75.webp', 'cdn/value.90c9029423aedd5446816bc2f3ddc53453872779ac2868a7cc34e5e78b0762a9.webp']
export const lastSix=['Earth Z','Hydra','Ultimate Alliance','Gargan','Rivals','Cozy Carnivore'].map((name,i)=>{
 let original=i===5,category=original?'GWCOG':'Standalone',shaderProfile=i===3||i===4?'cel_comic':'pbr_realistic'
 return {name,id:'venom_'+(original?'gwcog_':'')+name.toLowerCase().replaceAll(' ','_'),category,categoryId:category,slot:i+12,isDefault:false,isUnlocked:true,isGwcogOriginal:original,thumbnailAsset:photos[i],eligible:original?p=>p.voyage.vnHours>=5:null,unlockCondition:original?'Play as Venom for 5 hours':null,shaderProfile,visualOverride:{vnCut:i+11,shaderProfile},description:['Marvel Zombies','Hydra • Bonded','Ultimate Alliance','Dark Avengers','Marvel Rivals','GWC Original • Sunday Best'][i]}
})
export const shade=`if(vc>=11.){
 let q=c.vnLocal;let edge=abs(dot(normal,normalize(camera.at-c.at)));let sun=dot(normal,normalize(vec3f(-.47,.83,-.34)));
 let grain=sin(q.y*457.+q.z*283.+sin(q.x*189.)*5.);
 if(vc==11.){let rot=sin(32.*q.x+sin(43.*q.y)+sin(q.z*57.))+sin(q.y*23.+sin(q.z*22.)*2.)+.38*grain;
 color*=clamp(.72+.64*rot,.13,2.1);if(rot< -1.25){color=vec3f(.042,.009,.005);}roughness=.79;metalness=0.;}
 if(vc==12.){roughness=.16;color+=vec3f(.006,.15,.12)*pow(1.-edge,3.);}
 if(vc==13.){let vein=sin(54.*q.x+29.*q.z+sin(q.y*31.)+.22*sin(q.z*88.));if(vein>.982&&sin(q.y*18.+q.z*16.)>.1){color+=vec3f(.105,.112,.13);}roughness=.68;}
 if(vc==14.||vc==15.){var ink=color*select(.45,1.,sun>-.2);
 if(color.r<.07&&color.g<.08){ink=select(vec3f(.003,.003,.011),vec3f(.046,.053,.111),sun>.26);if(edge<.33||sun>.82){ink=select(vec3f(.16,.17,.23),vec3f(.055,.23,.25),vc==15.);}if(vc==14.&&sin(346.*(q.x+q.y))>.44&&sun<.39){ink*=.36;}}
 if(edge<.087){ink*=.05;}return Painted_(ink*.07,c.at,normal,.83,0.,ink+c.emissive,c.color.a,false);}
 if(vc==16.&&roughness>.75){let tile=floor((q.xz+vec2f(q.z,q.y-q.z))*14.);let ct=vec2f(abs(tile.x%2.),abs(tile.y%2.));
 if(color.r>color.g*4.){color*=.041+.29*(ct.x+ct.y)+.43*ct.x*ct.y+.028*grain;}
 else if(color.b>color.r*1.35){color*=select(.72,1.,abs(sin(88.*(q.x+q.y))*sin(88.*(q.x-q.y)))>.108);}
 color*=.95+.105*grain;metalness=0.;color+=vec3f(.09,.045,.05)*pow(1.-edge,3.);}
 return Painted_(color,c.at,normal,roughness,metalness,c.emissive+color*.11,c.color.a,false);}`
const sides=[-1,1],gold=[.77,.12,79],red=[.62,.236,24],lime=[.87,.235,143],black=[.09,0,0]
export function coat(g,n,k,e,p,B,W,R){
 if(k===1)for(let s of sides){let eye=n===11?[.83,.129,93]:W
 p([[s*.012,.013,-.189],[s*.075,.055,-.175],[s*.123,.104,-.128],[s*.141,.19,-.041]],[.006,.053,.038,.001],eye)
 for(let j=0;j<3;j++)p([[s*.064,.055,-.175],[s*.158,.064+j*.032,-.082]],[.034,.001],eye)
 if(n===14){e(s*.068,.047,-.219,.03,.025,.011,black);g.emissive(...red,2);e(s*.068,.047,-.231,.017,.018,.008,[.74,.21,46]);g.emissive(null)}
 if(n===11)for(let i=0;i<5;i++)p([[s*i*.027,-.202,-.227+i*.009],[s*i*.026,-.25,-.182+i*.006]],[.012,.001],[.33,.122,26])}
 if(k===2){if(n!==13)p([[0,0,0],[.054,-.035,-.123],[.184,-.133,-.204],[.301,-.215,-.191],[.375,-.158,-.162],[.36,-.109,-.159],[.337,-.133,-.17]],[.043,.041,.032,.025,.014,.009,.001],R)}
 if(k===0&&n===12){g.emissive(...lime,.44);e(0,.584,-.29,.104,.099,.032,lime);e(0,.502,-.288,.067,.044,.028,lime)
 for(let s of sides)for(let i=0;i<3;i++){let x=.116+i*.11,y=.242+i*.146,z=i===0?-.231:-.276;let a=[[0,.473,-.29],[x*.63,.402+i*.017,-.291],[x,y-.02,z],[x+.035,y+.054,z],[x-.017,y+.087,z],[x-.049,y+.024,z]].map(([u,v,w])=>[u*s,v,w]);p(a,[.022,.025,.026,.021,.013,.002],lime)}g.emissive(null);for(let s of sides)e(.043*s,.584,-.321,.032,.029,.013,B);e(0,.542,-.324,.013,.014,.006,B)}
 if(k===0&&n!==12){let mark=n===11?[.71,.02,110]:W;e(0,.492,-.278,.077,.104,.033,mark);p([[0,.448,-.263],[0,.334,-.239],[0,.155,-.199]],[.077,.075,.006],mark)
 for(let s of sides)for(let i=0;i<4;i++){let x=.265+i*.042,y=.407+i*.049,j=n===15?.084:0
 let path=[[.032,y,-.287],[.144,y+j,-.279],[.205,y+j*.5,-.274],[x,y+.118,-.265],[x+.022,.749,-.204],[x,.831,-.043],[x,.763,.16],[.18,y,.247],[0,y-.046,.213]].map(([a,b,c])=>[s*a,b,c]);p(path,n===11?.018:n===16?.019:.025,mark)}
 if(n===14){let a=[[0,.05,.13],[.16,.11,.319],[.339,.222,.418],[.477,.41,.46],[.494,.62,.425],[.398,.731,.416],[.267,.69,.413],[.205,.591,.419]];p(a,[.099,.091,.083,.08,.073,.064,.054,.001],B);for(let i=1;i<7;i++){let [x,y,z]=a[i];e(x,y,z,.096,.107,.098,[.28,.031,265]);p([[x,y,z+.052],[x+.051,y+.066,z+.153]],[.046,.001],B)}}}
 if(n===13||n===15){if(k===3||k===6||k===4)for(let s of sides)p([[s*.099,.08,-.124],[s*.127,-.094,-.108],[s*.099,-.253,-.084],[s*.082,-.397,-.065]],[.04,.025,.017,.002],W)
 if(k===4||k===6)for(let i=-2;i<=2;i++)p([[i*.044,-.44,-.084],[i*.056,k===6?-.464:-.599,k===6?-.218:-.09],[i*.066,k===6?-.505:-.658,k===6?-.346:-.197]],[.045,.031,.001],n===15?gold:B)}
 if(n!==16)return
 const plaid=[.565,.214,24],trim=[.33,.115,22],pink=[.841,.107,353],rose=[.656,.174,356],blue=[.84,.092,233];g.save();g.roughness(.93);g.metalness(0)
 if(k===0){e(0,.355,.081,.334,.496,.233,plaid);e(0,.039,0,.351,.243,.244,plaid);for(let s of sides){e(s*.306,.595,.004,.207,.272,.278,plaid);e(s*.228,.268,0,.14,.426,.258,plaid);let a=[[s*.08,-.136,-.246],[s*.115,.222,-.241],[s*.223,.539,-.299],[s*.298,.762,-.244],[s*.202,.862,-.023],[0,.867,.179]];p(a,.066,trim);p(a.map(([x,y,z])=>[x,y,z-.028]),.054,plaid);e(s*.251,.035,-.219,.094,.109,.041,plaid)}
 g.color(...trim);g.scale(1.34,1,1);g.torus([0,.134,0],[0,1,0],.266,.044,32);g.scale(1/1.34,1,1);e(.05,.135,-.29,.083,.064,.064,plaid);for(let s of sides)p([[.05,.134,-.298],[s*.05,.067,-.313],[s*.089,-.104,-.315]],.036,plaid)}
 if(k===1){g.color(...blue);g.torus([0,.14,0],[0,1,0],.162,.021,32);for(let s of sides){e(s*.07,.177,-.114,.101,.078,.051,[.58,.085,241]);e(s*.07,.178,-.125,.095,.069,.051,blue)}e(0,.191,-.129,.057,.039,.05,blue)}
 if(k===3||k===5){e(0,-.05,0,.218,.225,.217,plaid);p([[0,0,0],[0,-.24,0],[0,-.458,0]],[.209,.199,.174],plaid)}
 if(k===4||k===6){e(0,-.169,0,.174,.301,.176,plaid);e(0,-.329,0,.177,.075,.176,trim)}
 if(k===6){e(0,-.476,-.086,.167,.062,.261,rose);e(0,-.406,-.133,.165,.121,.227,pink);e(0,-.379,-.265,.139,.12,.13,pink);for(let s of sides){p([[s*.047,-.32,-.251],[s*.091,-.213,-.257],[s*.131,-.137,-.224]],[.037,.058,.023],pink);p([[s*.052,-.302,-.287],[s*.091,-.215,-.309],[s*.127,-.152,-.261]],[.014,.029,.004],rose);e(s*.062,-.358,-.382,.017,.022,.012,black)}e(0,-.4,-.398,.026,.017,.017,rose)}g.restore()
}
