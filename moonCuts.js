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
 if(k===2){
 let human=marc||wild||priest,face=classic||ape?B:human?T:tech?D:W
 shape(face,[[-125,29,51,-41],[-108,57,71,-26],[-62,81,89,-9],[-24,94,103],[9,94,99],[39,98,108],[84,92,95],[117,68,71],[138,18,24]])
 if(neo){shape(W,[[-199,137,127],[-117,99,117],[4,104,116],[91,99,104],[142,72,77],[168,35,37],[173,6,7]]);moon(G,62,-114,43,PI,1.45);return}
 for(let s of sides){let x=s*41
 if(human||ape){ball(face,s*92,-3,4,15,31,19);ball(ape?F:T,x,-21,marc?-74:-85,41,27,17);line(H,[[s*9,26,-109],[s*46,40,-100],[s*73,34,-76]],[5,10,3]);if(wild)line(W,[[s*8,28,-113],[s*46,41,-103],[s*76,33,-81]],8)}
 let p=marc||mr?[[s*18,10,-106],[x,14,-104],[s*62,19,-87]]:[[s*15,8,-103],[x,13,-100],[s*65,23,-81]];line(B,p,marc||mr?[1,9,1]:[4,13,4]);line(W,p.map(([x,y,z])=>[x,y,z-5]),[1,8,1],priest||ape||wild?.12:2.85);if(priest||ape||wild)ball(B,x,14,-114,4,6,3)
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
