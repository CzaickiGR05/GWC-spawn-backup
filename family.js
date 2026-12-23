// Continuous oval sections; trims share the actual belly and mask surfaces.
export function family(g,k,s){
 const R=[.397,.158,19],K=[.239,.017,338],B=[.162,.012,332],L=[.269,.063,21],F=[.307,.023,326],W=[.974,.005,50],{sin,cos,PI,sqrt}=Math
 function egg(c,x,y,z,w,h,d){g.color(...c);g.sphere([x,y,z],[w,h,d],32)}
 function box(c,x,y,z,w,h,d){g.color(...c);g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],6)}
 function stroke(c,p,r){g.color(...c);g.tube(p,r,10)}
 function grid(c,m,n,f){g.color(...c);let row;for(let j=0;j<=n;j++){let a=[];for(let i=0;i<=m;i++){a.push(f(i/m,j/n));if(j&&i)g.quad(row[i-1],row[i],a[i],a[i-1])}row=a}}
 function shape(c,rows){function surface(a,y,h=0){let j=1;while(j<rows.length-1&&rows[j][0]<y)j++;let u=rows[j-1],v=rows[j],t=(y-u[0])/(v[0]-u[0]),r=i=>(u[i]||0)*(1-t)+(v[i]||0)*t;return [(r(1)+h)*sin(a),y,r(3)-(r(2)+h)*cos(a)]}grid(c,64,rows.length-1,(u,v)=>surface(u*2*PI,rows[Math.round(v*(rows.length-1))][0]));return surface}
 if(k===1){for(let i of [-1,1])stroke(K,[[i*151,364,175],[i*238,477,228],[i*303,563,240]],[43,39,34]);let body=shape(R,[[-191,1,1],[-165,175,140],[-117,273,222,-16],[-47,329,274,-24],[45,366,302,-41],[141,371,317,-51],[232,356,307,-47],[340,328,284,-29],[433,293,238,-12],[494,246,194,-11],[539,150,143,-27],[551,1,1,-27]])
 for(let i of [-1,1]){
 grid(K,20,20,(u,v)=>body(i*(1.05+u*.96+.19*(1-v)),45+v*405,3))
 for(let a of [0,PI])grid(B,8,38,(u,v)=>body(a+i*(.09+.84*v+.082*(u-.5)/.5),71+v*442,10))
 }
 grid(L,72,6,(u,v)=>body(u*PI*2,9+v*78,10));for(let y of [9,87])stroke(B,Array.from({length:65},(_,i)=>body(PI*i/32,y,11)),3)
 for(let i of [-1,1])for(let j of [0,1,2]){let a=i*(.49+.31*j),p=body(a,53,31);g.save();g.translate(...p);g.rotate(0,-a,0);box(L,0,0,0,88,96,53);box([.324,.07,22],0,24,-23,89,42,21);egg(B,0,9,-35,8,8,4);g.restore()}
 egg(B,0,49,-367,65,61,23);egg(R,0,49,-384,57,53,14);egg(K,0,49,-395,35,34,9)
 g.color(...K);g.torus([0,531,-55],[0,1,0],183,24,56);return}
 if(k===2){let face=shape(R,[[-206,1,1,-5],[-191,131,109,-18],[-159,190,159,-24],[-101,217,184,-22],[-52,219,186,-14],[15,211,183,-5],[82,201,171],[139,172,149],[187,120,103],[210,61,53],[217,1,1]])
 for(let i of [-1,1]){grid(B,22,32,(u,v)=>{let w=Math.pow(Math.max(0,sin(PI*v)),.46)*(.58+.56*v);return face(i*(.465+.36*(2*u-1)*w),-68+183*v,4)});stroke([.291,.106,18],Array.from({length:24},(_,j)=>face(i*(.52+.002*j),-64-5*j,1)),2)}
 egg(R,0,-1,-192,37,27,29);stroke(B,[[-19,14,-209],[-28,2,-213],[-21,-10,-214],[-7,-15,-213]],[1,2,2,1]);stroke(R,[[0,186,8],[0,224,8],[0,236,39],[0,224,77]],[52,30,17,2]);return}
 if(k===3){grid(W,32,7,(u,v)=>{let a=(u-.5)*2;return [a*43,(-6+24*v)*sqrt(1-a*a),-12+6*a*a]});return}
 if(k===4){egg(R,0,-117,0,114,187,118);egg(K,0,3,0,138,117,145);shape(K,[[-94,112,119],[-70,134,137],[-29,139,145],[2,137,144]]);shape(B,[[-101,118,121],[-92,121,125]]);return}
 if(k===5){egg(R,0,-109,0,105,165,113);shape(K,[[-280,84,83],[-201,99,106],[-149,103,111]]);shape(R,[[-206,101,108],[-186,104,110]]);egg(B,0,-310,-7,94,99,102);for(let j=0;j<4;j++)egg(K,0,-354,-77+j*45,83,55,33);egg(K,-s*58,-301,-56,50,61,47);return}
 if(k===6){egg(K,0,-134,0,153,228,176);shape(B,[[-234,147,165],[-205,155,174]]);grid(R,24,16,(u,v)=>{let y=-281+v*213,a=s*(-.32+u*1.34),f=sqrt(1-((y+134)/228)**2);return [162*f*sin(a),y,-186*f*cos(a)]});if(s<0){box(L,-166,-164,0,75,172,118);box(L,-169,-82,0,85,58,148)}return}
 if(k===7){shape(R,[[-411,87,101],[-321,118,128],[-190,128,141],[-88,143,152],[-16,132,144],[63,77,89]]);egg(K,0,-38,-54,119,116,111);egg(R,0,-308,-54,134,97,177);egg(K,0,-331,-133,132,78,133);shape(B,[[-395,127,183,-69],[-364,136,187,-69]]);egg(B,0,-392,-69,128,19,182)}
}
