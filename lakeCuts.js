const films=[['Part 2','1981','One crude eyehole, knotted burlap and indigo overalls.'],['Final Chapter','1984','An axe scar through the yellowed fiberglass.'],['Copycat Killer','1985','Roy Burns. Blue markings and a torn mechanic suit.'],['Part 6','1986','Back from the grave in work gloves and a utility belt.'],['Part 7','1988','The lake gave him back. The anchor chain came with him.'],['Part 8','1989','Manhattan rain on a waterlogged black shirt.']]
export const lakeCuts=films.map(([name,year,description],i)=>({name,id:'jason_'+name.toLowerCase().replaceAll(' ','_'),slot:i+2,category:'Standalone',categoryId:'Standalone',isDefault:false,shaderProfile:'pbr_realistic',visualOverride:{jCut:i+1,shaderProfile:'pbr_realistic'},description,firstAppearance:['Friday the 13th Part 2','Friday the 13th: The Final Chapter','Friday the 13th: A New Beginning','Jason Lives','The New Blood','Jason Takes Manhattan'][i]+', '+year,isUnlocked:true}))
export const wear=`let cutJ=floor(hockey(c.thing)/16.);let piece=hockey(c.thing)%16.;
if(cutJ>0.){
 let grain=sin(q.y*650.+q.x*190.)*sin(q.z*525.+q.x*710.);let n=stain+.22*grain+.33*sin(q.y*162.+q.x*213.);color*=.92+.22*n;
 if(cutJ==1.){
 if(piece==1.){color*=.93+.17*grain+.12*sin(q.x*108.+q.y*14.);}
 else if(piece<4.&&color.b>color.r&&color.g>.028){let f=fract(vec2f(q.x+q.z*.83,q.y)*15.+n*.035);color*=.46+.59*step(.48,f.x)+.54*step(.48,f.y)+.8*step(.92,f.y)+.68*step(.94,f.x);}}
 if(cutJ==2.&&piece>=4.&&n+.52*sin(20.*q.y)>.58){color*=vec3f(.46,.24,.17);}
 if(cutJ==5.&&piece==1.&&q.y<-.04-.5*abs(q.x-.067)+n*.009&&q.z<-.07){discard;}
 if(cutJ==5.&&piece==1.&&n>.4){color*=vec3f(.55,.66,.32);}
 if(cutJ==6.){let drip=sin(q.x*250.+q.z*315.+sin(q.y*23.));color*=1.+.28*drip+.34*n; if(piece!=1.){color+=vec3f(.045)*step(.94,drip)*step(.48,sin(q.y*42.+camera.time*5.+drip));}}
} `
export function details(g,k,j,S,D,H,L,W,e,p,box){let dark=[.142,.02,35],bone=[.648,.054,77],rust=[.395,.085,47],blood=[.297,.114,27],flesh=j===6?[.56,.038,72]:[.329,.067,38],sides=[-1,1]
if(j===1){let sack=[.737,.061,79],thread=[.49,.048,71]
 if(k===1){g.color(...sack);let prev;for(let [y,r] of [[-.21,.173],[-.155,.099],[-.125,.131],[-.06,.146],[.07,.134],[.147,.113],[.174,.063],[.18,0]]){let row=[];for(let i=0;i<=48;i++){let a=i*Math.PI/24,d=r*(1+.042*Math.sin(a*7+y*12)+.024*Math.sin(a*13-y*20));row.push([d*Math.sin(a),y+.011*Math.cos(a*3),-d*Math.cos(a)*1.1-.01]);if(prev&&i)g.quad(prev[i-1],prev[i],row[i],row[i-1])}prev=row}
 for(let i=0;i<3;i++){g.color(...thread);g.torus([0,-.152+i*.006,-.008],[0,1,0],.116,.006,32)}
 e(thread,.05,.013,-.158,.029,.023,.011);e(dark,.05,.013,-.167,.019,.014,.007);e([.5,.097,52],.049,.014,-.174,.007,.008,.003);e(W,.046,.017,-.177,.002,.002,.002)
 for(let s of sides)p(sack,[[0,-.151,-.125],[s*.072,-.105,-.142],[s*.107,-.038,-.111]],[.008,.014,.001])}
 if(!k){e(sack,0,.614,-.054,.201,.084,.161);e(D,0,.106,0,.233,.19,.176);box(D,0,.308,-.159,.145,.154,.022,.018);box([.31,.05,254],0,.334,-.18,.109,.088,.012,.011);for(let s of sides){p(D,[[s*.117,.412,-.18],[s*.156,.57,-.12],[s*.169,.624,0],[s*.13,.48,.144],[s*.096,.16,.157]],.027);e(bone,s*.12,.438,-.202,.012,.012,.006);p(thread,[[s*.1,.41,-.193],[s*.1,.265,-.193],[0,.253,-.193]],.002)}}}
 if(k===1&&[2,4,5].includes(j)){p(dark,[[.052,.132,-.095],[.063,.112,-.116],[.048,.077,-.142]],[.012,.009,.002]);if(j===2)for(let i=0;i<7;i++)p(blood,[[.04+i*.005,.12,-.111],[.047+i*.005,.092,-.125],[.04+i*.004,.05+.013*Math.sin(i),-.145]],[.006,.005,.001]);if(j===5){p(dark,[[-.08,.097,-.104],[-.065,.046,-.14],[-.088,.002,-.134],[-.067,-.053,-.136]],.003);e(flesh,.056,-.091,-.087,.052,.054,.039);for(let i=0;i<5;i++)e(bone,.022+.012*i,-.091,-.132+.003*i,.005,.012,.006)}}
 if(j===3&&!k){box(L,0,.114,0,.221,.034,.162);for(let i=0;i<11;i++){let x=.18*Math.sin(i*7);p(blood,[[x,.18,-.164],[x+.01,.11,-.169],[x-.01,.077+.049*Math.sin(i),-.162]],[.008,.012,.001]);e(blood,-.217+i*.006,.54+.04*Math.cos(i),-.134,.014,.03,.009)}}
 if(j===4){if(k===3){e(H,0,-.293,0,.082,.062,.081);for(let i=0;i<3;i++)e(rust,0,-.268-.012*i,0,.081,.01,.079)}if(!k){for(let [x,y,z] of [[.095,.48,-.157],[-.09,.391,-.17],[.123,.252,-.139],[.02,.318,-.158],[-.078,.47,.155]]){e(flesh,x,y,z,.019,.022,.012);e(dark,x,y,z*1.044,.012,.014,.01)}let strap=[.42,.049,102];box(strap,0,.104,0,.225,.038,.167);box(bone,0,.104,-.177,.041,.031,.009);for(let i=0;i<3;i++){let x=.083+i*.054;box(strap,x,.064,-.177,.026,.096,.029,.009);box(L,x,.13,-.206,.026,.027,.007);e(bone,x,.118,-.214,.005,.005,.004)}}}
 if(j>=5){if(!k&&j===5){for(let s of sides){e(dark,.08*s,.294,-.153,.076,.098,.028);for(let i=0;i<4;i++)p(bone,[[.032*s,.36-i*.04,-.178],[.096*s,.336-i*.04,-.186],[.15*s,.35-i*.04,-.145]],.009)}e(dark,0,.315,.157,.061,.206,.021);for(let i=0;i<11;i++)e(bone,0,.15+i*.034,.177,.032,.015,.018)
 g.save();g.metalness(.67);g.roughness(.47);for(let i=0;i<32;i++){let a=i*Math.PI/16;g.color(...(i%3?rust:L));g.torus([.172*Math.sin(a),.628-.21*Math.max(0,Math.cos(a)),-.208*Math.cos(a)],[Math.sin(a+i*1.57),.37,Math.cos(a+i*1.57)],.027,.008,14)}g.restore()}
 if(k>=2&&k<=5){let r=k>=4?.107:.09;for(let i=0;i<(j===5?7:3);i++){let y=-.092-i*.023;e(flesh,.018*Math.sin(i*4),y,-r,.037+.015*Math.cos(i),.019,.013);p(k>=4?D:S,[[-.048,y,-r],[.01,y-.043,-r-.012]],[.007,.001])}if(j===5&&k===5)p(bone,[[0,-.07,-.117],[.018,-.243,-.122]],[.022,.013])}
 if(!k)for(let i=0;i<15;i++){let a=i*2.4;p(S,[[.214*Math.sin(a),.09,.158*Math.cos(a)],[.231*Math.sin(a),-.063-.075*Math.sin(i*8),.175*Math.cos(a)]],[.025,.002])}}
}
