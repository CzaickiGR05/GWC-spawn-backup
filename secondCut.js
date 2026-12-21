const {sin,cos,PI,abs,max,min}=Math,T=2*PI
export function second(k,b,rows,mat,ribs){let body=b===0,head=b===2,leg=b===3||b===6,foot=b===5||b===8,arm=b===9||b===12,home=k===20,night=k===11,tech=k===12||k===14
 if(home&&!head&&b<15)for(let r of rows){let y=r[0];if(arm&&y<.87||body&&y>1.48)continue;let w=(body?.024:.014)*(1+.23*sin(100*y));r[1]+=w;r[2]+=w}
 function cloth(y,s,c){
 if(home){if(head)return 10;if(foot)return y<.03?9:21;if(leg)return 15;if(arm)return y>.87?13:7;if(body)return y<.94?15:y>1.49?10:c>0&&abs(s)<.25+.56*(y-.94)?21:13;return 7}
 if(night)return b>=15&&y<.75?7:head?6:body&&y<1.18||foot?22:21
 if(k===13)return 6
 let blue=tech?6:k===17||k===18?15:11
 if(head)return 10
 if(foot)return y<.02?k===19?19:22:10
 if(leg)return y<.331+.034*c?10:blue
 if(arm){if(y<.85||y>1.355)return 10;if(tech)return abs(y-1.009-.032*c)<.025||abs(y-1.063-.032*c)<.007||y<.99&&c>.58?10:blue;if(k===19)return y<1.075&&c>.15+4*(y-.87)?10:blue;return y<1.045||s*(b===9?1:-1)>.58?10:blue}
 if(body){if(y<.954)return blue;if(k!==19&&y<1.034||y>1.375)return 10;if(c<0)return blue;return abs(s)<(k===19?.24:.51)+max(0,y-1.16)*1.95?10:blue}
 return 10}
 return [cloth,night||home?0:ribs]}
export function detailCut(k,grid,body,face,ball,cord){let night=k===11,upgrade=k===12,inside=k===13,gold=k===14,fresh=k===16,bts=k===17,wide=k===18,amber=k===19,home=k===20
 function band(a,x,y,z,w,d,h,C){grid(32,6,(u,v)=>{let t=T*u,r=.94+.06*sin(PI*v)**.3;return [x+w*r*sin(t),y+(v-.5)*h,z+d*r*cos(t),a,C]})}
 function line(F,P,w,C,e=.006){for(let j=1;j<P.length;j++){let [x,y]=P[j-1],[a,b]=P[j],dx=a-x,dy=b-y,L=Math.hypot(dx,dy*.21)||1;grid(8,5,(u,v)=>{let r=(v-.5)*w/L;return F(x+dx*u+r*dy*.21,y+dy*u-r*dx/.21,e+.003*sin(PI*v),C)})}}
 function patch(F,x,y,w,h,C,e){grid(16,8,(u,v)=>F(x+w*(u-.5),y+h*(v-.5),e+.002*sin(PI*v)*sin(PI*u),C))}
 if(home){grid(144,24,(u,v)=>{let t=u*T,r=(1+.014*cos(72*t))*(v<.32?1.06:1)*Math.sqrt(max(0,1-v**3));return [.099*r*sin(t),1.69+.129*v,-.016-.121*r*cos(t),2,21]});patch(face,0,5,.25,.16,22,.015);band(0,0,.944,.01,.186,.146,.041,22);patch(body,0,2,.26,.38,19,.009);line(body,[[.46,9],[.89,8.5]],.056,19,.012);band(1,0,1.465,.028,.142,.113,.074,21)}
 if(night){patch(face,0,7.5,.27,5,22,.009);for(let y of [5,5.5,6.2])patch(face,0,y,.34,.21,21,.014);patch(body,0,8,.099,12,22,.006);patch(body,0,8,.02,12,2,.01);for(let y of [4,5,6])patch(body,0,y,1.7,.12,6,.006)}
 if(inside){patch(body,0,11.22,.78,1.69,6,.021);patch(body,0,11.22,.65,1.31,22,.027);patch(body,0,11.22,.56,1.07,15,.03);patch(body,.296,11.2,.02,.22,19,.031)}
 for(let S of [-1,1]){let a=S===1?9:12,l=S===1?3:6,X=.204*S,x=.088*S
 if(home){for(let [w,h,e,C] of [[.032,.019,.016,6],[.029,.015,.019,22]])grid(28,12,(u,v)=>{let t=T*u;return [S*(.04+w*v*Math.sign(sin(t))*abs(sin(t))**.43),1.663+h*v*Math.sign(cos(t))*abs(cos(t))**.43,-.127-e+.023*u*0+.016*v*sin(t),2,C]});cord([[S*.068,1.669,-.125],[S*.095,1.68,-.025],[S*.086,1.665,.02]],.004,22);line(body,[[S*.24,2],[S*.34,6],[S*.48,10],[S*.64,13]],.058,2,.013);patch(body,S*.96,12,.46,1.5,13,.016);ball(...body(S*.85,12,.023).slice(0,3),.009,.009,.009,19,1)}
 else for(let [r,e,C] of [[1,.006,22],[.92,.009,6],[amber?.868:night?.7:.79,.013,amber?21:5]])grid(32,14,(u,v)=>{let t=(u-.5)*r+.5,h=(.025+sin(u*PI)**(wide?.56:.76)*(wide?2.98:amber?1.45:2.22))*r;return face(S*(.087+t*(wide?1.34:1.13)),4.65+t*(amber?1.55:1.28)+(v-.5)*h,e+.005*sin(PI*u)*sin(PI*v),C)})
 if(night){for(let y of [1.266,1.19,1.034,.97])band(a+(y<1.1?1:0),X,y,0,y>1.1?.065:.054,y>1.1?.078:.065,.034,22);for(let j=0;j<5;j++)band(a,X,1.375+j*.016,0,.075-.0009*j*j,.09-.0009*j*j,.016,6);ball(x,.327,-.04,.055,.144,.029,22,l+1);for(let j=0;j<4;j++)band(l+1,x,.18+j*.027,.01,.052,.061,.02,6)}
 if(night||gold){ball(x,.51,-.052,.067,.085,.04,6,l+.5);ball(x,.51,-.064,.055,.069,.032,22,l+.5);for(let j=0;j<2;j++)cord([[x-.044,.485-j*.017,-.082],[x,.471-j*.017,-.096],[x+.044,.485-j*.017,-.082]],.004,gold?j?17:10:21,l+.5)}
 if(inside){line(body,[[S*.94,13.25],[S*.29,11.4],[S*.86,9],[S*1.65,8]],.26,21,.016);for(let j=0;j<2;j++){line(body,[[S*(.8+j*.05),10],[S*(.58+j*.05),7],[S*(.79+j*.05),3]],.028,j?15:20);cord([[X,1.405,-.09],[X,1.28,-.069],[X,1.16,-.059]],.003,j?15:20,a)}}
 if(gold||upgrade||bts){line(body,[[S*.51,3],[S*.53,6],[S*.69,9],[S*1.48,11]],bts?.038:.096,bts?2:22);if(!bts){band(a,X,1.36,0,.073,.085,.027,22);patch(body,S*1.35,3,1.54,.65,gold?17:22,.009)}}
 if(bts)for(let j=0;j<7;j++){let t=S*(.68+j*.26);patch(body,t,3,.22,.98,22,.009);patch(body,t,3,.14,.86,19,.014)}
 if(home||bts||night||amber||fresh||inside||upgrade){band(a+1,X,.885,0,bts?.049:.039,.048,bts?.094:.045,bts?21:22);if(amber||home){for(let j=0;j<3;j++)ball(X,.887,-.049-j*.005,.022-j*.005,.022-j*.005,.008,[19,22,10][j],a+1)}if(fresh)for(let j of [-1,1]){let xx=X+.011*j;band(a+1,xx,.91,-.048,.011,.012,.105,19);for(let y of [.87,.949])band(a+1,xx,y,-.048,.012,.013,.008,2)}}
 if(inside&&S===1)for(let j=0;j<9;j++)band(a+1,X,.866+j*.016,0,.044+j*.002,.05+j*.002,.022,j%3===1?24:17)
 if(home||night)continue
 for(let back of [0,1]){let F=(x,y,e,c)=>body(back*PI+S*x,y,e,c),C=gold||inside?17:back?upgrade?9:10:wide||amber?2:22
 let cy=inside&&!back?9:9.75,w=gold?.21:upgrade&&!back||inside?.057:.088,h=gold?1.19:.76
 grid(12,20,(u,v)=>F(u*w*sin(PI*v)**.55*(.84+.16*cos(3*PI*v)),cy+(v-.5)*h*2,.009+.006*(1-u)*sin(PI*v),C))
 let paths=gold?[[[0,10.3],[.52,10.8],[.7,12.6],[1.45,13]],[[.12,10],[.81,10.55],[1.04,11.15],[1.65,10.6]],[[.1,10],[.61,9.5],[.53,6],[.52,3]],[[.1,10],[.4,9.22],[.36,6],[.44,3]]]:[[[0,.3],[.19,.68],[.26,1.61]],[[0,.18],[.32,.51],[.39,1.16]],[[0,.1],[.31,-.23],[.32,-1.36]],[[0,0],[.17,-.38],[.16,-1.85]]]
 for(let P of paths){let path=gold?P:P.map(([x,y])=>[x*(inside||upgrade&&!back?.61:fresh?1.27:1),cy+y*(wide||amber?2.13:inside||upgrade&&!back?.8:1.3)]);if(gold||upgrade&&!back)line(F,path,gold?.184:.038,gold?22:19,.009);line(F,path,gold?.136:wide?.038:.028,C,.014)}
 }
 }
}
