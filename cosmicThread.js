export const night=`
if(spiderBody_cut(c.thing)==98.){
 let p=c.cloth.xyz;let r=reflect(-eye,n);let t=dot(p,vec3f(1.,.45,.65));
 let wave=.5+.5*sin(43.*t+sin(p.y*117.)+4.*r.x);
 if(tag==6.){let u=dot(p,select(vec3f(1.,.035,.45),vec3f(.22,1.,.24),p.y>1.38&&p.z<.105));let grain=sin(1280.*u+sin(t*113.)+sin(774.*u));let col=mix(vec3f(.044,.009,.025),vec3f(.13,.042,.132),wave)*(.84+.32*grain);return Lit(col,c.at,n,.54,.13,col*.21+rim*vec3f(.065,.028,.043));}
 if(tag==7.){return Lit(vec3f(.46,.245,.075)*(.77+.26*wave),c.at,n,.34,.78,vec3f(.035,.016,.003));}
 if(tag==8.){return Lit(vec3f(.4,.96,1.),c.at,n,.16,.4,vec3f(.31,1.,1.4));}
 if(tag==2.){return Lit(vec3f(.72,.76,.86),c.at,n,.24,.65,vec3f(.22,.23,.26));}
 if(tag==3.){return Lit(vec3f(.037,.041,.054),c.at,n,.3,.68,vec3f(.003));}
 let cell=(p+worldNormal(eye,c.thing)*.002)*94.;let h=hash(bitcast<u32>(i32(floor(cell.x)))+u32(300.*floor(cell.y+50.)),bitcast<u32>(i32(floor(cell.z))));let dotStar=1.-smoothstep(.022,.166,length(fract(cell)-.5));let spark=dotStar*step(.47,h.x)*(.9+.6*r.y);
 if(tag==5.){let a=mix(vec3f(.27,.21,.55),vec3f(.8,.9,1.),.46+.33*sin(136.*t+3.*r.y+wave*2.)+.2*r.x);return Lit(a,c.at,n,.16,.37,a*.45+spark);}
 let fabric=tag==1.;let mesh=sin(1800.*t)*sin(p.y*1700.);let base=select(vec3f(.005,.005,.011)+vec3f(.005,.005,.016)*pow(wave,6.),vec3f(.014,.013,.018)*(.93+.24*mesh),fabric);
 return Lit(base,c.at,n,select(.236,.69,fabric),select(.36,.05,fabric),base*.29+vec3f(.69,.74,1.)*select(spark,0.,fabric)+vec3f(.034,.032,.061)*rim);
}`
