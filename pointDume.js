// Local z points over the Pacific. All storeys share the cliff datum.
export function estate(g,{b,o,line,ring,paint,turn,W,B,G,D,R,L,Y,P,T,U,wood,ink,sand,light}){
const {cos:C,sin:S,PI}=Math,A=2*PI,cream=[.84,.022,73],hide=[.39,.059,47],coal=[.22,.012,245],gold=[.7,.11,70],leaf=[.36,.088,135],red=[.46,.16,28],silver=[.67,.014,242],teal=[.59,.091,200]
function at(x,y,z,a,f){g.save();g.translate(x,y,z);turn(a,f);g.restore()}
function oval(c,x,y,z,r,d,h,q=1){g.save();g.translate(x,y,z);g.scale(1,1,d/r);o(c,0,0,0,r,h,r*q,80);g.restore()}
function ball(c,x,y,z,r,h,d){paint(c);g.sphere([x,y,z],[r,h,d],14)}
function arc(c,x,z,r,d,y,h,th,start=-PI/2,end=PI/2,n=64){paint(c);function pt(i,k){let a=start+i*(end-start)/n,f=k%2?th:0;return [x+(r-f)*S(a),y+(k>=2?h:0),z+(d-f)*C(a)]}for(let i=0;i<n;i++)for(let [a,b] of [[0,1],[1,3],[3,2],[2,0]])g.quad(pt(i,a),pt(i,b),pt(i+1,b),pt(i+1,a))}
function palm(x,z,h){line(wood,[x,-2,z],[x+.9,h,z],.24);for(let i=0;i<19;i++)at(x+.9,h,z,i*2.4,()=>{paint(i%3?leaf:P);for(let j=0;j<11;j++){let t=j*.1,y=(5+S(i)*3)*t-7*t*t;for(let s of [-1,1])g.tri([0,y,4*t],[0,y+.48-t,4*t+.46],[s*(.24+.43*S(t*PI)),y-.34,4*t+.46])}})}
// The main shell wraps the ocean-facing salon, leaving the ramp open on the east.
b(W,-9,-.15,3,64,.53,31);b(W,-24,-.16,24,10,.55,15);arc(W,1,18,22,22,-.36,.48,22);b(W,1,-.15,16,44,.53,5)
for(let [r,y,h,c] of [[22,-.54,.21,B],[21.88,-1.53,.99,W],[21.53,-2.17,.64,cream],[20,-2.47,.34,ink],[21.15,1.09,.09,D],[20.15,.12,.14,B]])arc(c,1,19,r,r,y,h,.68)
for(let i=-13;i<=13;i++){let a=i*PI/26;line(ink,[1+20*S(a),.1,18+19*C(a)],[1+21.2*S(a),5.3,18+20.2*C(a)],.057);line(D,[1+21*S(a),0,19+21*C(a)],[1+21*S(a),1.1,19+21*C(a)],.043)}
// Wind-swept roof: continuous asymmetric eaves rather than concentric storeys
function ribbon(x,z,r,d,y,lean){let n=96;function p(i,f,h){let a=i*A/n,u=r*S(a)*f,v=d*C(a)*f;return [x+u,y+h+lean*u+.64*f*f*C(a*2),z+v+.014*u*u]}
 for(let i=0;i<n;i++){for(let [f,h,q,j,c] of [[1,0,1,.46,W],[1,.46,.9,.51,W],[.9,.51,0,.5,cream],[1,0,.94,-.07,D],[.94,-.07,0,-.06,wood]]){paint(c);g.quad(p(i,f,h),p(i+1,f,h),p(i+1,q,j),p(i,q,j))}}}
ribbon(1,18,24,23,5.28,-.014);ribbon(-9,-1,33,13,10.04,-.013);ribbon(29,0,16,13,9.6,.015);ribbon(-26,2,17,12,5.47,0)
for(let [x,z,r,d] of [[-13,3,25,9],[28,3,14,10]]){oval(W,x,5.12,z,r+1,d+1,.6);oval(G,x,5.72,z,r,d,4.45);for(let i=0;i<52;i++){let a=A*i/52;line(ink,[x+r*S(a),5.7,z+d*C(a)],[x+r*S(a),10,z+d*C(a)],.069)}oval(ink,x,10.7,z,3,3,.19);ring(D,10.97,3,.16,x,z)}
for(let i=0;i<5;i++)at(7,6.43,28,.17*i-.18,()=>b(ink,0,0,5,.48,.13,4.5));oval(W,-9,5.1,9,3,3,5.98);o(G,-9,11.08,9,2.84,.2);ring(D,11.24,2.84,.14,-9,9)
for(let s of [-1,1]){b(W,12*s,2.65,-10,18,5.1,.6);b(wood,12*s,2.62,-9.6,12,4.7,.21);b(G,s*4,2.57,-10.24,2,4.9,.16);b(W,s*19,2.6,-3,.6,5.12,14)}b(W,0,5.28,-3,39,.49,17);b(wood,0,4.98,-3,37,.16,14)
// Interior: stone under the cylindrical skylight, walnut hearth, conversation pit and bar
oval(ink,-9,.12,9,2.1,2.1,.16);ring(D,.28,2,.09,-9,9);paint(T);g.hull([[-10,.3,8],[-8,.3,8],[-8,.3,10],[-10,.3,10],[-9.6,4,9.6],[-8.4,3.5,9],[-9.1,4.53,8.5]])
for(let i=0;i<30;i++)ball(sand,-9+1.48*S(i),.34,9+1.48*C(i),.22,.19,.23)
oval(wood,9,.09,13,2.65,2.55,5.7);b(ink,9,1.05,15.34,3.9,1.61,.72,.09);b(sand,9,.33,15.68,5,.32,1.34,.12);for(let i=0;i<22;i++)ball(i%3?gold:R,7.39+i*.154,.55,15.76,.12,.22+.19*C(i*37),.1)
oval(sand,0,.115,25,9.6,7.4,.045);arc(hide,0,25,7,5.8,.15,.29,1.36,1.89,4.43);for(let i=-5;i<=5;i++){let a=i*.22;at(6.2*S(a),.55,25-5.1*C(a),-a,()=>{b(cream,0,0,0,1.37,.32,1.25,.14);b(cream,0,.42,-.51,1.39,.84,.31,.14);if(i%3===0)b(hide,0,.45,-.15,.61,.54,.28,.12)})}
o(B,0,.14,25,1.34,.44);o(G,0,.58,25,2.05,.08);ring(D,.61,2,.047,0,25);for(let i=0;i<3;i++)b(i%2?W:R,.7,.69+i*.065,25,.61,.06,.43);for(let s of [-1,1]){ball(hide,6*s,.62,27,1.26,.51,1.03);ball(cream,7*s,.72,29,1.1,.62,.94)}
b(wood,-18,.68,4,9,1.18,1.33);b(ink,-18,1.31,4,9.5,.14,1.64,.05);for(let i=0;i<6;i++){let x=-21.5+i*1.37;o(D,x,.11,5.72,.33,.07);o(D,x,.15,5.72,.063,.73);o(hide,x,.86,5.72,.41,.15);o(i%2?teal:gold,x,1.38,3.6,.11,.41,.069);line(B,[x,5,4],[x,3,4],.021);o(light,x,2.75,4,.32,.31,.13)}
// pool, cabanas, private landing pad, planting
b(W,-36,-1.39,15,24,2.99,34,.47);b(U,-38,.21,19,16,.14,20);b(G,-38,-.44,32,16,.96,.14);for(let i=0;i<4;i++){b(wood,-27,.37,10+i*5,3.9,.31,1.54);b(cream,-27,.62,10+i*5,3.83,.21,1.49,.09);b(cream,-25.58,.88,10+i*5,.73,.51,1.45,.1)}for(let x of [-42,-34]){o(D,x,.21,5,.058,3);o(cream,x,3,5,2.66,.66,.13)}
for(let [x,z,h] of [[-45,3,16],[-30,28,14],[-22,33,17],[37,19,14],[41,14,12],[-34,-16,15],[20,-17,13]])palm(x,z,h)
o(W,46,-1,-22,14,1.28,13);o(B,46,.28,-22,12.4,.05);ring(W,.35,10,.24,46,-22);for(let x of [43,49])b(W,x,.36,-22,1.6,.05,12);b(W,46,.36,-22,6,.05,1.5)
// east descent and workshop
b(D,3,-8.25,27,56,.5,23);arc(D,1,19,20,20,-8.38,.38,20);b(B,1,-4.1,15,46,7.65,.6);b(B,-20,-4,26,1,8,22);b(W,31,-4,16,1,8,44);b(W,21.8,-4.1,9,.46,7.7,22);b(W,26,-.21,-7,10,.66,6);for(let i=0;i<52;i++)b(D,26.45,-.155*i-.062,-3.75+i*.5,8.85,.32,.54);for(let s of [-1,1])line(Y,[26+s*3.55,.19,-4],[26+s*3.55,-7.83,22],.045)
for(let i=-6;i<=6;i++){let a=i*.19;at(1+19.5*S(a),0,19+19.5*C(a),a,()=>{b(W,0,-7,0,3.92,2,.72);b(D,0,-4,.18,.22,6,.22);if(i%2===0){paint(W);g.hull([[-.78,-2,2.22],[.78,-2,2.22],[-.78,-2,-2],[.78,-2,-2],[-.23,-16,-1.6],[.23,-16,-1.6],[-.26,-16,-5],[.26,-16,-5]])}})}
for(let i=0;i<7;i++){let x=-12+i*3.5; b(D,x,-5,15.46,3.38,6,.38);b(ink,x,-5,15.72,3,5.5,.21);for(let s of [-1,1])b(L,x+s*1.34,-5,15.9,.06,5.44,.09);b(L,x,-2.39,15.9,2.68,.09,.1);o(B,x,-8,16.45,1.53,.44);ring(L,-7.54,1.2,.034,x,16.45);let suit=[silver,D,R,red,R,silver,red][i];at(x,-7.54,16.45,0,()=>{ball(suit,0,2.23,0,.31,.37,.28);ball(i<2?silver:gold,0,2.19,.15,.26,.27,.17);b(L,0,2.22,.32,.39,.043,.035);ball(suit,0,1.53,0,.52,.61,.33);ball(L,0,1.65,.32,.12,.12,.03);for(let s of [-1,1]){ball(suit,s*.53,1.76,0,.23,.23,.28);line(suit,[s*.54,1.65,0],[s*.66,.86,.12],.15);line(suit,[s*.24,1.13,0],[s*.29,.08,0],.2);b(suit,s*.28,.134,.11,.39,.27,.61,.07)}})}
for(let i=0;i<9;i++){let x=-17+i*5;b(B,x,-.76,26,.29,.47,19);b(L,x,-1.04,26,.13,.08,12)}
o(ink,-2,-7.98,26,4,.17);for(let r of [3.87,3.4,2.5,1.6])ring(r===3.4?L:D,-7.79,r,.055,-2,26)
for(let s of [-1,1]){let x=-2+s*4.1;o(D,x,-8,26,.68,1);line(gold,[x,-7,26],[x+s,-5,25],.28);line(gold,[x+s,-5,25],[x-s,-4,26],.21);line(ink,[x-s,-4,26],[x-s*1.6,-5,26],.14);ball(D,x+s,-5,25,.36,.36,.36)}
for(let x of [-13,8])for(let z of [22,28]){b(B,x,-7.47,z,4,1,1.6);b(D,x,-6.91,z,4.26,.16,1.86);for(let i=0;i<3;i++){let u=x-1.32+i*1.32;b(ink,u,-6.13,z-.44,1.28,.88,.15);b(teal,u,-6.13,z-.35,1.2,.76,.04);for(let j=0;j<6;j++)b(L,u-.46,-6.39+j*.1,z-.32,.2+.14*S(i+j),.024,.024);b(D,u,-6.8,z+.3,.9,.07,.37)}}
for(let i=0;i<4;i++)b(Y,14+i*4,-7.96,30,.12,.039,9)
}
