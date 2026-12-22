// Same joint origins and 1 mm workshop units as the live-action cuts.
export function issue(g,c,k,s,e,line){
const {sin:S,cos:C,PI}=Math,grey=c===12,world=c===13,nul=c===14,ash=c===15,joe=c===16,cos=c===17,punk=c===18,monk=c===19,old=c===20,vest=monk||old,short=c===11||cos||punk
const black=[.135,.018,270],white=[.95,.011,237],steel=[.72,.036,245],edge=[.38,.056,244],red=[.55,.213,26],lime=[.89,.23,132],gold=[.75,.137,73],ink=[.29,.07,191],navy=[.332,.079,254],jade=[.259,.05,202],purple=[.484,.2,320],greyBlue=[.56,.024,260],G=[[.801,.21,130],[.797,.021,255],[.45,.129,147],[.522,.087,312],[.226,.024,270],greyBlue,[.633,.197,145],[.79,.199,129],greyBlue,[.421,.069,154]][c-11],P=short?purple:grey?[.375,.013,247]:joe||monk?navy:old?jade:nul?[.245,.028,48]:black
const chrome=cos&&s<0,metal=chrome||nul&&s>0,arm=metal?steel:joe?navy:world&&k>=4?[.338,.127,23]:G
function orb(a,x,y,z,r){e(a,x,y,z,r,r,r)}
function ring(a,y,w,h,d=w,x=0,z=0){g.save();g.color(...a);g.translate(x,y,z);g.scale(1,1,d/w);g.cylinder([0,-h/2,0],[0,h/2,0],w,w,36);g.restore()}
function plate(a,...p){g.color(...a);for(let i=2;i<p.length;i++)g.tri(p[0],p[i-1],p[i])}
function shine(b=true){g.metalness(b?.72:0);g.roughness(b?.26:.68)}
function glow(a=lime){g.emissive(...a,2.1)}function off(){g.emissive(0,0,0,0)}
function rune(p,r=13){let a=ash?red:lime;glow(a);line(a,p,r);off()}
function fray(y,r){for(let j=0;j<22;j++){let x=r*S(j*2.4),z=r*C(j*2.4);plate(P,[x-42,y,z-24],[x+44,y,z+28],[x*1.06,y-57-96*Math.abs(S(j*14)),z*1.06])}}
if(k===1){
 e(G,0,24,0,169,203,165);e(G,0,-66,-58,153,137,135);e(G,0,-139,-122,114,65,81);e(G,0,-9,-169,32,53,45);e(G,0,-30,-184,49,26,43)
 for(let i of [-1,1]){let cy=cos&&i<0,a=cy?steel:G;if(cy)shine();e(a,i*161,0,-2,28,59,29);e(a,i*94,-35,-128,61,54,58,0,i*.26);e(a,i*67,63,-143,86,42,49,0,i*.22);e(black,i*67,18,-173,48,22,18,0,i*.26);let light=cy||ash?red:nul||world?lime:white,lit=cy||ash||nul||world||vest;if(lit)glow(light);e(light,i*62,14,-190,cy?22:31,cy?22:11,8,0,i*.22);off();if(!lit)e(black,i*57,15,-198,8,11,6);line(black,[[i*12,32,-195],[i*87,47,-192],[i*129,55,-165]],8);e(black,i*21,-43,-209,10,6,8);line(c<19?black:jade,[[i*41,-36,-188],[i*78,-57,-181],[i*97,-94,-161]],4)
 if(cy){e(steel,-84,-108,-146,65,75,61);e(steel,-92,84,-118,69,101,64);for(let j=0;j<4;j++)line(edge,[[-49,-72-j*20,-205],[-116,-55-j*21,-196],[-154,-25-j*18,-115]],6);shine(false)}
 if(punk){orb(white,i*179,1,-25,23);for(let j=0;j<3;j++){g.color(...steel);g.torus([i*179,42-j*38,4],[0,0,1],19,5)}}
 if(nul)for(let j=0;j<2;j++)rune([[i*12,184-j*48,-117-j*32],[i*66,148-j*38,-134-j*21],[i*149,119-j*37,-79]],10)
 if(old)for(let j=0;j<15;j++){let x=i*(136+25*S(j));line(j%4?white:steel,[[x,88,30+j*4],[x*1.14,-55,35+j*6],[x*1.39,-212+58*C(j),112+j*4]],[22,37,4])}}
 if(joe)line(black,[[-72,-84,-193],[0,-98,-206],[55,-92,-198],[85,-68,-186]],7);else{e(black,0,-91,-190,81,monk?52:25,17);for(let j=-5;j<=5;j++)e(white,j*13,-78-j*j*.57,-207+j*j*.24,6,10,5)}
 if(monk)orb(steel,0,122,-147,14)
 else if(old){for(let j=-12;j<=12;j++){let x=j*10;line(j%4?white:steel,[[x,-66+Math.abs(x)*.26,-173],[x*1.12,-146,-205],[1.39*x,-331+Math.abs(x)*.83+22*S(j),-211]],[17,32,3]);e(white,x*.74,-58,-204,20,13,21,0,-x*.004)}}
 else if(joe){ring(navy,132,262,24,235);ring(navy,211,186,154,180);ring(black,167,197,44,184);e(navy,0,275,0,182,38,175)}
 else if(ash||punk){for(let j=-8;j<=8;j++){let a=j*.189;g.color(...(ash?white:lime));g.cylinder([0,178*C(a)+21,145*S(a)],[21*S(j), (punk?335:272)*C(a)+12,260*S(a)],52,2,9)}}
 else if(!nul){e(black,0,140,13,172,97,161);for(let j=0;j<58;j++){let a=2.4*j;line(black,[[102*S(a),190,95*C(a)],[142*S(a),144,138*C(a)],[172*S(a)+21,95+24*S(j)-(c===11?0:69+38*C(a)),169*C(a)]],[36,36,2])}}
 return}
if(!k){e(P,0,0,0,381,224,269);e(G,0,885,-76,232,215,207);e(G,0,337,0,365,441,234);e(G,0,639,0,549,317,299)
 for(let i of [-1,1]){let a=cos&&i<0?steel:G;e(G,229*i,814,39,336,157,233,0,-i*.31);e(G,i*246,623,178,252,282,146,0,-i*.28);if(!joe&&!grey)e(a,i*229,645,-196,vest?179:258,185,vest?122:155,0,i*.16)
 for(let j=0;j<4;j++){e(G,i*98,454-j*104,-200,105,75,73);e(G,i*250,471-j*83,-128,99,64,74,0,i*.49)}
 if(cos&&i<0){g.save();g.scale(-1,1,1);shine();for(let j=0;j<4;j++){line(edge,[[31,566+j*50,-288],[143,544+j*47,-348],[297,587+j*43,-348],[426,644+j*43,-289]],15);orb(white,310,591+j*43,-362,9)}for(let j=0;j<3;j++)line(steel,[[87,770,-289],[208,897+j*28,-215],[411,807,-138],[488,742,144]],22);shine(false);g.restore()}
 if(nul){rune([[34*i,561,-285],[137*i,640,-351],[275*i,678,-357],[359*i,818,-247],[370*i,903,-101]],22);rune([[154*i,650,-359],[159*i,781,-311]],17);glow();orb(lime,139*i,651,-355,38);off()}
 if(ash||world||monk){for(let j=0;j<3;j++){let p=[[i*26,547+j*76,-299],[i*146,573+j*65,-351],[i*274,564+j*91,-349],[i*378,633+j*77,-328],[i*465,603+j*96,-241]];if(ash)rune(p,8);else{p[1][1]+=j*29;p[3][0]-=j*37;line(monk?edge:lime,monk?p.slice(0,2):p,monk?4:7);if(world)rune(p,4)}}if(ash)for(let j=0;j<4;j++)rune([[0,455-j*93,-268],[132*i,420-j*91,-281],[245*i,451-j*83,-221],[330*i,467-j*74,-146]],7)}
 if(punk){line(white,[[i*181,1110,-303],[i*196,878,-287],[i*163,655,-368],[0,487,-294],[0,116,-283]],6);for(let j=0;j<14;j++){g.color(...steel);g.torus([i*(107+j*21),40-109*S(j*.22),-295+j*j*.89],[0,j%2,.6],24,8)}}}
 if(vest||grey||joe){let cloth=grey?[.711,.023,243]:P,rows=[[-57,433,302],[166,419,302],[434,454,316],[649,585,402],[790,565,361],[906,384,255],[978,219,183]];function pt(j,a){let [y,w,d]=rows[j];return [w*S(a),y,-d*C(a)]}
 for(let i of [-1,1]){for(let j=0;j<6;j++)for(let n=vest?5:0;n<32;n++){let a=i*n*PI/32,b=a+i*PI/32;g.color(...(joe&&n<j-1?white:cloth));g.quad(pt(j,a),pt(j,b),pt(j+1,b),pt(j+1,a));if(joe&&n>j)line(edge,[pt(j,a),pt(j+1,a)],2)}
 if(vest||joe)line(monk?white:old?black:edge,rows.map((r,j)=>pt(j,i*(joe?.06+j*.093:.49))),monk?24:14)
 if(old)for(let j=0;j<3;j++){shine();e(gold,i*(242+j*77),803+j*9,-345+j*41,53,52,24);shine(false)}
 if(grey)line(greyBlue,[[i*200,911,-231],[i*275,749,-343],[i*235,611,-379],[i*85,310,-312]],9);if(grey)for(let j=0;j<8;j++)plate(cloth,[i*410,819,-154+j*44],[520*i,750,-138+j*44],[i*516,608+103*S(j),-173+j*44])}
 if(joe){for(let i of [-1,1])plate(edge,[210*i,923,-218],[363*i,781,-316],[265*i,740,-371],[307*i,685,-386],[43*i,391,-335]);line(red,[[0,870,-316],[0,670,-419],[0,476,-358]],36);for(let j=0;j<5;j++)orb(steel,0,397-j*83,-317,13)}}
 if(nul)glow();if(vest||punk||nul||world)ring(nul?lime:old?red:punk?black:white,65,409,122,289);off();if(punk)e(steel,0,61,-289,98,55,16);return}
if(k<=5){if(metal)shine();if(k<=3){e(arm,0,-37,0,222,222,234);e(arm,0,-248,0,189,266,198);e(arm,0,-232,-89,157,212,136)
 if(old||chrome){shine();for(let j=0;j<3;j++)e(old?[.61,.108,68]:steel,0,97-j*48,0,227+j*9,132,249+j*5)}
 if(nul||ash||world)for(let j=-1;j<=1;j++)rune([[j*74,96,-176],[j*82-21,-43,-232],[j*80+35,-187,-223],[j*50,-312,-209]],nul?16:6)
 if(punk){if(s>0){e(ink,0,-30,-230,94,91,16);e(ink,0,-106,-217,59,56,18);for(let i of [-1,1])orb(G,i*38,-38,-247,21)}else{for(let i of [-1,1]){e(red,i*36,-36,-230,57,76,18,0,-i*.53);for(let j=0;j<3;j++)line(ink,[[i*68,-33-j*19,-228],[i*(161-14*j),7-j*31,-178]],9)}e(white,0,-39,-249,110,31,8);let font=['101111101101101','111100110100111','111010010010010','010101111101101','100100100100111'];font.forEach((f,n)=>{for(let j=0;j<15;j++)if(f[j]==='1')orb(black,78-n*34-j%3*9,-21-9*Math.floor(j/3),-258,6)})}}}
 else{e(arm,0,-163,0,174,277,182);e(arm,0,-335,0,127,182,135);e(arm,0,-475,0,148,141,164);for(let j=-1;j<3;j++)e(arm,-s*42,-550,j*67-31,108,79,46);e(arm,-s*103,-472,-108,69,90,63,.6)
 if(old||metal){shine();for(let j=0;j<9;j++)ring(j%2?steel:greyBlue,-61-j*38,193-j*4,37)}
 if(punk||world||monk)for(let j=0;j<16;j++){let a=j*PI/8;line(punk?ink:world?black:edge,[0,1,2,3,4,5].map(n=>{let r=[162,174,180,180,163,141][n],b=a+.25*n+.21*S(n*3+j);return [r*S(b),-42-n*61,r*C(b)]}),punk?13:6)} }
 if(chrome){for(let j=-1;j<2;j++){line(edge,[[j*85,-47,-200],[j*85,-325,-199]],26);line(white,[[j*85,-152,-218],[j*85,-305,-214]],12);orb(black,j*85,-61,-215,19)}}if(nul)rune([[0,96,-178],[81,-122,-201],[0,-223,-220],[31,-381,-165]],17);return}
if(k<=7){e(short?G:P,0,-259,0,209,312,212);ring(P,short?-178:-235,222,short?383:576,231);if(short)fray(-349,219);if(nul)rune([[81*s,0,-211],[90*s,-172,-224],[0,-191,-237],[0,-366,-237]],20)}else if(k<=9){e(G,0,-176,24,165,281,172);e(G,0,-351,0,122,192,124);if(!short){ring(P,-180,192,joe||vest?527:418,206);if(!joe&&!vest)fray(-366,194)}}else{e(joe?white:G,0,-25,-63,157,97,236);if(joe){e(black,0,-90,-91,169,41,277);e(black,0,-48,-262,136,64,102)}else for(let j=0;j<5;j++)e(G,s*(j*62-120),-61,-251+j*13,42-j*3,52,95-j*6)}
if(joe&&k<10)for(let j=0;j<32;j++){let a=j*PI/16;line(edge,[[S(a)*(k<8?223:193),0,C(a)*(k<8?232:207)],[S(a)*(k<8?223:193),k<8?-366:-436,C(a)*(k<8?232:207)]],2)}
}
