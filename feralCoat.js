// All tailoring uses a meridian measured from the sternum. Rows of the
// pattern: height, inner angle, outer angle. Extra depth lifts a facing.
export function dress(g,cut,k,kit){
 if(k!==0||cut<1||cut>20)return
 const {s,both,paint,loft,ball,line,box,shard,range,Y,D,B,N,S,F,H,R,G,M,A,W,I}=kit
 const {sin,cos,abs,PI,exp}=Math
 const cocoa=[.34,.086,44],hide=[.355,.067,50],tan=[.784,.146,67],gold=[.8,.169,84],navy=[.264,.069,252],slate=[.32,.026,256],ink=[.205,.019,274],black=[.147,.01,283],silver=[.803,.029,243],brass=[.71,.115,75],violet=[.44,.13,305],ice=[.864,.039,231],cream=[.87,.042,88],teal=[.66,.133,207],ash=[.716,.025,268],gray=[.49,.025,280],linen=[.833,.034,91]
 const wolf=[.274,.044,264],rot=[.72,.046,99],rust=[.364,.115,37],olive=[.355,.026,107],ivory=[.927,.022,88],base=[gold,wolf,olive,ivory,S,S,linen,tan,ivory,black][cut-11],bare=[12,15,16].includes(cut),formal=cut===19
 function color(c){paint(c);if(c===silver||c===brass){g.metalness(.74);g.roughness(.29)}else if(c===ink||c===hide||c===black)g.roughness(.372)}
 function stud(c,x,y,z,r){color(c);g.sphere([x,y,z],[r,r,r*.68],8)}
 function plate(c,x,y,z,w,h,d,r=.003){color(c);g.box([x-w,y-h,z-d],[x+w,y+h,z+d],r)}
 // Superellipse flanks, separated pecs, scapula and rectus under cloth.
 const rows=[[-.11,.213,.145],[-.04,.199,.136],[.06,.167,.117],[.116,.165,.12],[.19,.184,.126],[.26,.218,.139],[.305,.236,.149],[.355,.247,.153],[.41,.244,.14],[.451,.232,.119],[.475,.207,.102],[.494,.154,.093],[.513,.113,.086],[.537,.089,.08],[.586,.079,.073]]
 const relief=bare||cut===1?1:cut===2?.76:formal?.15:.43
 const bell=t=>exp(-t*t)
 function point(a,y,h=0){let j=1;while(j<rows.length-1&&rows[j][0]<y)j++
  let [l,w,d]=rows[j-1],[u,v,e]=rows[j],t=(y-l)/(u-l),sx=sin(a),cz=cos(a),r=abs(sx),f=abs(cz)
  let x=(w+(v-w)*t)*sx*(1+.105*cz*cz),z=(d+(e-d)*t)*cz*(1+.17*sx*sx)
  if(cz>0){let m=abs(x),pec=bell((m-.103)/.096)*bell((y-.357)/.078),cleft=bell(m/.016)*bell((y-.347)/.072)
   z+=f*(.036*pec-.018*relief*cleft+.017*relief*bell((m-.049)/.044)*(bell((y-.242)/.034)+bell((y-.179)/.032)+bell((y-.116)/.03))+.009*bell((y-.442-.065*m)/.021))
  }else z-=f*.02*bell((abs(x)-.107)/.069)*bell((y-.38)/.09)
  return [x+h*sx,y,-z-h*cz]}
 function band(c,i,L,h=.005,n=8){color(c);let prev,pattern=[]
  for(let j=0;j<L.length;j++){
   if(j&&h>0){let [y,a,b]=L[j-1],[u,v,w]=L[j];let steps=Math.ceil((u-y)/.037)
    for(let m=1;m<steps;m++){let t=m/steps;pattern.push([y+(u-y)*t,a+(v-a)*t,b+(w-b)*t])}}
   pattern.push(L[j])}
  for(let [y,a,b,r=h] of pattern){let ring=range(n,t=>point(i*(a+(b-a)*t),y,r));if(prev)for(let j=0;j<n;j++)g.quad(prev[j],prev[j+1],ring[j+1],ring[j]);prev=ring}}
 function seam(c,i,L,w=.003,h=.008){color(c);g.tube(L.map(([y,a,r=h])=>point(i*a,y,r)),w,6)}
 function button(c,i,y,a,r=.006,h=.013){stud(c,...point(i*a,y,h),r)}
 const levels=[-.04,.006,.06,.093,.116,.146,.179,.208,.242,.26,.275,.305,.344,.38,.41,.435,.451,.475,.494,.513,.537,.586]
 const neck=cut===11?rot:cut===12?wolf:cut===14?black:cut===13?[.669,.038,82]:S
 for(let i of both){band(base,i,levels.slice(1,-2).map(y=>[y,0,PI]),0,18);band(neck,i,levels.slice(-3).map(y=>[y,0,PI]),0,18)}
 loft(neck,[[.578,.079,.072],[.585,.079,.073],[.589,0,0]])
 function belt(c,lo=.006,hi=.083){color(c);loft(c,[[lo,.181,.128],[lo+.006,.204,.148],[hi-.009,.187,.143],[hi,.165,.125]],36,.835)}
 function buckle(c,bg,w=.055,h=.034){plate(c,0,.044,-.154,w,h,.009,.005);plate(bg,0,.044,-.162,w-.01,h-.009,.005);plate(c,.018,.044,-.169,w*.52,.003,.003,.001)}
 function xbadge(c,bg,r){for(let [mat,scale,z] of [[c,1,-.164],[bg,.84,-.168]]){color(mat);g.cylinder([0,.046,-.137],[0,.046,z],r*scale,r*scale,24)}for(let i of both){let a=r*.56,b=r*.17;shard(c,[[-a-b,.046-i*(a-b),-.172],[-a+b,.046-i*(a+b),-.172],[a+b,.046+i*(a-b),-.172],[a-b,.046+i*(a+b),-.172]],.006)}}
 function collar(c,top,r){loft(c,[[.471,.105,.1],[.498,r+.009,.108],[top-.004,r,.095],[top,r-.008,.088],[top-.008,.077,.074]],28,.94,(x,y,z,h)=>[x,y-.024*Math.max(0,cos(h))**5,z])}
 function hair(i,count,y0,y1,a0,a1,c){paint(c);for(let j=0;j<count;j++){let y=y0+(y1-y0)*(j*.618%1),a=a0+(a1-a0)*(.5+.5*sin(173*j));g.tri(point(i*a,y,.004),point(i*(a+.017),y,.005),point(i*(a+.03*sin(j*7)-.046),y-.009-.009*(j%3),.005))}}
 const red=[.442,.145,23],blue=[.455,.141,253],jacket=cut===16?ivory:cut===13?olive:black
 for(let i of both){
 if([11,14,18].includes(cut)){
 let ink=cut===18?rust:I
 if(cut!==11)band(ink,i,[[.065,0,.44],[.32,0,.32],[.49,0,.5],[.526,0,.88]],.006)
 for(let n=0;n<4;n++){let y=.155+n*.075;band(ink,i,[[y-.049,.36,.37],[y,1,2.25],[y+.043,1.53,1.62]],.009)}
 if(cut===18)band(rust,i,[[.11,.81,PI],[.31,.93,PI],[.48,.48,PI],[.524,.39,PI]],.011)
 if(cut!==14)for(let j=0;j<12;j++){let y=.13+.029*j,a=.24+Math.abs(sin(j*31+i))*2.3;band(cut===11?[.33,.12,24]:S,i,[[y-.05,a,a+.01],[y,a-.12,a+.16],[y+.03,a+.08,a+.12]],.016)}
 }
 if(cut===12){for(let j=0;j<175;j++){let a=i*PI*(j*.618%1),y=.15+.355*(j*.387%1);line(j%3?wolf:slate,[point(a,y),point(a,y-.016,.02),point(a,y-.065,.036)],[.019,.016,.0005],5)}band(gold,i,[[.045,0,PI],[.113,0,PI],[.125,.95,1.45],[.23,1,1.02]],.021);if(i===1)band(gold,i,[[.325,1,1.01],[.458,.82,2],[.49,.76,2.1]],.05)}
 if(cut===15||cut===16){hair(i,300,.26,.476,.01,1.22,H);hair(i,100,.1,.31,.01,.32,H)}
 if(cut===15){seam(silver,i,[[.53,1.2],[.475,.59],[.383,.27],[.31,.01]],.004,.013);plate(silver,i*.018,.291,-.188,.015,.03,.005,.005);for(let j=0;j<4;j++)plate(slate,i*.018,.3-.007*j,-.194,.009,.001,.001,.0005)}
 if([13,16,17,19].includes(cut)){
 let a=cut===19?i*.29:cut===16?.57:.43,L=[[.055,a*.4,PI],[.23,a*.56,PI],[.385,a,PI],[.47,.67,PI],[.523,.84,PI]]
 band(jacket,i,L,.016,24);seam(cut===17?silver:cut===16?linen:slate,i,L.map(([height,angle])=>[height,angle]),.005,.023)
 band(cut===16?linen:cut===13?gray:ink,i,[[.29,a*.77,a*.79],[.424,.51,1.03],[.446,.58,.82],[.47,.63,1.14],[.525,.8,1.4]],.027)
 for(let j=0;j<6;j++)button(cut===17?red:silver,i,.1+j*.05,a*(.48+j*.09)+.06,.007,.025)
 if(cut===17)for(let j=0;j<16;j++)seam(cream,i,[[.13,j*.021],[.38,j*.021],[.45,j*.026]],.002,.009)
 if(cut===13)for(let j=0;j<16;j++)band(olive,i,[[-.115+.06*sin(j*32),.35+j*.17,.36+j*.17],[.09,.22+j*.17,.51+j*.17]],.046)
 if(cut===19&&i===1){seam(silver,1,[[.08,-.16],[.22,-.04],[.34,.11],[.404,.51]],.005,.038);ball(black,.235,.442,0,.113,.104,.106);plate(ink,.255,.391,0,.074,.04,.102,.027);line(slate,[[.21,.414,-.108],[.31,.366,-.09],[.33,.39,0]],.009);stud(silver,.28,.398,-.107,.009)}
 }
 if(cut===20){band(blue,i,[[.08,0,PI],[.23,.51,2.6],[.351,.97,2.2],[.45,.62,2.57],[.518,.72,2.4]],.009);collar(blue,.54,.1)}
 }
 if(cut===20){for(let [c,r,z] of [[I,.086,-.195],[W,.078,-.2]]){paint(c);g.cylinder([0,.352,-.147],[0,.352,z],r,r,36)}line(I,[[-.02,.294,-.205],[-.02,.409,-.205],[.05,.338,-.205],[-.047,.338,-.205]],.011,9)}
 belt([11,12,18].includes(cut)?red:cut===16?hide:cut===14?ivory:black);if(cut===16)ball(brass,0,.044,-.153,.06,.036,.012);else if(cut===11)xbadge(black,red,.046);else buckle(cut===12?red:silver,black)
}
