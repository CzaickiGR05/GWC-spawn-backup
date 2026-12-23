import {dress as face} from './howlettFaces'
import {dress as coat} from './howlettCoats'
import {dress as limbs} from './howlettLimbs'
import {claws} from './clawSmith'
export function finalMetal(g,c,k,K){
 const {s,both,ball:b,line:l,loft:L,box:q,shard:f,range,paint,S,F,M,A,G,Y,R,W,D,B,I,N,H}=K,{sin,cos,abs}=Math
 const gun=[.319,.027,251],onyx=[.191,.016,269],ash=[.52,.023,260],ice=[.796,.038,244],pearl=[.941,.019,236],fur=[.353,.143,277],amber=[.806,.171,79],hide=[.383,.079,46],cyan=[.79,.157,216],red=[.441,.17,23],steel=[.695,.042,234],rust=[.633,.179,40]
 const glow=(a,n=2)=>g.emissive(...a,n),off=()=>glow(I,0),ring=(a,y,x,z,r=.006,h=0)=>l(a,range(24,t=>[x*sin(6.284*t),y+h*cos(6.284*t),z*cos(6.284*t)]),r)
 const robot=c===25,tree=c===21,hood=c===22,bug=c===23,owl=c===24,vest=c===26,game=c===27,sith=c===28
 if(robot){
 if(k===1){b(M,0,.145,0,.098,.11,.106);b(M,0,.103,-.055,.079,.067,.067);b(I,0,.124,-.121,.019,.029,.009);b(D,0,.202,.003,.101,.068,.105);for(let j=0;j<7;j++)ring(steel,.188+j*.01,.101-j*j*.001,.108-j*j*.001,.003)
 for(let i of both){b(I,i*.044,.138,-.104,.041,.029,.019);glow(R,5);b(R,i*.043,.135,-.124,.019,.006,.005);off();l(M,[[0,.149,-.131],[i*.081,.178,-.078],[i*.09,.093,-.04],[i*.045,.031,-.101],[0,.032,-.104]],.014);for(let j=0;j<5;j++)q(M,i*(.005+j*.01),.063,-.117+j*j*.001,.004,.016,.009)}}
 if(k===0){l(gun,[[0,0,.034],[0,.58,.03]],.035);for(let j=0;j<21;j++)b(M,0,.02+j*.026,.034,.047,.01,.046);q(M,0,.318,-.136,.024,.116,.017);for(let i of both){l(M,[[0,.408,-.123],[i*.19,.466,-.067],[i*.25,.46,0]],.026);for(let j=0;j<9;j++){let y=.426-j*.03;l(M,range(20,t=>[i*(.022+(.191-.0009*j*j)*sin(t*3.2)),y-.04*cos(t*4.7),-.136*cos(t*3.21)]),.011)}l(gun,[[i*.17,.38,.03],[i*.085,.03,0]],.013)}}
 if(k===12){for(let i of both)l(M,[[0,.033,0],[i*.149,.042,0],[i*.122,-.067,0],[0,-.103,0]],[.046,.064,.054,.035])}
 if(k===6||k===7){for(let j=-2;j<=2;j++)l(M,[[0,0,0],[s*.026,-.091,j*.028],[-s*.026,-.138,j*.028],[-s*.044,-.087,j*.025]],.013);claws(g,c,K)}
 if(k>=2&&k<=5||k>=8&&k<=11){let y=k>=8?-.37:k>=4?-.26:-.29;b(M,0,0,0,.067);b(gun,s*.04,0,0,.052);b(ice,s*.084,0,0,.018);b(M,0,y,0,.046);for(let i of both){let x=i*.031;l(M,[[x,0,0],[x*1.3,y*.56,0],[x,y,0]],[.019,.026,.012]);l(D,[[x,0,.04],[x,y*.5,.051],[x,y,.02]],.009);glow(cyan,.84);l(cyan,[[x,0,-.04],[x*1.6,y*.55,-.035],[x,y,-.026]],.009);off()}if(k>=10)for(let j=-2;j<=2;j++)l(M,[[0,-.32,0],[j*.025,-.38,-.087],[j*.025,-.385,-.18]],.019)}return}
 if(k===1){
 let skin=owl?amber:bug?ice:tree?[.568,.099,48]:S
 face(g,tree||bug?2:owl?4:hood||vest?5:game?4:3,k,{...K,S:skin})
 if(hood||sith||bug||tree){let col=bug?pearl:hood?D:onyx;b(col,0,.222,.026,.139,.107,.145);for(let i of both){if(!tree&&!bug)l(col,[[0,.291,-.104],[i*.093,.246,-.09],[i*.123,.12,-.013],[i*.152,.011,.021]],[.051,.058,.057,.076]);if(hood){for(let j=0;j<4;j++)l(gun,[[0,.3,-.139],[i*.112,.245,-.129+j*.01],[i*.145,.07,-.065+j*.01],[i*.184,.009,-.038]],.006)}else{f(bug?ice:gun,[[i*.013,.161,-.15],[i*.124,.23,-.118],[i*.205,.361,-.021],[i*.134,.149,-.062]],.024);if(tree||sith){b(I,i*.041,.137,-.142,.036,.014,.009);glow(amber,3);b(amber,i*.04,.136,-.153,tree?.005:.014,.005,.004);off()}if(bug){f(ice,[[0,.177,-.162],[i*.023,.147,-.154],[0,.071,-.166]],.012);f(ice,[[0,.118,-.146],[i*.09,.123,-.105],[i*.042,-.015,-.133]],.028);l(pearl,[[0,.089,-.155],[i*.05,.073,-.15],[i*.072,.001,-.156]],[.016,.019,.001])}}}
 if(sith){q(gun,0,.024,-.125,.064,.025,.024);for(let j=-4;j<=4;j++)q(I,j*.012,.024,-.15,.004,.018,.003)}}
 if(owl){b(fur,0,.221,.012,.113,.084,.126)}if(owl||vest||game){let a=owl?fur:vest?H:onyx;for(let i of both)for(let j=0;j<16;j++){let z=j*.012-.097;l(a,[[i*.038,.234,z],[i*.087,.277+.015*sin(j),z],[i*(game?.144:.114)+.019*sin(j*8),.283+.033*cos(j*3),z+.044]],[.033,.024,.001]);if(!game)l(a,[[i*.081,.105,z*.65],[i*.056,.034,-.091+j*.005],[i*.004,-.018+.012*cos(j),-.098]],[.022,.026,.008])}}
 return}
 if(k===0){if(vest){coat(g,5,k,K);return}
 let base=bug?I:tree?D:onyx
 L(base,[[-.03,.19,.126],[.16,.189,.134],[.344,.256,.17],[.45,.245,.136],[.493,.18,.104],[.54,.091,.081],[.581,.08,.078]])
 for(let i of both){if(game){q(amber,i*.155,.294,0,.094,.198,.169,.043);l(Y,[[i*.065,.112,-.169],[i*.076,.44,-.174],[i*.164,.573,-.097],[i*.157,.533,.094]],.024);for(let j=0;j<7;j++)l(hide,[[i*.084,.126+j*.023,-.174],[i*.224,.147+j*.023,-.164]],.003)}
 if(tree||bug||sith)for(let j=0;j<5;j++){let y=.191+.058*j;f(tree?amber:bug?j%2?ice:pearl:gun,[[0,y,-.177],[i*.204,y+.049,-.117],[i*(.196+.016*j),y+.111,-.092],[i*.046,y+.048,-.181]],.06)}
 if(hood||owl){for(let j=0;j<7;j++)l(j%2?D:gun,[[i*.118,.51,.066],[i*(.102+.018*j),.452,-.119],[i*.093,.365-.023*j,-.177],[-i*.148,.158-j*.014,-.123]],.019)}
 if(sith||hood||owl){for(let j=0;j<19;j++){let x=j/18,prev;for(let n=0;n<=12;n++){let u=n/12,y=.489-u*((sith?1.19:hood?.94:.83)+.074*sin(j*38)),z=.124+.182*u+.039*cos(x*24);let p=[i*x*(.266+.135*u),y,z];if(prev){let edge=(t)=>[i*(x+1/18)*(.266+.135*t),.489-t*((sith?1.19:hood?.94:.83)+.074*sin((j+1)*38)),.124+.182*t+.039*cos((x+1/18)*24)];let a=edge((n-1)/12),d=edge(u);paint(onyx);g.quad(prev,a,d,p);paint(sith?red:D);g.quad(...[prev,a,d,p].map(([x,y,z])=>[x,y,z-.009]))}prev=p}}}}
 L(hood?ash:owl?B:game?hide:I,[[.001,.21,.151],[.095,.202,.151]])
 if(game)l(G,[[-.063,.079,-.154],[-.03,.018,-.158],[0,.065,-.158],[.031,.018,-.158],[.062,.079,-.154]],.012)
 if(sith){q(gun,0,.289,-.191,.082,.087,.024);q(ash,0,.051,-.158,.049,.036,.012);for(let j=-2;j<=2;j++){glow(j%2?R:W,1);q(j%2?R:W,j*.026,.272,-.22,.008,.023,.006);off()}for(let i of both){glow(i===1?R:[.77,.19,144]);b(W,i*.106,.05,-.139,.01);off()}}
 return}
 let body=owl?amber:bug?pearl:sith||tree?onyx:S
 if(vest){limbs(g,5,k,K);return}
 let upper=k<4,arm=k<8,hand=k===6||k===7,leg=k===8||k===9,foot=k===10||k===11
 let material=owl?leg||arm?amber:ash:bug?ice:game?arm?upper?amber:hand?hide:S:foot?pearl:gun:tree?D:onyx
 let map=a=>a===K.M||a===K.A?a:material
 let kit={...K};for(let key of ['ball','line','loft','box','shard','paint'])kit[key]=(a,...args)=>K[key](map(a),...args)
 limbs(g,owl&&foot?6:game?8:4,k,kit)
 if(owl&&(upper||leg||k===12))b(D,0,leg?-.076:0,0,leg?.135:.128,leg?.215:.137,.139);if(upper&&(bug||tree||game||sith)){for(let j=0;j<3;j++){b(game?N:bug?pearl:gun,s*.026,.03-j*.049,0,.144,.07,.138);if(tree||bug)f(tree?D:ice,[[0,.081,-.108],[s*.235,.131-j*.047,0],[s*.09,-.054,-.103]],.066)}if(game&&s===1){b(B,.117,-.144,0,.018,.052,.052);for(let i of both)l(R,[[.139,-.181,i*.034],[.139,-.107,-i*.034]],.009)}}
 if(hood&&arm&&!upper||sith&&!hand||owl&&foot){for(let j=0;j<(hand?4:11);j++){let r=hand?.062:upper?.115:foot||leg?.096:.086-j*.0027;ring(owl?rust:hood?ash:gun,-.022*j,r,r+.009,owl?.023:.008,.016)}}
 if(game&&foot){b(D,s*.082,-.255,0,.018,.046,.046);for(let i of both)l(W,[[s*.104,-.283,i*.027],[s*.104,-.227,-i*.027]],.005)}
 if(game&&k===8||game&&k===9)q(gun,s*.101,-.164,0,.041,.081,.074,.014)
}
