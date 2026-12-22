const {sin,cos,PI,abs}=Math,T=PI*2
export function tailor65(K,grid,face,body){
 let school=K===103,classic=K===106,webb=K===107,raimi=K===108,venom=K===105
 function oval(x,y,z,w,h,d,c,b=2){grid(14,9,(u,v)=>[x+w*cos(T*u)*sin(PI*v),y+h*cos(PI*v),z+d*sin(T*u)*sin(PI*v),b,c])}
 function curl(c,b,n,fn){grid(9,n,(u,v)=>{let [x,y,z,r]=fn(v);return [x+r*cos(u*T),y,z+r*sin(u*T),b,c]})}
 if(K===104)return
 if(venom){for(let s of [-1,1]){for(let j=0;j<4;j++)curl(0,s>0?9:12,5,v=>[s*(.155+j*.024+v*.04),1.409+.115*v-.016*j,0,.033*(1-v)])
 for(let i=0;i<6;i++)grid(4,3,(u,v)=>face(s*(.16*i+.16*u),1.91+.78*(i/6)+.56*v*sin(PI*u),.006,5))
 for(let i=0;i<3;i++)grid(17,3,(u,v)=>body(s*(.28+u*1.7),5.6+i*1.22+u+.37*v,.004,5))}
 grid(7,70,(u,v)=>[.04*sin(24*v)+(u-.5)*.05+.032,.95+.84*v,-.135-.064*v, v>.69?2:v>.15?1:0,7]);grid(8,38,(u,v)=>[.035+.19*v+.065*sin(11*v)+(u-.5)*.071*(1-v),.97-.52*v,-.136-.05*v,28+v*2,7]);return}
 for(let s of [-1,1]){
 let big=K<107?1:.83
 oval(s*.083,1.634,-.023,.018,.028,.013,6)
 grid(19,9,(u,v)=>face(s*(.147+.565*u),4.57+.14*u+(v-.5)*.8*big*sin(PI*u)**.62,.003,5))
 for(let [r,c,e] of [[.009,9,0],[.006,0,.002],[.002,5,.004]])oval(.037*s+(c===5?.003:0),1.657+(c===5?.003:0),-.122-e,r*big,r*big,.004,c)
 grid(18,3,(u,v)=>face(s*(.14+.67*u),4.6+.22*u+.39*big*sin(PI*u)**.65+.135*v,.006,0))
 grid(18,3,(u,v)=>face(s*(.14+.67*u),5.26+.23*sin(PI*u)+.17*u+.19*v,.004,10))
 if(school&&s>0)oval(.05,1.679,-.111,.0025,.006,.003,5)
 }
 oval(0,1.627,-.132,.011,.009,.011,6);oval(0,1.638,-.13,.007,.017,.008,6)
 grid(27,6,(u,v)=>face((u-.5)*.66,2.73+.13*abs(2*u-1)+(v-.45)*(.34+.08*sin(PI*u*3))*sin(PI*u),.004,11))
 oval(0,1.708,.001,.105,.092,.103,8)
 for(let i=0;i<26;i++){let a=.87+i*.18,s=sin(a),length=webb?.121:classic?.447:school?.231:raimi?.308:s>0?.324:.14
 curl(8+i%3*4,2,20,v=>{let r=.052+.053*sin(Math.min(1,2*v)*1.57)+.012*sin(8*v+i*.21);return [s*r,1.783-length*v,-.012-cos(a)*r+.026*v,.027*(1-v**5)]})}
 for(let i=-8;i<=8;i++){let x=i*.01;curl(i%3===0?12:8,2,16,v=>{let straight=webb||classic;return [straight?x:x*.5-.019+v*(i<0?-.066:.09),1.792-v*(straight?.093+.009*cos(i*2):.059+.072*abs(i/8)),-.041-.08*sin(1.6*v)+x*x*4,.017*(1-v**4)]})}
 if(webb)curl(8,2,32,v=>[.02*sin(v*7),1.758-.34*v,.076+.112*sin(2.7*v),.044*(1-v**5)])
 if(classic)grid(26,3,(u,v)=>[.121*cos(u*PI),1.677+.131*sin(u*PI),-.048+.034*v,2,0])
 if(K===102){for(let j=0;j<2;j++)grid(42,9,(u,v)=>[sin(T*u)*(.148-.036*v),1.424+.062*v+.036*cos(T*u),-.115*cos(T*u)+.087*(1-v),1,j?2:1].map((x,i)=>i===1?x+j*.012:x));return}
 if(school||classic)grid(64,6,(u,v)=>{let r=.124+.105*Math.min(1,v*2)+.006*sin(18*T*u);return [r*sin(T*u),1.01-.318*v,-r*.78*cos(T*u),0,school?13:14]})
 if(classic||webb)for(let s of [-1,1]){grid(27,20,(u,v)=>{let a=.34+u*2.803,r=.195-.032*sin(v*PI)+.104*v*v;return [s*r*sin(a),1.431-v*(webb?.66:.83),-r*.77*cos(a),Math.min(1,1.55-2*v+.39),classic?15:1]});grid(8,12,(u,v)=>[s*(.061+.084*u*(1-v)),1.45-.37*v,-.15+.033*u,1,classic?17:1])}
 if(school)for(let s of [-1,1])grid(9,9,(u,v)=>[s*(.01+.072*u+.024*v),1.478-.091*v+.031*u,-.093-.024*v,1,18])
 if(raimi)for(let i=-11;i<=11;i++)oval(.008*i,1.366+.00062*i*i,-.116+.00027*i*i,.004,.004,.004,5,1)
}
