// Cut on a bent two-bone centreline. A blended elbow tangent preserves volume.
export const schema={billow:"f32",cut:'u8',joint:'vec3f',tip:'vec3f',leg:'bool',side:'f32'},local=true,pointerEvents='none',bounds=4
export const attributes={dart:'float32x4'}
export const shader=`struct VertexOutput{at:vec3f,n:vec3f,meas:vec4f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 let b=vec3f(barathea_joint_x(k),barathea_joint_y(k),barathea_joint_z(k));let d=vec3f(barathea_tip_x(k),barathea_tip_y(k),barathea_tip_z(k))-b;
 let t=v.dart.x;let h=t-1.;let m=smoothstep(-.23,.23,h);let a=normalize(mix(normalize(b),normalize(d),m));
 let u=normalize(vec3f(1,0,0)-a*a.x);let w=cross(a,u);
 let center=b+b*min(h,0.)+d*max(h,0.)+(d-b)*pow(max(0.,.17-abs(h)),2.)/.68;
 let leg=barathea_leg(k);let localR=u*v.at.x+w*v.at.z;
 var drape=vec3f(0.);let slot=barathea_cut(k);
 if((slot==13.||slot==14.)&&leg<.5){drape=vec3f(.02*barathea_side(k),-.094,.04*barathea_billow(k))*smoothstep(.18,1.46,t)*(1.-smoothstep(1.49,1.53,t));}
 return VertexOutput(toWorld(center+drape+localR,k),rotate(normalize(u*v.dart.y+w*v.dart.z-a*v.dart.w),k),vec4f(t,v.dart.y*barathea_side(k),v.dart.z,leg));}
fn fragment(c:VertexOutput)->Lit{
 let t=c.meas.x;let u=c.meas.y;let v=c.meas.z;let leg=c.meas.w>.5;let stripe=u>.94&&abs(v)<.105;
 let weave=.027*sin(u*212.)*cos(t*880.)*clamp(1.5-distance(c.at,camera.at)*.36,0.,1.);
 var wool=vec3f(.69,.651,.579)*(.96+weave+.12*c.n.y-.057*c.n.x);var rough=.76;
 if(leg){wool=select(vec3f(.011,.012,.016),vec3f(.02,.024,.03),stripe)*(1.+weave*3.);rough=select(.64,.24,stripe);}
 else if(t>1.88){wool=vec3f(.96,.96,.93);}
 if(abs(t-select(1.875,1.96,leg))<.012){wool*=.76;}
 let k=i32(barathea_cut(c.thing));let arm=!leg;let skin=vec3f(.319,.139,.076);
 if(k>=2){let q=vec2f(atan2(v,u)*.063,t*select(.317,.44,leg));let g=hash(u32(i32(q.x*680.)),u32(i32(q.y*680.))).x;
 wool=vec3f(.014,.018,.029);rough=.69;
 if(k==2){wool=vec3f(.253,.48,.81)*(.76+.45*g);rough=.92;}
 if(k==3&&arm){wool=vec3f(.076,.019,.044)*(.89+.22*g);rough=.91;}
 if(k==4){wool=vec3f(.096,.065,.041)*(.67+.55*g+weave);rough=.84;}
 if(k==5){wool=vec3f(.009,.011,.021);rough=select(.57,.22,leg&&stripe);}
 if(k==6){wool=select(vec3f(.43,.52,.65),vec3f(.46,.642,.87),arm);}
 if(k==7){wool=vec3f(.064,.032,.025);rough=.47;}
 if(k==8){wool=vec3f(.592,.518,.381)*(.94+.09*g);rough=.44;if(t>select(1.62,1.68,leg)){wool=vec3f(.014,.015,.021);rough=.23;}}
 if(k==10&&arm){wool=vec3f(.014,.029,.062)*(.8+.39*g);rough=.89;}
 if(k==11){let a=step(vec2f(.5),fract(q*66.));wool=select(vec3f(.78,.256,.238),mix(vec3f(.96,.87,.8),vec3f(.62,.15,.19),.5*(a.x+a.y)),arm);}
 if(((k==2||k==11)||(arm&&k==6))&&t>select(.55,.65,arm)){wool=skin*(.94+.11*g);rough=.59;}
 if(k==12){wool=vec3f(.84,.043,.011);rough=.39;}
 if(k==13){wool=select(vec3f(.74,.78,.89),vec3f(.042,.056,.124),cos(q.x*135.+q.y*61.)+sin(q.y*165.)>.79);if((leg&&t>1.45)||(arm&&t>1.529)){wool=skin;}}
 if(k==14){rough=.41;wool=select(vec3f(.009,.011,.019),vec3f(.24+.13*sin(q.x*444.)),leg);if(arm&&((t>1.52)||(length(vec2f((t-.66)*.31,v*.09))<.024&&u>.6))){wool=vec3f(.86);}}
 if(k==15){wool=select(vec3f(.64,.553,.417),vec3f(.82,.74,.62),arm);if(arm&&t>.65){wool=skin;}}
 if(k==16&&arm){wool=vec3f(.158,.179,.223)*(.97+.08*cos(u*176.));rough=.88;}
 if(k==17){wool=select(vec3f(.19,.203,.219),vec3f(.87,.84,.75),arm);}
 if(k==18){wool=vec3f(.65,.591,.497)*(.95+.12*g);}
 if(k==20){wool=vec3f(.009,.009,.014)*(.75+.5*g);rough=.82;if(leg){wool+=vec3f(.006,.015,.011)*step(.45,fract(q.x*18.))+vec3f(.025,.004,.006)*step(.84,fract(q.y*18.));}else if(t>1.88){wool=vec3f(.92);}}
 if(k==21){wool=vec3f(.012,.018,.033)+vec3f(.043,.046,.061)*smoothstep(.91,.997,cos(q.x*419.));if(arm&&t>1.88){wool=vec3f(.62,.78,.95);}}
 if(k==22){wool=vec3f(.84,.795,.704)*(.96+.08*g);if(arm&&t>1.88){wool=vec3f(.92,.63,.68);}}
 if(k==23){wool=vec3f(.035,.155,.51)*(.9+.16*g);rough=.48;if(t>1.85){wool*=.55;}}
 if(k>=25){
 if(k==25){wool=select(vec3f(.009,.009,.039)*(1.+.56*(1.-smoothstep(.015,.05,abs(length(fract(q*24.)-.5)-.34)))),vec3f(.008,.009,.014),leg);rough=.9;}
 if(k==26){wool=vec3f(.46,.326,.191);}
 if(k==27){wool=vec3f(.345,.385,.43);rough=.54;}
 if(k==28){wool=select(select(vec3f(.146,.19,.109),skin,t>1.22),vec3f(.068,.041,.023),leg);}
 if(k==29){wool=select(vec3f(.804,.727,.563),vec3f(.008,.009,.012),leg);}
 if(k==30){wool=vec3f(.78,.302,.004)*(1.-.12*max(step(.88,fract(q.x*170.)),step(.88,fract(q.y*170.))));rough=.47;}
 if(k==31){wool=vec3f(.005,.005,.009);rough=select(.73,.18,leg&&stripe);}
 if(k==32){wool=vec3f(.013,.019,.034);}
 if(k==33){wool=vec3f(.006,.013,.032);rough=.91;}
 if(k==35){wool=vec3f(.006,.014,.083)*(1.+.15*sin(q.x*1120.));rough=.93;if(arm&&(abs(t-.39)<.038||abs(t-.56)<.038)){wool=vec3f(.99);}}
 if(k==36){wool=vec3f(.061,.067,.034);rough=.86;}if(k==37){wool=select(vec3f(.025,.023,.019),vec3f(.31,.36,.418),arm);}
 if(k==38){let a=abs(fract(q*8.)-.5);wool=select(select(vec3f(.91,.48,.038),vec3f(.65,.03,.012),min(a.x,a.y)<.123),vec3f(.009,.126,.073),max(a.x,a.y)>.447);rough=.86;}if(k==39){wool=vec3f(.81,.86,.91);rough=.41;}
 if(k==34){let dark=(arm&&t>1.77)||(abs(v)<.46&&u>.7);return Lit(select(vec3f(.63,.29,.038),vec3f(.008),dark)*(.9+weave+.2*g),c.at,normalize(c.n),.32,.34,vec3f(0.));}
 if(arm&&t>1.88&&(k==26||k==27||k==31||k==32)){wool=vec3f(.9);}
 wool*=.91+.18*g;}
 if(k==24){wool=vec3f(.100,.140,.205)*(.94+.1*g+weave);rough=.76;if(arm&&t>1.88){wool=vec3f(.95);}}if(k==19){wool=vec3f(.009,.01,.016)*(.87+.31*g+weave);if(leg&&stripe){rough=.21;wool*=1.8;}if(arm&&t>1.88){wool=vec3f(.89);}}
 if(arm&&t>1.88&&(k==4||k==5||k==9||k==10)){wool=vec3f(.92,.92,.9);}
 wool*=.96+.09*c.n.y+weave;
 }
 if((k==20||k==24||k==27)&&arm&&u>1.5){return Lit(vec3f(.84,.89,.97),c.at,normalize(c.n),.2,.65,vec3f(.19));}
 return Lit(wool,c.at,normalize(c.n),rough,0.,wool*.036);}`
export function mesh(m,lod,o){let leg=o.barathea.leg
 const rows=leg?[[-.14,.025],[0,.074],[.26,.079],[.56,.086],[.83,.078],[.95,.079],[1,.075],[1.05,.078],[1.31,.081],[1.61,.072],[1.84,.062],[1.91,.067],[1.96,.061],[2.02,.064],[2.045,.058],[2.046,0]]:[[-.213,.006],[-.19,.037],[-.124,.062],[0,.079],[.32,.075],[.67,.066],[.91,.059],[.96,.061],[.99,.058],[1.03,.062],[1.08,.058],[1.23,.061],[1.76,.052],[1.87,.052],[1.89,.05],[1.891,.042],[1.99,.042],[2,.035],[2.002,0]]
 let k=o.barathea.cut
 if(k===2||k===11||(k===6||k===15)&&!leg){rows.splice(2,rows.length,...(leg?[[.22,.093],[.52,.091],[.549,.09],[.551,.075],[.69,.069],[.94,.055],[1,.059],[1.11,.051],[1.34,.061],[1.52,.055],[1.83,.036],[2,.035],[2.01,0]]:[[.32,.08],[.61,.079],[.649,.081],[.651,.06],[.8,.061],[1,.043],[1.24,.054],[1.42,.051],[1.94,.032],[2,.033],[2.01,0]]))}
 if(k===8||k===10&&!leg)for(let r of rows)r[1]*=1.12+.036*Math.sin(r[0]*89)
 if((k===13||k===14)&&!leg)rows.splice(2,rows.length,[.5,.1],[.94,.115],[1.49,.145],[1.5,.147],[1.526,.048],[1.53,.049],[1.84,.04],[2,.035],[2.01,0]);if(k===14&&leg)for(let a of rows)a[1]*=1.5;if(k===12)for(let a of rows)a[1]*=.91
 if(k===23)for(let r of rows)r[1]*=leg?.87:.95
 if(k===28&&!leg)rows.splice(9,rows.length,[1.06,.064],[1.08,.071],[1.2,.069],[1.22,.068],[1.221,.051],[1.47,.05],[1.86,.033],[2,.031],[2.01,0]);
 if(k===30||k===34||k===25&&!leg)for(let r of rows)r[1]*=1.1+.053*Math.sin(71*r[0]);
 if(leg&&[28,30,33,34].includes(k))for(let r of rows)if(r[0]>1.61)r[1]*=r[0]>1.8?.61:.85;
 if(k===35&&!leg)rows.splice(12,rows.length,[1.68,.058],[1.71,.059],[1.73,.047],[1.92,.044],[1.93,.033],[1.94,0]);if(k===38||k===39)for(let r of rows)r[1]*=1.14+.044*Math.sin(r[0]*32);if(k>=35&&leg)for(let r of rows)if(r[0]>1.61)r[1]*=.65
 let N=k>=25?36:lod>1?16:36
 if((k===24||k===20||k===27)&&!leg){for(let t of [1.61,1.71,1.81])for(let i=0;i<4;i++){let emit=j=>{let a=j*Math.PI/2;m.vertex(.056*o.barathea.side,0,.009*Math.sin(a),t+.03*Math.cos(a),2*o.barathea.side,Math.sin(a)*.45,-Math.cos(a)*.45)};emit(i);emit(i+1);m.vertex(.062*o.barathea.side,0,0,t,2*o.barathea.side,0,0)}}
 function v(i,j){let [t,r]=rows[i],A=rows[Math.max(i-1,0)],B=rows[Math.min(rows.length-1,i+1)],a=j*Math.PI*2/N,x=Math.sin(a),z=Math.cos(a),f=leg?.93:1,crease=leg?Math.pow(Math.abs(z),20)*.007:0;let fold=(k===14&&leg?.006*Math.sin(18*a):0)+.0026*Math.sin(t*52+x*3)*Math.exp(-((t-1)**2)*31)
 m.vertex(x*(r+fold)*f,0,z*(r+fold+crease)*1.07,t,x/f,z/1.07,(B[1]-A[1])/(B[0]-A[0])/(leg?.435:.31))}
 for(let i=0;i<rows.length-1;i++)for(let j=0;j<N;j++){v(i,j);v(i+1,j);v(i+1,j+1);v(i,j);v(i+1,j+1);v(i,j+1)}
}
