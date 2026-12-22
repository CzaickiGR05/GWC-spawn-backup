const W=[.951,.009,241],S=[.744,.033,239],B=[.14,.019,258],D=[.31,.026,260],G=[.817,.153,82],R=[.562,.206,24],T=[.64,.107,48],H=[.232,.037,45],F=[.41,.034,72],A=[.89,.054,222],J=[.488,.146,249],V=[.68,.171,133],sides=[-1,1],{sin,cos,PI}=Math
export function cuts(g,n,k){
 const mr=n===1,marc=n===2,classic=n===3,ape=n===4,jake=n===5,tech=n===6,neo=n===7,wild=n===8,priest=n===9,old=n===10,egy=n>=9,skin=ape?H:wild||priest||old||jake||marc?T:W,base=classic?B:tech?D:neo?A:W
 g.scale(.001,.001,.001);g.smooth(.85)
 function c(a,l=0){g.color(...a);g.roughness(a===G||tech?.34:.78);g.metalness(a===G?.68:tech?.38:0);g.emissive(...a,l)}
 function ball(a,x,y,z,r,h=r,d=r,l=0){c(a,l);g.sphere([x,y,z],[r,h,d],18)}
 function b(a,x,y,z,w,h,d,e=3){c(a);g.box([x-w,y-h,z-d],[x+w,y+h,z+d],e)}
 function line(a,p,r,l=0){c(a,l);g.tube(p,r,8)}
 function shape(a,rows){c(a);function v(i,j){let [y,w,d,z=0]=rows[j],t=i*PI/12;return [w*sin(t),y,z-d*cos(t)]}for(let i=0;i<24;i++){for(let j=1;j<rows.length;j++)g.quad(v(i,j-1),v(i+1,j-1),v(i+1,j),v(i,j));for(let j of [0,rows.length-1])g.tri(v(i,j),v(i+1,j),[0,rows[j][0],rows[j][3]||0])}}
 function band(a,y,w,d,h,z=0){shape(a,[[y-h,w-5,d-4,z],[y-h+5,w,d,z],[y+h-4,w,d,z],[y+h,w-5,d-3,z]])}
 function moon(a,y,z,r,rot=0,l=0){g.save();g.translate(0,y,z);g.rotate(0,0,rot);let p=[],w=[];for(let i=0;i<=30;i++){let t=i/30*4.41-2.205;p.push([r*sin(t),-r*cos(t),0]);w.push(.45+r*.243*sin(i*PI/30))}line(a,p,w,l);g.restore()}
 function teeth(y,z){ball(B,0,y,z,43,39,16);ball([.56,.15,24],0,y-18,z-13,27,12,6);for(let i=-4;i<=4;i++)for(let s of sides)ball(W,i*8,y+s*(26-i*i*.45),z-14,4.6,Math.abs(i)===3?12:6,4)}
 if(n>=21){
 const wing=n===21,hunt=n===22,jack=n===23,dark=n===24,man=n===25,retro=dark||man,riv=n===26,bat=n===27,tech=riv||bat,navy=[.322,.104,275],slate=[.356,.054,254],iron=[.414,.029,236],bronze=[.548,.093,65],bone=[.872,.021,84],ice=[.831,.126,213],gem=[.723,.161,161],armor=bat?bone:W,body=wing?navy:jack?T:retro?W:B,metal=hunt||jack?G:wing?S:bat?D:W
 function panel(a,p,d=7,l=0){c(a,l);g.hull(p.concat(p.map(([x,y,z])=>[x,y,z+d])))}
 function pair(a,s,p,d,l){panel(a,p.map(([x,y,z])=>[x*s,y,z]),d,l)}
 if(k===2){
 shape(jack?G:man?W:B,[[-122,37,53,-37],[-93,69,79,-21],[-33,90,96,-7],[31,100,112],[81,96,106],[127,72,76],[152,18,22]])
 if(!retro&&!jack){shape(armor,[[78,123,108,17],[118,121,138],[163,87,99],[188,33,51],[191,6,9]])
 for(let s of sides){let p=[[0,hunt?106:riv?26:78,-162],[66*s,108,-132],[105*s,50,-81],[119*s,-71,-62],[143*s,-163,-37]];line(armor,p,[14,28,36,44,56]);line(armor,[[80*s,89,25],[94*s,-44,58],[105*s,-161,63]],[58,67,72]);line(riv?D:S,p.map(([x,y,z],i)=>[x,y,z-[12,28,36,44,54][i]]),[2,4,6,5,3]);pair(armor,s,[[0,p[0][1],-165],[0,190,-9],[83,124,-120],[94,74,-106]],22)}}
 if(retro){shape(T,[[-124,34,45,-52],[-101,64,71,-35],[-46,81,95,-13],[-18,70,92,-20]]);line(H,[[-34,-69,-105],[0,-65,-114],[33,-69,-105]],[1,3,1]);ball(T,0,-98,-99,32,20,10)}
 for(let s of sides){
 if(jack){pair(G,s,[[46,94,-39],[80,174,-26],[139,289,5],[119,172,14],[91,96,3]],35);pair(R,s,[[63,118,-39],[128,266,-4],[99,155,-15]],9);line(R,[[0,16,-128],[53*s,85,-99],[39*s,143,-67]],7);pair(bronze,s,[[0,15,-138],[72,-1,-92],[39,-118,-119],[0,-121,-171]],32);line(G,[[0,5,-141],[0,-88,-176],[0,-118,-169]],[23,22,9])}
 if(dark||bat)pair(B,s,[[48,51,-95],[ bat?59:91,bat?99:204,bat?-149:12],[97,32,-34],[71,80,19]],32)
 if(!jack&&!retro)pair(wing?navy:riv?S:D,s,[[5,-37,-124],[84,9,-79],[56,-94,-88],[18,-117,-100]],15)
 pair(B,s,[[0,26,-121],[82,52,-78],[69,-19,-97],[16,-26,-122]],18);line(jack?R:wing?navy:tech?iron:B,[[0,15,-127],[48*s,33,-118],[90*s,52,-71]],[6,11,3]);line(jack?gem:wing||hunt?G:riv?ice:W,[[s*14,7,-128],[s*40,13,-125],[s*71,28,-104]],[2,10,1],retro?.3:bat?5:2.6)
 if(riv)for(let i=0;i<3;i++)line(B,[[s*31,-48-i*14,-119],[s*56,-31-i*14,-106]],3)
 }
 if(hunt)ball(W,0,66,-113,26,26,6,.8);if(jack)ball(gem,0,96,-106,14,23,9,.6)
 if(!jack)line(riv?iron:B,[[0,16,-116],[0,-32,-132],[0,-44,-103]],[9,16,7])
 }
 if(k===1){shape(body,[[-104,129,91],[-39,167,114],[83,141,99],[176,146,98],[292,183,122],[407,219,131],[458,193,102],[524,70,68]]);band(body,546,72,70,62)
 for(let s of sides){if(!tech)ball(body,s*94,367,-84,109,78,62);for(let i=0;i<3;i++){if(!tech)ball(body,53*s,259-i*57,-98+i*6,57,36,29);if(tech)pair(i===0?armor:D,s,[[6,286-i*58,-133],[154-i*11,307-i*58,-76],[126,244-i*57,-86],[7,229-i*56,-135]],14)}
 if(tech){for(let j=0;j<3;j++)line(iron,[[s*76,327+j*14,-157],[s*145,357+j*14,-132],[s*181,405+j*10,-115]],3);pair(armor,s,[[3,407,-154],[147,471,-114],[216,395,-82],[158,328,-123],[62,295,-158],[4,309,-166]],29);for(let i=0;i<4;i++)line(iron,[[s*72,282-i*40,-118],[s*152,311-i*42,-78],[s*157,295-i*43,43]],7)}
 if(!retro&&!jack)for(let i=0;i<(hunt?4:2);i++)line(armor,[[s*177,472+i*13,50],[s*151,484+i*12,-84],[s*97,443+i*16,-126],[0,421+i*17,-154]],[35,31,26,19]);
 if(jack)for(let i=0;i<9;i++){let t=i*.18;line(i%3?G:bronze,[[s*90*sin(t),514,-87*cos(t)],[s*182*sin(t),414+64*sin(t),-154*cos(t)]],[10,16])}
 if(wing)for(let i=0;i<10;i++){let x=i*21;line(slate,[[s*x,314+i*6,-148+i*i*.67],[s*x,401,-152+i*i*.69],[s*x,460,-115+i*i*.74]],[11,13,10])}
 }
 if(wing)for(let i=0;i<4;i++)line(D,[[-173,341+i*30,-103],[0,315+i*31,-166],[173,341+i*30,-103]],3)
 if(jack){band(W,-53,174,128,73);ball(G,0,407,-152,43,46,12);ball(gem,0,409,-164,32,32,14,.2);for(let i=0;i<6;i++)band(W,21+i*20,177-i*4,127-i*2,14);ball(G,0,55,-131,46,61,15);ball(bronze,0,55,-145,34,48,7)}
 if(retro){shape(B,[[-111,64,84],[-62,137,116],[18,175,123],[53,165,112]]);moon(D,351,-150,79,4.47);moon(W,351,-157,71,4.47,.36)}
 if(wing||riv)moon(wing?G:ice,355,-177,wing?47:56,4.52,1.35)
 if(bat){ball(B,0,353,-165,86,60,8);moon(S,362,-177,51,0);for(let s of sides)pair(G,s,[[0,342,-184],[16,365,-182],[87,387,-182],[46,351,-183],[29,356,-183]],6);line(G,[[-57,365,-186],[-31,335,-186],[0,314,-186],[31,335,-186],[57,365,-186]],[1,6,9,6,1])}
 if(!jack){let belt=hunt?G:man?W:wing?slate:bat?bronze:D;band(belt,52,165,121,hunt?44:29);for(let i=-4;i<=4;i++){let t=i*.41,x=171*sin(t),z=-123*cos(t),y=wing?23+Math.abs(i)*13:54;g.save();g.translate(x,y,z);g.rotate(0,-t,0);b(belt,0,0,0,28,tech?45:27,15,6);if(tech){b(riv?W:B,0,10,-15,26,24,7);if(bat)moon(bronze,10,-24,13)}g.restore()}if(tech){ball(S,0,54,-145,48,48,12);ball(B,0,54,-157,38,38,7);moon(bat?G:W,54,-167,25,4.5)}}
 }
 if(k===4){shape(body,[[-334,59,65],[-234,74,78],[-154,89,91],[-33,98,99],[33,88,86],[71,32,34]]);if(tech||wing||hunt){ball(wing?slate:hunt?G:armor,0,8,0,112,79,111);for(let i=0;i<3;i++)band(wing?slate:hunt?i===1?bronze:G:i===1?iron:armor,-36-i*43,115-i*6,116-i*5,27);for(let i=-3;i<=3;i++)line(hunt?bronze:iron,[[i*24,49,-91+i*i*4],[i*26,-37,-118+i*i*5],[i*22,-119,-105+i*i*4]],3)}}
 if(k===5){shape(body,[[-282,49,48],[-152,69,64],[-71,79,78],[21,64,64]]);for(let i=0;i<8;i++)band(jack?i%2?B:G:tech&&i%3===0?iron:metal,-43-i*31,86-i*5,86-i*5,17);if(bat)for(let i=0;i<3;i++){let y=-97-i*65;panel(B,[[-11,y,59],[0,y+96,151-i*12],[12,y,58],[0,y-50,51]],9)}let glove=jack?T:tech?B:body;ball(glove,0,-312,0,56,73,56);for(let i=-1.5;i<=1.5;i++)ball(glove,i*24,-350,-24,16,33,27);ball(glove,0,-312,-52,44,23,19)}
 if(k===6){shape(jack?W:body,[[-437,66,70],[-304,79,83],[-133,103,107],[33,96,97]]);if(tech||jack)for(let i=0;i<6;i++)band(jack?W:i%3?armor:iron,-91-i*42,109-i*5,113-i*5,25)}
 if(k===7){let boot=dark||hunt?B:bat?D:metal;shape(boot,[[-388,58,62],[-225,68,74],[-103,81,87],[28,67,71]]);for(let i=0;i<7;i++)band(dark?B:tech&&i%3===0?iron:metal,-64-i*41,88-i*4,94-i*4,22);if(tech||hunt){ball(hunt?G:armor,0,-24,-75,81,88,37);panel(hunt?G:armor,[[-59,-94,-79],[0,-132,-111],[59,-94,-79],[0,-336,-74]],32)}ball(boot,0,-363,-55,71,57,136);b(D,0,-406,-57,68,13,124,9)}
 return
 }
 if(n>=11){
 const knight=n===11,mes=n===12,norse=n===13,west=n===14,vic=n===15,rome=n===16,war=n===17,shade=n===18,bird=n===19,cy=n===20,coat=west||vic,steel=[.56,.045,244],sand=[.801,.076,76],bone=[.91,.036,85],bronze=[.574,.108,55],purple=[.38,.151,305],azure=[.795,.148,220],lime=[.9,.23,143],flesh=mes?[.423,.073,41]:[.678,.103,49],cloth=mes?sand:shade?purple:cy?D:norse||war||vic?S:W
 function fur(y,r,z=0){for(let i=0;i<28;i++){let t=i*PI/14,x=r*sin(t),d=z-r*.84*cos(t);line(i%3?bone:sand,[[x*.84,y+26,d*.85],[x,y,d],[x*1.09,y-45-28*sin(i*7),d*1.06]],[23,23,1])}}
 if(k===2){let hood=knight||rome||shade||bird||cy,veil=shade?purple:W
 shape(mes?bone:cy||west||shade?B:bird?bone:W,[[-132,22,38,-46],[-105,61,75,-25],[-49,85,98,-6],[5,96,106],[58,100,109],[106,89,92],[143,46,57],[151,9,11]])
 if(hood){shape(veil,[[64,117,95,23],[113,125,134],[151,98,109],[183,50,66],[201,3,3]]);for(let s of sides){line(veil,[[0,cy?23:69,-149],[s*69,104,-119],[s*111,57,-75],[s*120,-65,-49],[s*149,-185,-34]],[17,31,41,46,55]);line(veil,[[s*72,112,16],[s*91,-35,57],[s*81,-165,64]],[57,68,84]);line(shade?B:S,[[0,cy?17:60,-166],[s*66,86,-148],[s*95,44,-112],[s*99,-66,-85],[s*140,-181,-88]],[2,4,5,5,2])}}
 for(let s of sides){let x=42*s;ball(B,x,10,-96,bird?35:29,bird?32:14,13);if(!bird&&!west&&!mes)line(shade?lime:W,[[s*17,7,-112],[x,13,-112],[s*66,23,-94]],[2,shade?11:7,1],shade?3:1.3)
 if(shade){line(bone,[[s*5,-22,-115],[s*53,-15,-112],[s*77,-43,-85],[s*50,-122,-106],[0,-131,-112]],[11,20,14,12,17]);for(let i=0;i<6;i++)for(let j of sides){let xx=s*(5+9*i);line(bone,[[xx,-76+j*48,-124],[xx*.92,-76+j*(i===4?-14:19+9*sin(i)),-137]],[6,1])}}
 if(bird)line(bone,[[0,22,-114],[s*21,-28,-152],[s*14,-84,-176],[0,-142,-194]],[27,28,15,1]);
 if(rome||west)for(let i=0;i<5;i++)line(i===3?S:W,[[s*84,-9-i*19,-60],[s*49,-28-i*19,-103],[0,-34-i*23,-115]],[10,16,15]);
 }
 if(mes){moon(F,65,-110,19,4.6);line(sand,[[0,18,-106],[0,-36,-129],[0,-47,-106]],[4,10,4]);ball(B,0,-81,-105,26,6,5);for(let i=-3;i<=3;i++)line(F,[[i*7,-70,-106],[i*8,-91,-105]],1.6);for(let i=0;i<25;i++){let t=1+i*.178,x=131*sin(t),z=-133*cos(t);for(let j=0;j<2;j++){let p=[];for(let l=0;l<18;l++){let u=l/17;p.push([x*Math.min(1,.09+u*2.8)+6*sin(l+j*3),154-u*u*(249+35*sin(i)),z*Math.min(1,u*3)+6*cos(l+j*3)])}line(j?B:H,p,9)}}}
 if(norse||war){shape(norse?steel:S,[[33,128,137],[57,118,132],[104,111,119],[148,85,88],[173,34,42],[178,6,8]]);band(norse?S:steel,46,135,149,10);moon(W,97,-131,28,4.47);if(norse){line(S,[[0,165,4],[0,146,-82],[0,37,-151],[0,-48,-138]],[14,13,14,23]);for(let s of sides)line(steel,[[0,33,-134],[s*85,38,-108],[s*72,-22,-103],[s*37,-29,-116],[0,3,-127]],12);for(let j=0;j<11;j++)for(let i=-6;i<=6;i++){let x=i*14;c((i+j)%2?S:steel);g.torus([x,-42-j*13+Math.abs(i)*4,-116+x*x*.005],[0,0,1],9,3,8)}}}
 if(coat){let w=west?223:157;band(W,56,w,w*.9,10);shape(cloth,[[60,119,122],[108,113,119],[west?179:272,west?92:127,west?102:130],[west?185:278,84,99]]);band(west?S:steel,90,122,127,24);moon(W,92,-131,25,4.4);if(west)for(let s of sides)line(W,[[s*142,58,-70],[s*193,71,0],[s*220,105,22]],[14,26,11])}
 }
 if(k===1){let a=rome?flesh:bird?bronze:cy||shade?B:cloth
 shape(a,[[-94,126,88],[-34,165,112],[75,147,104],[159,bird?114:145,98],[286,177,115],[381,206,134],[443,219,109],[490,141,78],[529,73,58]]);band(rome||mes?flesh:cloth,534,68,69,66)
 if(knight||war||cy||shade){shape(cy?D:shade?purple:war?S:W,[[219,154,124],[262,186,139],[381,222,153],[448,221,119],[469,147,115]]);moon(cy?azure:shade?S:steel,352,-159,cy?86:60,cy?PI:4.39,cy?1.8:0)}
 if(!coat&&!mes&&!war)band(shade?purple:W,491,160,121,38)
 for(let s of sides){if(rome){ball(flesh,89*s,369,-79,105,76,55);for(let i=0;i<3;i++)ball(flesh,48*s,261-60*i,-91,55,36,25)}
 if(mes)line(s>0?sand:bone,[[s*93,495,-61],[s*39,365,-107],[-s*97,168,-68]],[51,57,41]);
 if(coat){line(W,[[s*102,502,-75],[s*127,403,-110],[s*38,209,-108],[s*68,31,-89]],[35,43,18,29]);line(steel,[[s*105,458,-133],[s*115,403,-153],[s*29,217,-124]],4);for(let j=0;j<5;j++)ball(D,26*s,276-45*j,-119,7);if(west)b(H,s*153,-36,-45,39,91,45,13)}
 if(war)for(let j=0;j<4;j++)ball(D,s*45,232-41*j,-129,7)
 if(cy){for(let i=0;i<3;i++)line(azure,[[s*92,333+29*i,-152],[s*166,373+30*i,-106]],[8,1],1.5);line(azure,[[s*70,295,-148],[s*57,126,-109]],[10,3],1.3);line(S,[[s*229,455,39],[s*309,502,74],[s*368,608,79],[s*387,733,56]],[41,46,23,1])}
 if(bird){ball(G,s*80,352,-79,96,87,67);for(let i=0;i<5;i++)line(G,[[s*140,295-i*40,-55],[0,241-i*34,-121]],7)}
 }
 if(bird)moon(W,413,-164,48,0,.78);if(vic)line(W,[[0,487,-84],[0,417,-141],[0,298,-143]],[33,38,14]);if(west)band(W,507,109,119,45);if(norse)fur(484,169)
 band(bird?G:knight||rome?S:H,61,166,118,36);b(norse?G:steel,0,60,-124,46,31,9,6);b(D,0,60,-136,32,20,4)
 if(coat||cy)for(let i=0;i<17;i++){let t=.97+i*.27,x=179*sin(t),z=-139*cos(t);line(cloth,[[x*.83,278,z*.78],[x,24,z],[x*1.37,-364+31*sin(i),z*1.6+54]],[30,41,39])}
 }
 if(k===4||k===3||k===5||k===8){let up=k===4||k===3,plate=k===3||k===8||cy||knight,arm=rome||mes?flesh:shade?purple:cloth
 if(up){shape(arm,[[-337,59,63],[-245,72,78],[-164,87,91],[-54,97,97],[15,94,92],[69,62,62],[76,16,21]]);if(plate||norse||shade){for(let i=0;i<3;i++)band(norse?D:shade?purple:i===1?steel:S,-132+i*61,98+i*9,102+i*7,38);ball(norse?D:shade?purple:W,0,14,0,115,71,113);if(rome)moon(steel,-16,-119,43,4.6)}if(mes)band(sand,0,101,103,42);if(bird)for(let i=0;i<8;i++)band(i%3?bone:G,-80-29*i,92-i*3,91-i*3,17)}
 else{shape(arm,[[-284,48,45],[-156,65,63],[-61,82,78],[22,61,61]]);if(plate||bird||coat||norse||shade)for(let i=0;i<7;i++)band(shade?D:coat?W:bird?i%2?bone:G:i%3?S:steel,-45-i*32,86-i*5,85-i*5,19);ball(arm,0,-316,0,55,78,54);for(let i=-1.5;i<=1.5;i++){let x=i*23;ball(arm,x,-358,-22,15,34,26);if(mes||shade)line(mes?bronze:bone,[[x,-286,-49],[x*1.28,-372,-64],[x*1.39,-449,-28]],[13,10,1])}if(mes)for(let i=0;i<3;i++)band(H,-244-37*i,67,70,14)}
 }
 if(k===6){shape(mes||rome?flesh:cloth,[[-438,66,64],[-304,76,82],[-126,102,104],[39,94,97]]);if(bird||knight)for(let i=0;i<6;i++)band(bird?i%2?G:bronze:i%2?W:S,-22-i*35,112-i*3,113-i*3,25)}
 if(k===7){let bare=mes||rome,shoe=bare?flesh:norse||west||vic?H:cy?steel:cloth;shape(shoe,[[-387,57,61],[-268,58,59],[-126,78,87],[24,66,72]]);if(!coat)for(let i=0;i<7;i++)band(bare?H:bird?bone:cy||knight?i%2?steel:S:shoe,-55-i*39,87-i*4,91-i*4,bare?7:21);if(norse)fur(-95,93);ball(shoe,0,-359,-57,72,61,135);b(bare?H:D,0,-405,-53,68,12,121,9);if(west){c(S);g.torus([0,-374,109],[1,0,0],23,6,12);line(S,[[0,-371,0],[0,-371,103]],9)}}
 if(k===9&&!coat&&!war&&!shade){for(let i=-5;i<=5;i++){let x=i*29;line(bird?bone:cloth,[[x*.88,18,51],[x,-99,9],[x*1.17,(cy?-502:knight?-384:-265)+15*Math.abs(i)+17*sin(i),0]],[21,21,24])}}
 return
 }
 if(k===2){
 let human=marc||wild||priest,face=classic||ape?B:human?T:tech?D:W
 shape(face,[[-125,29,51,-41],[-108,57,71,-26],[-62,81,89,-9],[-24,94,103],[9,94,99],[39,98,108],[84,92,95],[117,68,71],[138,18,24]])
 if(neo){shape(W,[[-199,137,127],[-117,99,117],[4,104,116],[91,99,104],[142,72,77],[168,35,37],[173,6,7]]);moon(G,62,-114,43,PI,1.45);return}
 for(let s of sides){let x=s*41
 if(human||ape){ball(face,s*92,-3,4,15,31,19);ball(ape?F:T,x,-21,marc?-74:-85,41,27,17);line(H,[[s*9,26,-109],[s*46,40,-100],[s*73,34,-76]],[5,10,3]);if(wild)line(W,[[s*8,28,-113],[s*46,41,-103],[s*76,33,-81]],8)}
 let p=marc?[[s*18,10,-106],[x,14,-104],[s*62,19,-87]]:[[s*15,8,-103],[x,13,-100],[s*65,23,-81]];line(B,p,marc?[1,9,1]:[4,13,4]);line(W,p.map(([x,y,z])=>[x,y,z-5]),[1,8,1],priest||ape||wild?.12:2.85);if(priest||ape||wild)ball(B,x,14,-114,4,6,3)
 }
 if(human||ape){ball(ape?F:T,0,-9,-101,14,34,19);ball(ape?F:T,0,-30,-113,ape?39:20,14,16);for(let s of sides)ball(H,12*s,-35,-126,ape?9:5,4,4);if(ape||wild){if(ape)ball(F,0,-79,-94,61,56,29);teeth(-80,ape?-120:-98)}else{ball([.48,.085,32],0,-67,-99,32,8,6);line(H,[[-32,-69,-100],[0,-66,-107],[32,-69,-100]],2);ball(T,0,-99,-88,34,20,15)}}
 if(wild||marc){for(let i=0;i<75;i++){let t=2.4*i,r=Math.sqrt(i/74),x=97*r*sin(t),z=106*r*cos(t),y=136-r*r*(z<0?56:103)+sin(i)*9,a=wild?i%3?F:S:i%4?H:B;ball(a,x,y,z,24,26,25);line(a,[[x,y+21,z],[x+19,y,z+15],[x,y-22,z+21],[x-10,y-20,z+7]],[7,10,8,3]);if(wild&&r>.73&&z>-56)line(a,[[x,y,z],[x*1.26,8,z*1.2],[x*1.18,-107,z*1.3],[x*1.6,-205+42*sin(i),z]],[22,29,23,1])}if(wild)for(let s of sides)line(W,[[s*73,-11,-79],[s*41,-18,-106],[s*56,-66,-85]],[6,10,1])}
 if(mr){line(S,[[0,-123,-96],[0,-62,-104],[0,-22,-116],[0,36,-111],[0,88,-99],[0,138,-27]],2);for(let i=-11;i<9;i++)line(S,[[-4,i*10,-109+Math.abs(i)*.64],[5,i*10+3,-109+Math.abs(i)*.64]],1);moon(S,77,-109,27,.52,.28)}
 if(jake){ball(V,0,112,-9,124,54,135);band([.39,.09,143],88,107,117,11);ball(V,0,83,-106,109,10,66);ball(V,0,166,-9,9,6,9)}
 if(classic||ape||tech||egy){let a=tech?S:W;shape(a,[[75,122,84,18],[108,119,122],[144,99,105],[169,58,61],[tech?207:182,8,11]]);for(let s of sides){let p=[[0,tech?24:57,-140],[76*s,99,-113],[108*s,45,-65],[132*s,-83,-45],[133*s,-174,-39]];line(a,p,[12,23,33,45,45]);line(a,[[88*s,80,10],[98*s,-45,51],[111*s,-161,47]],[54,64,58]);line(tech?D:S,p.map(([x,y,z])=>[x,y,z-19]),[2,4,6,9,8]);if(egy)for(let i=0;i<10;i++){let x=s*(116+i*3),y=61-i*24;line(priest?G:S,[[x-s*33,y,-80],[x,y-7,-99],[x+s*34,y,-71]],[5,7,6])}}
 if(egy){for(let i=0;i<4;i++)band(priest?G:S,81+i*21,123-i*6,125-i*5,5);if(priest)for(let i=0;i<5;i++)line(i%2?W:[.863,.027,80],[[-81,-21-i*23,-64],[0,-32-i*19,-127+i*4],[83,-8-i*22,-65]],15)}if(tech)for(let s of sides)line(S,[[s*82,26,-73],[s*57,-63,-88],[0,-115,-101]],[10,22,12])}
 }
 if(k===1){let a=mr?S:jake?W:wild||priest?T:base
 shape(a,[[-106,131,87],[-47,166,117],[64,148,101],[161,141,98],[264,173,117],[359,ape?246:206,128],[445,222,106],[487,144,89],[525,72,60]])
 band(mr||jake?W:skin,547,70,66,73)
 if(marc)return
 for(let s of sides){if(!mr&&!jake&&!old){ball(tech?S:a,s*93,365,-85,ape?142:109,85,tech?64:51);for(let i=0;i<3;i++)ball(tech?S:a,s*52,259-i*60,-100+i*5,55,38,26)}
 if(jake||mr){if(jake)ball(R,s*148,272,-6,79,252,121);line(jake?R:W,[[s*81,505,-65],[s*(jake?126:73),383,-114],[s*(jake?102:-12),196,-106],[s*(jake?91:-56),95,-102]],[29,35,25,5]);if(jake){line(R,[[s*165,458,44],[s*123,302,78],[s*95,102,68]],84);line(R,[[s*94,123,-87],[s*90,7,-88]],39)}else{line(W,[[s*69,523,-53],[s*49,433,-128],[s*19,485,-104]],[28,4,22]);for(let i=0;i<3;i++)ball(D,s*34,161-i*51,-104,8,8,5)}}
 if(tech||neo||classic||ape){for(let i=0;i<3;i++)b(tech?B:base===B?W:S,s*(94+33*i),51,-91+23*i,19,neo?58:41,24,7)}
 if(tech)for(let i=0;i<3;i++)line(W,[[s*185,417-i*38,-88],[s*103,443-i*52,-151],[s*32,407-i*27,-151]],[22,26,14]);
 if(neo)line(W,[[s*83,513,-61],[s*171,435,-87],[s*146,330,-97],[s*85,103,-81]],[52,61,45,4]);
 if(old)line(W,[[s*111,30,-52],[s*64,206,-93],[s*(old?107:-134),463,-109]],[62,57,72])}
 if(mr){line(W,[[0,487,-105],[0,337,-134],[0,207,-118]],[21,32,17]);for(let i=0;i<12;i++)line(S,[[-15,441-i*14,-149],[15,430-i*14,-150]],2);ball(S,0,461,-131,28,32,21)}
 if(!jake&&!mr){band(tech?B:egy?G:W,43,170,119,32);if(!neo)moon(egy?G:S,43,-125,29,1.38);if(!neo)band(W,495,159,121,34);if(!egy)moon(neo?G:W,363,neo||wild?-181:tech?-184:wild?-141:-152,neo?91:61,neo?PI:ape?-.71:4.32,neo||wild?1.34:.23)}else if(jake)moon(B,359,-134,51,4.32)
 if(old){for(let s of sides)line(D,[[s*123,498,-43],[s*142,465,74],[0,316,152]],21);for(let i=0;i<4;i++){c(i%2?W:S);g.cylinder([0,288,176+i*17],[0,288,198+i*17],232-i*36,226-i*36,40)}moon(S,288,260,91,1.29)}
 if(wild)for(let i=0;i<43;i++){let t=i*2.4,x=202*sin(t),z=109*cos(t);line(i%3?W:S,[[.69*x,522,z*.81],[x,455,z],[1.26*x,365+65*sin(i),z*1.21]],[42,48,1])}
 }
 if(k===4||k===5){let up=k===4,a=jake?R:egy||wild?skin:base,r=ape?123:94
 if(up){if(mr||jake)shape(a,[[-283,75,74],[-249,79,83],[-233,74,79],[-215,84,89],[-141,83,90],[-65,91,96],[1,94,92],[43,74,74],[61,38,43]]);else{ball(a,0,-38,0,r,121,r);ball(a,0,-193,-8,r*.85,155,r*.89);}if(tech)ball(S,0,11,0,112,62,109);if(tech)for(let i=0;i<3;i++)band(i===1?S:W,12-i*64,119-i*8,117-i*7,40);if(mr)for(let i=0;i<4;i++)band(i%2?W:S,-244-i*18,88,92,13)}else{shape(mr?T:classic?S:a,[[-268,46,42],[-213,51,52],[-87,r*.79,r*.82],[-30,r*.82,r*.85],[23,61,60]]);if(egy||classic||tech||ape||jake)for(let i=0;i<7;i++)band(egy?i%3?G:[.59,.117,61]:jake?R:i%2?W:S,-64-i*27,r*.85-i*4,r*.85-i*4,15);let q=ape?H:mr||classic?W:skin;if(tech)q=D;band(q,-251,57,57,30);ball(q,0,-313,0,ape?77:55,74,51);for(let i=-1.5;i<=1.5;i++)ball(q,i*23,-351,-22,ape?21:14,36,26);ball(q,0,-304,-48,26,43,23)}}
 if(k===6||k===7){let a=jake?J:egy||wild?T:tech?D:mr?S:base;if(k===6){shape(a,[[-434,62,70],[-323,76,83],[-151,105,105],[-53,102,103],[47,81,91]]);if(tech)b(S,0,-215,-76,72,113,26,18)}else{shape(a,[[-384,48,53],[-292,52,58],[-137,77,79,14],[-29,75,79],[30,63,68]]);if(classic||old||ape||tech||wild)for(let i=0;i<10;i++)band(wild?F:i%2?W:S,-47-i*32,86-i*3,91-i*3,18);let shoe=mr||old||classic||neo?W:ape?H:priest?T:B;ball(shoe,0,-359,-54,71,59,134);b(shoe,0,-396,-54,69,16,122,13);if(ape||priest)for(let i=-2;i<3;i++)ball(shoe,i*26,-378,-163,17,30,47)}}
 if(k===9&&(egy||wild)){for(let i=-5;i<=5;i++){let x=i*29;line(priest&&Math.abs(i)===4?G:W,[[x*.89,21,55],[x,-130,15],[x*1.17,-317+14*Math.abs(i)+17*sin(i),0]],[21,24,26])}if(priest)for(let i=0;i<5;i++)line(G,[[-85,-44-i*37,-17],[0,-105-i*37,-32],[85,-44-i*37,-17]],5)}
}
