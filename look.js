import {profile} from './profiles'
// The look: the blue hour over a field of long grass, the last of the sun on the horizon. lib/sky draws `sky`; lib/light lights the world by `environment`, the same sky with no sun's disc or wisp. `lit` is how a surface answers the light: the sun's (sun.yml) through its shadow, every lamp's, the sky's, as rough and as much a metal as it is, seen through the air's haze. `tonemap` says the color a light is on the screen: `lit` and `sky` end in it, so the picture has no pass after the scene. For an eye that opens in the dark, a glow or pixel art, list lib/tone and take those calls out: it calls `tonemap` itself.
// the brush: grain made here once, which the sky's wisps are combed out of: no pixel works noise out
const grain = new Uint8Array(128 * 128 * 4);
for (let i = 0, h = 7; i < grain.length; i++) { h = (Math.imul(h, 1664525) + 1013904223) | 0; grain[i] = h >>> 24; }
export const textures = { grain: { source: grain, size: [128, 128], format: "rgba8unorm" } };
export const prismPulses=having('spectrum')
export const citrusMarks=having('zest')
export const lunarGod=having('lunarGod')
export const shader = `
// Each negative works in scene-linear light. Neutral shoulder above white,
// selective dye separation below it. Never tint the UI or a portrait camera.
var<uniform> gwcBudget:vec4f;
fn printY(c:vec3f)->f32{return dot(c,vec3f(.2126,.7152,.0722));}
fn highDye(c:vec3f)->f32{return max(c.r,max(c.g,c.b));}
fn printCurve(c:vec3f)->vec3f{
 let x=max(vec3f(0.),c);return (x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);
}
struct SpyClimate { land:vec4f, air:vec4f }
var<uniform> spyWeather:SpyClimate;
fn spySun()->vec3f{return mix(mix(vec3f(1.075,1.,.879),vec3f(1.18,1.,.735),spyWeather.air.x),vec3f(.966,1.,1.051),spyWeather.land.y);}
fn spyAir()->vec3f{
 let w=spyWeather.land;
 let coast=mix(vec3f(.51,.713,.882),vec3f(.93,.776,.53),spyWeather.air.x*.65);
 let air=mix(coast,vec3f(.61,.702,.796),w.x);
 return mix(mix(mix(air,vec3f(.685,.814,.98),w.y),vec3f(.485,.721,.656),w.z),vec3f(.157,.183,.323),w.w);
}
fn spyHaze(c:vec3f,at:vec3f)->vec3f{
 let d=max(0.,distance(camera.at,at)-36.);
 let w=spyWeather.land;
 let rho=.00051+.00051*(1.-smoothstep(1.,22.,at.y))+dot(w,vec4f(.00129,.00032,.00143,.00077))*(.72+.48*spyWeather.air.y);
 return fogged(mix(c,spyAir(),1.-exp(-rho*d)),at);
}
// Analytical three-way dye transform, shared with the hover print.
fn spyPrint(src:vec3f)->vec3f{
 let c=max(src,vec3f(0.));let l=printY(c);let toe=1.-smoothstep(.023,.29,l);let hi=smoothstep(.39,1.91,l);
 let cyan=smoothstep(.05,.42,min(c.b,c.g)-c.r);
 let scarlet=smoothstep(.02,.32,c.r-max(c.g,c.b));let gold=smoothstep(.063,.39,min(c.r,c.g)-c.b);
 let dye=mix(vec3f(l),c,1.024+.135*max(cyan,max(scarlet,gold)));
 let mid=vec3f(1.028,1.,.974)+vec3f(.022,.0,-.024)*spyWeather.air.x;
 let gain=mix(mix(mid,spySun(),.61*hi),vec3f(.83,.977,1.19),toe);
 let film=max(vec3f(0.),dye*gain*(.69+.31*toe));let x=saturate(film*(2.51*film+.03)/(film*(2.43*film+.59)+.14));
 return mix(x,vec3f(printY(x)),.15*hi*(1.-max(cyan,gold)))+vec3f(.002,.005,.011)*toe;
}
fn spyLens(c:vec3f,uv:vec2f)->vec3f{
 let p=uv-.5;let d=depth(uv);let px=1./camera.resolution;
 let focus=smoothstep(235.,700.,d);var color=c;
 // Elongated anamorphic highlights. The defocus taps only contribute at the horizon.
 let stepX=vec2f(px.x*1.46,0.);
 let a=colliderTap(uv+stepX).rgb;let b=colliderTap(uv-stepX).rgb;
 color=mix(color,(a+b)*.5,.27*focus);
 var streak=max(vec3f(0.),a-.78)+max(vec3f(0.),b-.78);
 if(gwcBudget.x<1.5){streak+=.61*(max(vec3f(0.),colliderTap(uv+stepX*3.7).rgb-.84)+max(vec3f(0.),colliderTap(uv-stepX*3.7).rgb-.84));}
 color+=min(streak,vec3f(2.))*vec3f(.075,.058,.053)*(1.-saturate(printY(c)));
 let h=hash(u32(uv.x*camera.resolution.x)+u32(camera.time*24.)*193u,u32(uv.y*camera.resolution.y));
 return max(vec3f(0.),color*(1.-.095*smoothstep(.083,.52,dot(p,p)))+(h.x+h.y-1.)*(.0016+.0056*sqrt(saturate(printY(c)))));
}
fn negative(c:vec3f)->vec3f{
 let x=max(vec3f(0.),c);let l=printY(x);let hi=highDye(x);let grey=vec3f(l);
 let red=smoothstep(.012,.12,x.r-max(x.g,x.b)*2.1);
 let yellow=smoothstep(.047,.37,min(x.r,x.g)-1.82*x.b);
 let green=smoothstep(.014,.13,x.g-max(x.r,x.b)*1.15);
 let blue=smoothstep(.04,.26,x.b-max(x.r,x.g)*1.28);
 let dim=1.-smoothstep(.035,.32,l);let hot=smoothstep(.31,1.5,l);
 if(camera.space==9.){
  let tungsten=smoothstep(.01,.29,x.r-x.b)*(1.-red);
  let ink=mix(grey,x,.88+.24*red+.12*tungsten+.1*green);
  let lifted=ink*mix(vec3f(1.),vec3f(.78,.95,1.12),dim*(1.-max(tungsten,red)));
  let toe=vec3f(.0026,.0054,.011)*dim;
  let print=printCurve(lifted*mix(vec3f(1.),vec3f(1.12,1.01,.79),tungsten)*mix(1.,1.15,red));
  return mix(print,vec3f(printY(print)),.16*smoothstep(1.45,5.,l))+toe;
 }
 if(camera.space==11.){
  let gold=smoothstep(.04,.36,x.r-x.b);
  let night=1.-winterDay();let steel=dim*(1.-gold)*(1.-green)*night;
  let tint=mix(vec3f(1.06,1.,.96),vec3f(.79,.88,1.22),steel);
  let dyes=mix(grey,x,1.025+.16*max(red,green));
  let lights=printCurve(dyes*tint*mix(vec3f(1.),vec3f(1.04,.93,.78),gold));
  return lights+vec3f(.002,.003,.009)*dim+green*vec3f(.0,.037,.023);
 }
 if(camera.space==1.){
  let accent=max(red,yellow);let t=printCurve(mix(grey,x,.955+.22*accent+.045*blue)*vec3f(1.045,1.01,.963)*.89);
  let paper=vec3f(.99,.975,.92);let whites=smoothstep(.6,2.6,l)*(1.-accent);
  let neg=mix(t,paper*printY(t),whites*.39)+vec3f(.007,.0065,.006)*dim;
  return mix(neg,neg*vec3f(1.045,.876,.81)+vec3f(.008,.01,.022),select(0.,1.,firstHour()));
 }
 if(camera.space==7.){
  let dye=max(max(red,yellow),blue);
  let base=printCurve(mix(grey,x,1.+.089*dye)*.9);
  let neutral=mix(base,vec3f(printY(base)),hot*.15*(1.-dye));
  return max(vec3f(0.),neutral*mix(vec3f(1.),vec3f(.946,.992,1.047),dim)+vec3f(.009,.003,-.007)*hot*(1.-dye));
 }
 if(camera.space==10.){
  // Keep the relative strength of the RGB channels, even on a sunlit block.
  let q=x*.93;let v=highDye(q);let f=.68+.315*(1.-exp(-max(0.,v-.68)*2.35));
  let linear=q*min(1.,f/max(.001,v));
  return mix(linear,printCurve(q),.31)+vec3f(.004,.008,.018)*dim;
 }
 let jewel=smoothstep(.09,.55,hi-min(x.r,min(x.g,x.b)));
 let glimmer=printCurve(mix(grey,x,1.075+.1*jewel)*.86);
 return mix(glimmer,vec3f(printY(glimmer)),.085*hot)+vec3f(.024,.009,.063)*dim;
}
fn stockBloom(c:vec3f)->vec3f{
 let l=highDye(c);let warm=smoothstep(.02,.46,c.r-c.b);
 if(camera.space==10.){return .085*max(c-2.65,vec3f(0.));}
 if(camera.space==7.){return .102*min(vec3f(7.),max(c-1.92,vec3f(0.)));}
 if(camera.space==1.){return .057*min(vec3f(5.),max(c-1.72,vec3f(0.)))*vec3f(1.,.97,.92);}
 if(camera.space==4.){return vec3f(.206,.165,.156)*max(c-.78,vec3f(0.))+vec3f(.023,.009,.004)*max(0.,l-1.);}
 if(camera.space==11.){return min(vec3f(5.),max(c-.55,vec3f(0.)))*vec3f(.26,.192,.163)+warm*vec3f(.054,.018,.004)*min(4.,max(0.,l-.5));}
 return (.055+.116*warm)*min(vec3f(4.),max(c-.69,vec3f(0.)))*vec3f(1.,.83,.68);
}
fn stockGlass(c:vec3f,uv:vec2f)->vec3f{
 let r=uv-.5;let edge=smoothstep(.069,.49,dot(r,r));let l=saturate(printY(c));let px=uv*camera.resolution;
 let id=u32(camera.time*24.);let h=hash(u32(px.x)+id*317u,u32(px.y));let fine=h.x+h.y-1.;
 if(camera.space==7.){return max(vec3f(0.),c*(1.-.062*edge)+fine*.0021);}
 let stock=fine*.62+.56*grained((floor(px*.59)+vec2f(19.,43.)*f32(id)+.5)/128.).y;
 if(camera.space==9.){let weight=(.0052+.018*sqrt(l))*(1.22-.78*smoothstep(.05,.51,l));return max(vec3f(0.),c*(1.-edge*.254)+stock*weight);}
 if(camera.space==11.){
  var stretch=vec3f(0.);
  for(var i=1;i<=5;i++){
   let x=f32(i);let delta=vec2f((.0011*x+.00077*x*x)*camera.resolution.y/camera.resolution.x,0.);
   let a=colliderTap(uv+delta).rgb;let b=colliderTap(uv-delta).rgb;
   stretch+=max(vec3f(0.),min(vec3f(4.),a)-.81)*(.041/x)+max(vec3f(0.),min(vec3f(4.),b)-.81)*(.041/x);
  }
  let halation=stretch*vec3f(1.,.68,.55)+vec3f(.19,.052,.016)*stretch.r;
  return max(vec3f(0.),(c+halation*(1.-l))*(1.-.18*edge)+stock*vec3f(1.03,1.,.95)*(.006+.016*sqrt(l)));
 }
 var coast=c;
 if(camera.at.y< -1.42){let under=smoothstep(1.42,2.4,-camera.at.y);let d=depth(uv);let fogD=1.-exp(-.048*select(120.,d,d>0.));let wash=vec3f(.002,.034,.107)*(1.-.76*smoothstep(3.,22.,-camera.at.y));coast=mix(c,mix(c*vec3f(.42,.73,.95),wash,fogD),under);}
 return max(vec3f(0.),coast*(1.-.055*edge)+stock*(.005+.022*sqrt(l)));
}
fn profiledSky(s:f32)->bool{return s==1.||s==4.||s==7.||s==9.||s==10.||s==11.;}
fn valeHeavens(d:vec3f)->vec3f{
 let y=max(0.,d.y);let turn=d.x*.08+.05*d.z;
 let light=max(0.,dot(d,sunDirection()));
 let jewel=mix(vec3f(.076,.59,.81),vec3f(.51,.19,.82),smoothstep(.26,.94,y+turn));
 let dusk=mix(vec3f(1.27,.52,.286),vec3f(.79,.39,.78),smoothstep(-.8,.57,d.x));
 let horizon=mix(dusk,jewel,smoothstep(.005,.35,y+turn*.42));
 return horizon+vec3f(1.,.64,.31)*(.53*pow(light,7.)+.91*pow(light,72.)+2.8*smoothstep(.995,.9957,light));
}
fn groveWeather(q:vec3f)->f32{
 return smoothstep(125.,137.,q.x)*smoothstep(-96.,-85.,q.z)*(1.-smoothstep(12.,23.,q.z))*(1.-smoothstep(218.,240.,length(q.xz*vec2f(1.,1.04))));
}
fn pixelSky(d:vec3f)->vec3f{
 let sun=sunDirection();let axis=normalize(cross(sun,vec3f(0.,1.,0.)));
 let square=abs(vec2f(dot(d,axis),dot(d,cross(axis,sun))));
 var color=mix(vec3f(.53,.78,1.13),vec3f(.055,.285,.89),smoothstep(.01,.67,d.y));
 if(dot(sun,d)>.96&&max(square.x,square.y)<.082){color=vec3f(5.9,5.6,5.);}
 if(d.y>.045){
  let cloudP=(camera.at.xz+vec2f(camera.time*1.14,0.)+d.xz*(132.-camera.at.y)/d.y)/vec2f(18.,12.);
  let cell=floor(cloudP);let top=hash(u32(i32(cell.x)),u32(i32(cell.y))).x;
  let slab=floor(cloudP+d.xz*.21/d.y);let edge=hash(u32(i32(slab.x)),u32(i32(slab.y))).x;
  let thick=select(select(0.,.74,edge>.838),.96,top>.838);
  color=mix(color,select(vec3f(.68,.79,.97),vec3f(1.49,1.54,1.66),top>.838),thick*smoothstep(.048,.21,d.y));
 }
 let grey=vec3f(.43,.423,.43)+.067*smoothstep(.02,.8,d.y)+.104*smoothstep(1.05,1.5,color.r);
 return mix(color,grey,groveWeather(camera.at));
}
fn winterBox(q:vec3f,center:vec2f,span:vec2f)->f32{
 let p=abs(q.xz-center)-span;return (1.-smoothstep(-.75,.5,max(p.x,p.y)))*(1.-smoothstep(10.,12.,q.y));
}
fn printLight(s:Lit,key:vec3f,fill:vec3f,lights:vec3f,shine:vec3f)->vec3f{
 let q=s.at;let n=s.normal;let eye=normalize(camera.at-q);let a=s.color*(1.-s.metalness);
 let edge=pow(1.-saturate(dot(eye,n)),3.);let top=dot(n,sunDirection());
 let glint=pow(saturate(dot(reflect(-eye,n),sunDirection())),74.);
 let dir=saturate(key.r*2.8);let warm=vec3f(1.08,.94,.775);
 if(camera.space==9.){
  let rim=vec3f(.28,.53,1.)*edge*max(0.,.5+.5*top)*(.056+.27*dir);
  let splash=key*vec3f(.58,.93,1.49);let diffuse=fill*.79+vec3f(.066,.094,.148)*(.84+.23*n.y);
  let lamps=lights*vec3f(.79,.771,.83)/(1.+.039*highDye(lights));
  let dry=a*(splash+diffuse+vec3f(.29,.43,.67)*winterUniform.y)+shine*vec3f(.61,.86,1.19)+rim;
  return hazed(exp2(-.25)*dry+a*lamps+s.emissive,q);
 }
 if(camera.space==11.){
  let day=winterDay();let town=length(q.xz-vec2f(-600.,0.));
  let pub=winterBox(q,vec2f(-621.,-59.),vec2f(8.8,6.8));
  let home=winterBox(q,vec2f(-842.,-20.5),vec2f(8.,4.4));
  let theater=winterBox(q,vec2f(-513.6,-34.4),vec2f(15.,15.));let inside=max(home,max(pub,theater));
  let cold=mix(vec3f(.056,.104,.248)*(.81+.24*n.y),vec3f(.045,.051,.077),day);
  let pools=min(vec3f(3.8),lights*vec3f(1.03,.93,.81));
  let bulbs=.6+.32*sin(atan2(q.x+600.,q.z+.0001)*6.2+q.y);
  let poolColor=mix(vec3f(.059,.61,.24),vec3f(1.22,.135,.046),bulbs);
  let treeGlow=mix(poolColor,vec3f(.09,.24,.98),.51*smoothstep(.19,.75,cos(q.x*.91+q.z*.75)))*exp(-town*.29)*(1.-day*.81);
  let lobby=mix(vec3f(.37,.196,.086),vec3f(.23,.113,.087),pub)+vec3f(.12,.034,.008)*home;
  let sky=mix(key*mix(vec3f(.54,.8,1.67),warm,day)+fill*.69+cold,lobby,inside);
  let ice=(1.-smoothstep(4.4,4.82,q.y))*smoothstep(.78,.98,n.y);
  let bounce=ice*(pools+treeGlow)*(.038+edge*.19);
  let spark=shine*(1.-inside*.36);let c=a*(sky+pools+treeGlow)+bounce+spark+s.emissive;
  let far=distance(camera.at,q);let veil=1.-exp(-max(0.,far-19.)*.002);
  return fogged(mix(c,mix(vec3f(.047,.094,.205),vec3f(.55,.705,.95),day),veil),q);
 }
 if(camera.space==10.){
  let shade=vec3f(.058,.088,.152)+min(fill,vec3f(.63,.69,.79))*.74;
  let sun=key*vec3f(.8,.85,.94);let color=a*(shade+sun+lights)+shine*.54+s.emissive;
  let far=distance(camera.at,q);let local=groveWeather(camera.at);
  let natural=mix(color,vec3f(.53,.78,1.13),smoothstep(75.,305.,far)*.91);
  if(local>0.){
   let diffuse=a*(vec3f(.369,.361,.348)+.17*n.y+min(fill,vec3f(.29))*.34+key*.235+lights)+shine*.17+s.emissive;
   let veil=1.-exp(-max(0.,far-10.)*.019);
   return mix(natural,mix(diffuse,vec3f(.316,.319,.305),veil*veil),local);
  }
  return natural;
 }
 if(camera.space==4.){
  let honey=vec3f(1.,.631,.24);
  let sun=key*vec3f(1.12,.974,.846);let shade=fill*vec3f(.77,.62,.991)+vec3f(.123,.081,.238);
  let kick=honey*(edge*(.024+.23*dir)+glint*.29*dir*(1.-s.roughness));
  let painted=a*(shade+sun+lights)+shine+kick+s.emissive;
  let far=distance(camera.at,q);let haze=mix(vec3f(.42,.29,.782),vec3f(.174,.658,.841),smoothstep(-12.,54.,q.y)*.83);
  return fogged(mix(painted,haze,.82*smoothstep(39.,220.,far)),q);
 }
 if(camera.space==1.){
  let room=max(winterBox(q,vec2f(-8.,-15.),vec2f(4.32,3.17))*smoothstep(2.9,3.34,q.y),winterBox(q,vec2f(370.,146.),vec2f(5.43,4.4)));
  let bounce=mix(fill*vec3f(1.09,1.015,.935)+vec3f(.038,.029,.022),vec3f(.16,.101,.063),room);
  let col=a*(bounce+key*(1.-.92*room)+lights*warm)+shine*(1.-room*.53)+s.emissive;
  return hazed(col,q);
 }
 let urban=key*vec3f(1.069,1.019,.966)+fill*vec3f(.938,1.01,1.08)+lights;
 let bounce=vec3f(.081,.047,.029)*(1.-abs(n.y));
 let rim=vec3f(1.,.69,.37)*dir*(edge*.097+glint*max(0.,1.-s.roughness)*.44);
 return hazed(a*(urban+bounce)+shine+rim+s.emissive,q);
}



// The colors, each as light (1: the picture's white). The sky: overhead, a quarter of the way up, low, at its foot; round a low sun and near it; its wisps; under the horizon, where the ground sends its color up
const skyHigh = vec3f(${profile.skyTop}); const skyUp = vec3f(.085,.326,.715); const skyLow = vec3f(${profile.skyHaze});
const skyFoot = vec3f(.72,.8,.87); const skyWarm = vec3f(1.,.88,.69); const skyGlow = vec3f(1.,.965,.85);
const skyWisp = vec3f(.96,.79,.65); const skyUnder = vec3f(0.007, 0.0296, 0.0423); const skyBand = vec2f(.1, .38);
// the sun's disc, over white: an HDR screen shows it so
const sunDisc = vec3f(6., 6., 5.13);
// the air far off, and far off toward the sun; the share of light a meter of it stops
const airFar = vec3f(.6,.67,.71); const airWarm = vec3f(1.0, 0.3231, 0.1022); const airThick = ${profile.fog};
fn grained(uv: vec2f) -> vec2f { return textureSampleLevel(grain, repeatSampler, uv, 0.).rg - .5; }
// how far a unit direction is from the sun's, 0 at it, heights doubled: warm round a low sun, widest at the horizon
fn sunOff(direction: vec3f) -> f32 { let sun = sunDirection(); return 1. - (dot(direction, sun) + 3. * direction.y * sun.y) * inverseSqrt((1. + 3. * direction.y * direction.y) * (1. + 3. * sun.y * sun.y)); }
var<uniform> winterUniform:vec4f;fn winterDay()->f32{return winterUniform.x;}fn wintersky(d:vec3f)->vec3f{let sun=sunDirection();let n=grained(floor(d.xy*480.+d.z*90.)*.037).x;let day=smoothstep(.02,.5,sun.y);let band=smoothstep(-.08,.55,d.y);let blue=mix(vec3f(1.12,.43,.26),vec3f(.66,.83,1.),day);let night=mix(vec3f(.074,.112,.21),vec3f(.006,.012,.047),band)+smoothstep(.91,.98,n)*.6;return mix(night,mix(blue,vec3f(.093,.29,.59),band),winterDay())+smoothstep(.9995,.99989,dot(sun,d))*3.;}
fn environment(direction: vec3f) -> vec3f {
 if(camera.space==22.){return mix(vec3f(.205,.16,.132),vec3f(.18,.39,.66),smoothstep(-.39,.62,direction.y));}
 if(camera.space==15.){return mix(vec3f(.054,.058,.069),mix(spyAir(),vec3f(.114,.319,.634),.56),smoothstep(-.56,.14,direction.y))*(1.-.6*spyWeather.land.w);}
 if(camera.space==10.){return mix(vec3f(.09,.13,.22),vec3f(.36,.61,.96),smoothstep(-.54,.68,direction.y));}
 if(camera.space==4.){return mix(vec3f(.14,.065,.22),vec3f(.54,.48,.86),smoothstep(-.75,.64,direction.y));}
 if(camera.space==13.){return mix(vec3f(.012,.031,.058),vec3f(.091,.124,.129),exp(-abs(direction.y)*7.));}if(camera.space==11.){return wintersky(direction);}if(u32(camera.space)==9u){return vec3f(.038,.065,.098);}
  if (direction.y <= -.2) { return skyUnder; } // well under the horizon: the ground alone
  return skyLight(direction, sunOff(direction));
}
// off: its sunOff. skyFoot is mixed in under skyBand.x, skyHigh over skyBand.y
fn hudsonSky()->bool{return u32(mainCamera.space)==7u;}
fn skyLight(direction: vec3f, off: f32) -> vec3f {
  if(hudsonSky()){
    let y=direction.y;
    let clear=mix(vec3f(.026,.234,.67),vec3f(.009,.076,.345),smoothstep(.18,.96,y));
    let blue=mix(vec3f(.26,.56,1.04),clear,smoothstep(.035,.4,y));
    let haze=mix(vec3f(.76,.855,.98),blue,smoothstep(-.012,.114,y));
    let flare=vec3f(1.12,.854,.52)*(.23*exp(-off*6.)+.65*exp(-off*35.));
    return mix(skyUnder,haze+flare,smoothstep(-.2,-.002,y));
  }
  let up = direction.y;
  if (up < skyBand.x || up > skyBand.y) {
    if (up > skyBand.y) { return glowed(mix(mix(skyLow, skyUp, smoothstep(.07, .42, up)), skyHigh, skyEase((up - skyBand.y) / (1. - skyBand.y))), off); }
    if (up < 0.) { return mix(skyUnder, glowed(skyFoot, off), smoothstep(-.2, -.01, up)); }
    let foot = mix(skyFoot, skyLow, skyEase(up / skyBand.x));
    if (up < .07) { return glowed(foot, off); }
    return glowed(mix(foot, skyUp, skyEase((up - .07) / .35)), off);
  }
  return glowed(mix(skyLow, skyUp, skyEase((up - .07) / .35)), off);
}
fn skyEase(t: f32) -> f32 { return t * (t * (3. - 2. * t)); }
fn glowed(seen: vec3f, off: f32) -> vec3f { return mix(seen + (.92 * skyWarm - .92 * seen) * exp(-off / .05), skyGlow, exp(-off / .016)); }
fn firstHour()->bool{return u32(camera.space)==1u && voyage_story(eye_own(camera.thing))==1.;}
fn gizaSun()->f32{return select(0.,1.-smoothstep(1160.,1680.,distance(camera.at.xz,vec2f(-5200.,6000.))),hudsonSky());}
fn sunsetCA()->f32{return select(0.,smoothstep(4880.,5810.,-camera.at.x)*(1.-smoothstep(7040.,7410.,-camera.at.x))*smoothstep(-160.,285.,camera.at.z)*(1.-smoothstep(1350.,1780.,camera.at.z)),hudsonSky());}
fn westernDusk()->f32{return (1.-sunsetCA())*smoothstep(4980.,8140.,-camera.at.x);}
// One low moon for the sky and the reflected rays in the lake.
fn crystalSky(ray:vec3f)->vec3f{
 let moon=sunDirection();
 let d=distance(ray,moon);
 let base=mix(vec3f(.098,.161,.251),vec3f(.012,.031,.083),smoothstep(-.08,.62,ray.y));
 let glow=vec3f(.72,.84,1.)*(.44*exp(-8.*d)+.72*exp(-28.*d));
 let clear=base+glow;
 // Integrate fixed world-height slices without temporal tile history.
 var banks=clear;
 if(ray.y>.044){
  let slope=sqrt(ray.y*ray.y+.012);
  var through=1.;var scatter=vec3f(0.);
  let wind9=vec3f(mainCamera.time*4.,0.,mainCamera.time*1.4);
  for(var n=0;n<8;n++){
   let h=(f32(n)+.5)*.125;
   let pos=mainCamera.at+ray*((740.+940.*h-mainCamera.at.y)/slope);
   let q=(pos+wind9+vec3f(h*240.,0.,0.))*vec3f(.00094,.00078,.00094);
   let grain=cloudNoise(q);
   let mass=grain.x*.71+grain.y*.18+cloudNoise(q*2.14).y*.11;
   let thick=smoothstep(.47,.72,mass-.31*abs(h-.38)*abs(h-.38))*sin(h*3.14159);
   let alpha=1.-exp(-thick*.78/(.45+slope));
   let lit9=mix(vec3f(.006,.014,.031),vec3f(.091,.15,.235),h*h)+glow*(.17+.59*h);
   scatter+=through*alpha*lit9;through*=1.-alpha;
  }
  banks=scatter+through*clear;
 }
 let storm=mix(clear,banks,smoothstep(.035,.154,d))+vec3f(.31,.446,.654)*winterUniform.y*(.39+.61*max(0.,ray.x));
 var disc=vec3f(0.);
 if(d<.052){
  let uv=(ray.xy-moon.xy)*.54+vec2f(.31,.74);
  let maria=grained(uv).r*.64+grained(uv*3.).g*.24+grained(uv*11.).x*.12;
  disc=vec3f(.85,.932,1.)*(1.65+2.8*maria)*(1.-smoothstep(.046,.049,d));
 }
 return mix(vec3f(.022,.046,.082),storm,smoothstep(.045,.15,ray.y))+disc;
}
fn lastSun()->vec3f{return normalize(vec3f(-.204,.121,1.));}
fn goldAir(d:vec3f)->vec3f{
 let edge=exp(-max(d.y,0.)*6.8);
 let towards=pow(saturate(dot(d,lastSun())),6.);
 return mix(vec3f(.052,.219,.436),vec3f(1.39,.631,.286),edge)+vec3f(1.42,.49,.075)*towards;
}
var<uniform> oaxFilm:vec4f;
fn sky(direction:vec3f)->vec3f{
 if(camera.space==22.){let h=smoothstep(-.045,.33,direction.y);let d=oaxFilm.y;let v=max(.04,direction.y+.12);let uv=direction.xz/v*.82;let puff=grained(uv*.16+camera.time*.002).x+.45*grained(uv*.62).y+.18*grained(uv*1.4).x;let clr=mix(mix(vec3f(.48,.87,1.08),vec3f(1.58,.61,.21),d),mix(vec3f(.009,.251,.78),vec3f(.081,.21,.47),d),sqrt(h));let sun=pow(saturate(dot(direction,sunDirection())),115.);return mix(clr,vec3f(1.64,1.51,1.21),smoothstep(.88,1.33,puff)*.7*h)+sun*vec3f(4.,2.9,1.66);}
if(camera.space==68.){let q=direction.xz/max(.07,direction.y+.083);let w=grained(q*.051+camera.time*.00038).x+.45*grained(q*.16).y;return mix(vec3f(.87,.94,1.07),mix(vec3f(.18,.44,.68),vec3f(.92,.97,1.),smoothstep(.35,1.1,w)),smoothstep(.0,.36,direction.y));}if(camera.space==67.){return mix(vec3f(.81,.28,.19),vec3f(.028,.046,.18),smoothstep(-.07,.39,direction.y));}if(camera.space==66.){let h=smoothstep(-.02,.52,direction.y);let glow=pow(max(0.,dot(direction,sunDirection())),85.);return mix(vec3f(.75,.95,1.14),vec3f(.045,.36,.82),sqrt(h))+vec3f(1.,.95,.71)*glow*2.3;}if(camera.space==21.){let a=direction;let az=atan2(a.x,-a.z);let v=a.y;let t=camera.time*.009;
 let curl=sin(az*6.+t)+.44*sin(az*13.-t*2.+v*5.)+.13*sin(az*26.+t*4.);let bank=v+.045*curl;let clouds=sin(bank*27.+sin(az*4.+t))+.36*cos(bank*48.-az*7.);
 let estate=1.-smoothstep(95.,202.,distance(camera.at.xz,vec2f(-780.,-660.)));let ember=mix(vec3f(.89,.061,.022),vec3f(.085,.18,.38),estate);let black=vec3f(.012,.005,.017);let dusk=mix(ember,black,smoothstep(-.08,.57,bank));let streak=smoothstep(.23,.92,clouds)*smoothstep(.02,.31,bank);
 let moon=normalize(vec3f(.45,.183,-1.));let sep=distance(moon,a);let haze=exp(-sep*6.);let light=mix(vec3f(1.8,.84,.15),vec3f(.69,.82,1.),estate);let disc=1.-smoothstep(.129,.131,sep);let veil=smoothstep(.86,1.07,clouds)*.67;
 return mix(dusk*(1.-.67*streak)+mix(vec3f(.53,.11,.018),vec3f(.066,.16,.34),estate)*haze,light*(1.-veil)+vec3f(.3,.22,.09)*sin(v*38.),disc)*(1.-.92*smoothstep(.01,.25,-v));}let orig=gwcSky(direction);if(camera.space==7.){let u=direction.xz/(direction.y+.01);let st=step(.997,fract(sin(dot(floor(u*270.),vec2f(74.13,193.2)))*4137.));return mix(orig,vec3f(.006,.014,.065)+vec3f(st*.83),smoothstep(850.,1160.,camera.at.y)*smoothstep(.01,.55,direction.y));}return orig;} fn gwcSky(direction: vec3f) -> vec3f {if(camera.space==27.){return vec3f(.013,.029,.075);}if(camera.space==26.){return vec3f(.012,.019,.047);}if(camera.space==41.||camera.space==42.||camera.space>=23.&&camera.space<=24.){return vec3f(.017,.036,.088);}
 if(camera.space==20.){
  let d=direction;let off=distance(d,lastSun());
  let q=d.xz/(abs(d.y)+.063)*vec2f(.009,.027)+camera.time*vec2f(.0012,.0008);
  let tuft=grained(q).x+.5*grained(q*2.8).y+.19*grained(q*8.).x+.076*grained(q*22.).y;
  let veil=smoothstep(.117,.42,tuft)*smoothstep(.014,.13,d.y);
  let tint=mix(vec3f(1.79,.992,.511),vec3f(.51,.374,.35),smoothstep(.32,.7,tuft));
  let glow=vec3f(1.,.56,.158)*(4.*exp(-off*19.)+12.*exp(-off*55.)+21.*(1.-smoothstep(.023,.026,off)));
  return mix(goldAir(d),tint,veil*.75)+glow;
 }
 if(camera.space==19.){
 let q=direction.xz/(abs(direction.y)+.091)*.095+vec2f(.0015,-.0028)*camera.time;
 let stratus=.84+grained(q).x+.48*grained(q*3.2).y+.19*grained(q*11.).x+.08*grained(35.*q).x;
 let veil=smoothstep(.52,1.22,stratus);
 let band=exp(-abs(direction.y)*8.);
 let silver=pow(max(0.,dot(direction,normalize(vec3f(-.66,.25,.91)))),11.);
 let cloud=mix(vec3f(.34,.435,.51),vec3f(.072,.111,.157),veil)+vec3f(.97,.72,.46)*silver*(1.-veil*.88);
 return mix(cloud,vec3f(.56,.63,.655),band*.95);
 }
 if(camera.space==18.){return vec3f(.004,.009,.023)+vec3f(.039,.069,.11)*exp(-7.*abs(direction.y));}
 if(camera.space==15.){
  let w=spyWeather.land;let u=saturate(dot(direction,sunDirection()));
  let blue=mix(vec3f(.029,.163,.445),vec3f(.212,.326,.455),w.x)*(1.-.81*w.w);
  let vault=mix(spyAir(),blue,smoothstep(-.022,.63,direction.y));
  let disk=spySun()*(.37*pow(u,14.)+.83*pow(u,225.)+8.*smoothstep(.99991,.999975,u))*(1.-.9*w.w);
  return clouded(vault+disk,direction);
 }
 if(camera.space==14.){let d=direction;let skyC=mix(vec3f(.78,.87,.91),vec3f(.045,.27,.64),smoothstep(-.05,.56,d.y));let sun=saturate(dot(d,normalize(vec3f(.82,.59,.31))));return skyC+vec3f(1.,.77,.4)*(pow(sun,32.)*.54+pow(sun,650.)*4.);}

 if(camera.space==10.){return pixelSky(direction);}
 if(camera.space==4.){let painted=valeHeavens(direction);return mix(painted,clouded(painted,direction),.75);}
 if(camera.space==13.){return mix(vec3f(.012,.031,.058),vec3f(.091,.124,.129),exp(-abs(direction.y)*7.));}if(camera.space==11.){return wintersky(direction);}if(u32(camera.space)==9u){return crystalSky(direction);}let day=mix(marvelDay(direction),mix(vec3f(1.42,.89,.47),vec3f(.09,.38,.84),smoothstep(-.02,.44,direction.y))+vec3f(2.,1.23,.5)*exp(-7.*distance(direction,normalize(vec3f(-.6,.26,.8)))),sunsetCA());if(gizaSun()>0.){let m=distance(direction,normalize(vec3f(-.76,.32,-.61)));return mix(day,mix(vec3f(1.6,.88,.38),vec3f(.15,.41,.68),smoothstep(-.04,.58,direction.y))+vec3f(1.,.58,.21)*(exp(-m*6.)+4.*(1.-smoothstep(.035,.039,m))),gizaSun());}if(westernDusk()==0.){return day;}return mix(day,marvelNight(direction),westernDusk());}
fn marvelNight(direction:vec3f)->vec3f {
 let d=direction;let m=length(d-normalize(vec3f(.21,.49,-1.)));let uv=d.xz/(abs(d.y)+.15)*.038+vec2f(camera.time*.0008,0.);let haze=grained(uv).x+.45*grained(uv*3.).x+.21*grained(uv*9.).x;let base=mix(vec3f(.31,.39,.54),vec3f(.018,.036,.102),smoothstep(-.05,.72,d.y));return base*(.82+haze*.6)+vec3f(.68,.87,1.)*(.25*exp(-m*5.)+3.*(1.-smoothstep(.112,.115,m)))*(1.-.89*smoothstep(.04,.51,haze));}
fn marvelDay(direction:vec3f)->vec3f{
 if(u32(camera.space)==5u){return vec3f(.012,.036,.058);}
 if(u32(camera.space)==4u){return wisped(mix(vec3f(1.1,.64,.65),vec3f(.025,.29,.91),smoothstep(-.03,.53,direction.y)),direction,sunOff(direction));}
  if(u32(camera.space)==2u){return vec3f(.001,.003,.011)+vec3f(.006,.014,.052)*exp(-3.*abs(direction.y));}
  if(firstHour()){let d=distance(direction,normalize(vec3f(.16,.09,1.)));let haze=mix(vec3f(1.36,.61,.38),vec3f(.089,.14,.27),smoothstep(.0,.38,direction.y));return haze+vec3f(1.,.68,.35)*(.75*exp(-d*4.)+3.*(1.-smoothstep(.018,.021,d)));}
  let off = sunOff(direction); let toSun = dot(direction, sunDirection()); let seen = skyLight(direction, off);
  if(u32(camera.space)==10u && toSun>.94){
    let axis=sunDirection();let side=normalize(cross(axis,vec3f(0.,1.,0.)));
    let q=abs(vec2f(dot(direction,side),dot(direction,cross(side,axis))))/toSun;
    let edge=max(q.x,q.y);
    return mix(wisped(seen,direction,off)+vec3f(.48,.36,.15)*exp(-18.*edge),vec3f(6.,5.5,4.1),1.-smoothstep(.081,.083,edge));
  }
  // the sun's glare, skipped where it adds nought; its disc: the sky's one light over 1.25
  if (toSun > .97) {
    let near = 1. - toSun; let risen = step(-.02, direction.y); let glare = .15 * exp(-near / .0014);
    if (near < .0016) { return (wisped(mix(seen, sunDisc, risen * max(glare, smoothstep(.00046, .00032, near))), direction, off)); }
    return (wisped(mix(seen, sunDisc, risen * glare), direction, off));
  }
  return (wisped(seen, direction, off));
}
fn cloudLayer()->vec2f{return select(vec2f(740.,1680.),vec2f(620.,2350.),hudsonSky());}
fn clouds(at:vec3f)->vec4f{
 if(mainCamera.space==15.){
  let w=spyWeather.land;let h=(at.y-740.)/940.;let q=(at+vec3f(mainCamera.time*8.+170.*h,0.,mainCamera.time*2.))/1080.;
  let n=.72*cloudNoise(q).x+dot(cloudNoise(q*3.3).yzw,vec3f(.18,.07,.03));
  let edge=.636-.113*w.x-.064*w.z-.05*spyWeather.air.y+.34*abs(h-.36);
  return vec4f(mix(spyAir(),spySun()*(1.-.68*w.w),smoothstep(.06,.47,h)),.007*smoothstep(edge,edge+.14,n)*smoothstep(.0,.119,h)*(1.-smoothstep(.72,1.,h)));
 }

 if(u32(mainCamera.space)==9u){
  let h=(at.y-740.)/940.;
  let q=(at+vec3f(mainCamera.time*9.+h*240.,0.,mainCamera.time*3.))*vec3f(.00094,.00078,.00094);
  let mass=cloudNoise(q).x*.68+dot(cloudNoise(q*2.53).yzw,vec3f(.19,.09,.04));
  let threshold=.508+.34*pow(abs(h-.36),1.54)+.31*(1.-smoothstep(0.,.16,h));
  let rho=.008*smoothstep(threshold,threshold+.14,mass)*(1.-smoothstep(.68,1.,h));
  let rim=smoothstep(.0,.52,h);
  return vec4f(mix(vec3f(.038,.072,.134),vec3f(.205,.294,.43),rim),rho);
 }
 if(hudsonSky()){
   let u=(at.y-620.)/1730.;
   let wind=vec3f(10.4,0.,-4.2)*mainCamera.time;
   let q=(at+wind+vec3f(200.*u,0.,-150.*u))*vec3f(.00071,.00054,.00071);
   let mass=cloudNoise(q).x;
   let curls=cloudNoise(2.75*q+vec3f(0.,mainCamera.time*.002,0.)).yzw;
   let n=mass*.684+dot(curls,vec3f(.18,.094,.042));
   let shape=.564+.34*pow(abs(u-.26),1.52)+.35*(1.-smoothstep(0.,.11,u));
   let rho=.0092*smoothstep(shape,shape+.144,n)*(1.-smoothstep(.76,.995,u));
   let tintNY=mix(vec3f(.58,.705,.914),vec3f(1.18,1.135,1.06),smoothstep(.02,.47,u));
   return vec4f(tintNY,rho);
 }
 let h=(at.y-740.)/940.;
 let p=(at+vec3f(camera.time*6.,0.,camera.time*2.4))/870.;
 let n=cloudNoise(p).x*.62+cloudNoise(p*2.65).y*.235+cloudNoise(p*6.8).z*.105+cloudNoise(p*15.).w*.04;
 let edge=select(select(select(.795,.686,camera.space==1.),.618,camera.space==4.),.61,firstHour())+.34*pow(abs(h-.33),1.4)+.3*(1.-smoothstep(0.,.19,h));
 let density=.006*smoothstep(edge,edge+.125,n)*(1.-smoothstep(.74,1.,h));
 if(camera.space==4.){return vec4f(mix(vec3f(.78,.485,.75),vec3f(1.37,1.044,.71),smoothstep(.1,.56,h)),density*1.35);}
 return vec4f(mix(vec3f(.76,.81,.89),vec3f(1.,.965,.93),h),density);
}
fn wisped(light:vec3f,direction:vec3f,off:f32)->vec3f{return mix(light,clouded(light,direction),select(.46,.974,hudsonSky()));}
struct Lit { color: vec3f, at: vec3f, normal: vec3f, roughness: f32, metalness: f32, emissive: vec3f }
// Offshore: wind combs the shorter waves across the longer Atlantic swell.
var<storage,read> orcaWash:array<f32>;
var<uniform> diveRay:vec4f;fn water(w:Water)->vec4f{
 if(camera.space==20.){
  let v=normalize(w.at-camera.at);let p=w.rest;let t=camera.time;
  let swell=grained(p*vec2f(.0022,.0042)+t*.002);
  let chop=grained(p*vec2f(.008,.021)+.012*swell+t*.009);
  let lace=waterPattern(w,2.35);
  let fine=1.-smoothstep(.05,.76,w.foot);
  let slope=.29*swell+.25*chop*fine;
  let n=normalize(w.normal+vec3f(slope.x,0.,slope.y));let ref=reflect(v,n);
  let sunward=pow(saturate(dot(normalize(v.xz+.00001),lastSun().xz)),22.);
  let glint=pow(saturate(dot(ref,lastSun())),520.);
  let high=saturate(.42+.86*w.at.y+.57*n.x+.85*n.z+.41*swell.x+.19*chop.y);
  let teal=mix(vec3f(.002,.046,.079),vec3f(.009,.337,.307),high*high);
  let grazing=pow(1.-saturate(-dot(v,n)),4.);
  let haze=smoothstep(55.,460.,distance(camera.at,w.at));
  let mirrors=.028+grazing*.363;
  let thru=exp(-.28*max(0.,w.thick))*(1.-mirrors)*.86;
  let line=smoothstep(.65,.97,high+.3*chop.x)*.53;
  let foam=smoothstep(.84,1.22,lace.r+line-.056+.49*w.foam+.25*abs(w.ring))*fine;
  let color=mix(teal*(1.-thru),goldAir(vec3f(ref.x,abs(ref.y),ref.z)),mirrors);
  let glare=vec3f(1.,.599,.217)*(6.8*glint+sunward*(.067+1.5*line)*saturate(1.+v.y*2.));
  return mix(vec4f(mix(color+glare,vec3f(.49,.435,.39)+vec3f(.7,.36,.15)*sunward,haze*.69),1.-thru),vec4f(.84,.95,.97,1.),foam*.87);
 }
 if(u32(camera.space)==10u && camera.at.y> -1.35){
 let grid=floor(w.at.xz*8.);
 let wave=sin(grid.x*.19+floor(camera.time*6.)*.33+sin(grid.y*.13))+cos(grid.y*.39+grid.x*.06);
 let v=normalize(w.at-camera.at);let reflected=reflect(v,normalize(vec3f(.044*wave,1.,-.025*wave)));
 let sea=mix(vec3f(.016,.143,.51),pixelSky(reflected),.114+.05*wave+.34*pow(1.-saturate(-v.y),4.));
 let mist=smoothstep(110.,570.,distance(camera.at,w.at));
 return vec4f(mix(sea,vec3f(.44,.62,.85),mist)*.83,.83);
 }
 if(camera.space==18.){let q=w.at;let p=q.xz;let r=reflect(normalize(q-camera.at),w.normal);let shine=pow(saturate(dot(r,normalize(vec3f(.2,.34,1.)))),60.);let c=vec3f(.004,.014,.033)+vec3f(.39,.62,.83)*(shine+.28*watchBeam(q))+vec3f(.025,.89,.78)*exp(-.54*distance(p,diveRay.xy))*diveRay.z+vec3f(.73,.31,.072)*exp(-.87*abs(length(p)-2.8))*abs(w.normal.x)*3.;return vec4f(mix(c,vec3f(.04,.071,.11),smoothstep(15.,58.,length(p))),.89);}
 let surface=waveFinish(w);
 if(camera.space==19.){
 let q=w.at.xz;
 let rip=.69+grained(q*.14-camera.time*.048).x+.42*grained(q*.44).y;
 let wake=abs(abs(q.x)-2.07-.26*max(0.,q.y));
 let rush=exp(-wake*1.3)*smoothstep(-5.,0.,q.y)*(1.-smoothstep(6.,23.,q.y));
 let v=normalize(w.at-camera.at);let r=reflect(v,w.normal);
 let l=exp(-6.*abs(w.normal.x+.33*w.normal.z));
 let foam=smoothstep(.88,1.41,rip+.51*rush+max(0.,w.at.y)*.8+.38*abs(w.normal.z));
 let teal=mix(vec3f(.013,.059,.092),vec3f(.079,.207,.231),.46+.54*w.normal.x);
 let waterBlue=mix(teal,sky(r),.09+.62*pow(1.-saturate(-v.y),3.)*l);
 let white=mix(waterBlue,surface.rgb,.18)+foam*(.13+.54*rush)*vec3f(.75,.9,1.);
 return vec4f(mix(white,vec3f(.52,.61,.65),smoothstep(28.,196.,length(q))),.91);
 }
 if(camera.space==17.){
 let d=w.at.xz-vec2f(233.,309.);let swirl=sin(d.x*2.+d.y*3.+camera.time)+sin(5.*d.y+w.normal.x*6.)*.45;
 let stain=(1.-smoothstep(1.,6.,length(d)+swirl))*smoothstep(.02,.7,voyage_surfStain(eye_own(camera.thing)));
 return vec4f(mix(surface.rgb,vec3f(.31,.009,.019)+surface.rgb*.09,stain*.92),max(surface.a,stain*.9));
 }
 if(camera.space==15. && camera.at.y>0.){
  let eye=normalize(w.at-camera.at);let refl=reflect(eye,w.normal);
  let depthSea=w.thick*max(.23,-eye.y);
  let teal=mix(vec3f(.007,.295,.318),vec3f(.004,.056,.134),smoothstep(.95,12.,depthSea));
  let sea=mix(teal,vec3f(.055,.108,.14),spyWeather.land.x*.82)*(1.-.61*spyWeather.land.w);
  let haze=pow(1.-saturate(-eye.y),5.);
  let roll=.93+.84*w.normal.x+.63*w.normal.z;
  let sun=pow(saturate(dot(refl,sunDirection())),514.);
  let dyed=mix(surface.rgb,mix(sea*roll,spyAir(),.3*haze)*surface.a,(.42+.33*smoothstep(2.,8.,depthSea))*(1.-smoothstep(.02,.31,w.foam)));
  let far=1.-exp(-.001*max(0.,distance(camera.at,w.at)-96.));
  return vec4f(mix(dyed+spySun()*surface.a*sun*4.6,spyAir()*surface.a,far),surface.a);
 }
 if(camera.space==4.){let v=normalize(w.at-camera.at);let spec=pow(saturate(dot(reflect(v,w.normal),sunDirection())),128.);return vec4f(mix(surface.rgb,surface.a*vec3f(.007,.55,.61),.54)+spec*vec3f(1.81,1.44,.65),surface.a);}
 
 if(u32(camera.space)==1u && camera.at.y>0.){
   let offshore=smoothstep(580.,1010.,distance(w.at.xz,vec2f(140.,90.)));
   let distant=distance(camera.at,w.at);
   let horizon=mix(vec3f(.16,.33,.43),skyFoot,1.-exp(-.00086*max(0.,distant-350.)));
   return mix(surface,vec4f(horizon,1.),offshore);
 }
 if(u32(camera.space)!=9u){return surface;}
 let far=distance(camera.at,w.at);
 let veil=lakeVeil(far)*smoothstep(2.,22.,far);
 let shine=pow(saturate(dot(reflect(normalize(w.at-camera.at),w.normal),sunDirection())),192.);
 let rippled=surface.rgb*vec3f(.64,.78,.86)+surface.a*vec3f(.58,.74,1.)*shine;
 return vec4f(mix(rippled,vec3f(.022,.046,.082)*surface.a,veil),surface.a);
}
fn lakeVeil(d:f32)->f32{return 1.-exp(-.009*d-.000047*d*d);}
fn waveFinish(w:Water)->vec4f{
 var litSea=amityWater(w);
 if(u32(camera.space)==7u){
  let dusk=westernDusk();let way=w.at-camera.at;let dist=length(way);
  let glint=pow(max(0.,dot(reflect(way/max(.01,dist),w.normal),normalize(vec3f(.21,.49,-1.)))),96.);
  let slate=litSea.rgb*vec3f(.28,.37,.54)+litSea.a*(vec3f(.009,.019,.044)+vec3f(.42,.64,.92)*glint);
  let mist=1.-exp(-max(0.,dist-80.)*.00138);
  let seaFar=max(0.,dist-55.);
  let seaSun=max(0.,dot(way/max(.01,dist),sunDirection()));
  let seaHorizon=mix(vec3f(.32,.55,.84),vec3f(1.,.84,.63),pow(seaSun,12.));
  let airSea=1.-exp(-seaFar*(.00032+.00036*smoothstep(110.,570.,seaFar)));
  let foamCA=.18*smoothstep(.64,.93,grained(w.at.xz*.082+vec2f(.0,camera.time*.16)).r)*(1.-smoothstep(850.,885.,w.at.z));let daySea=mix(litSea.rgb,seaHorizon*litSea.a,airSea)+sunsetCA()*litSea.a*(vec3f(0.,.18,.15)+vec3f(.68)*foamCA)*(1.-airSea);
  let dx=w.at.x+6440.;let beachDist=w.at.z-767.+.0016*dx*dx-2.*sin(dx*.4)-1.8*cos(dx*.23);let foamNoise=grained(w.at.xz*.36+camera.time*.19).y;let wash=(1.-smoothstep(3.,18.,abs(beachDist)+foamNoise*5.+3.*sin(camera.time*1.6+dx*.08)))*(1.-smoothstep(43.,77.,abs(dx)))*(1.-smoothstep(1.,4.,w.at.y));daySea+=wash*vec3f(.86,1.,1.)*smoothstep(.14,.75,foamNoise+.23*sin(beachDist*1.9+camera.time*4.))*litSea.a;
  return vec4f(mix(daySea,mix(slate,vec3f(.196,.275,.398)*litSea.a,mist),dusk),litSea.a);
 }
 let spill=voyage_surfStain(eye_own(camera.thing));
 if(spill>0. && spill<21. && u32(camera.space)==1u && voyage_story(eye_own(camera.thing))==2.){
 let delta=w.at.xz-vec2f(326.+spill*.09,285.-spill*.1);
 if(dot(delta,delta)<100.){
 let rip=grained((delta*.68+spill*.13)/128.).xy;
 let curl=grained((delta*2.3+rip*1.4-spill*.23)/128.).xy;
 let rim=length(delta*vec2f(.82,1.)+rip*.68+curl*.31+w.normal.xz*.5);
 let r=.15+1.86*sqrt(spill);
 let stain=(1.-smoothstep(.27*r,r,rim))*(1.-smoothstep(4.,21.,spill));
 let crimson=vec3f(.44,.009,.014)*(.85+.34*curl.x+.44*rip.y)+litSea.rgb*.15;
 let froth=(1.-smoothstep(.05,.48,abs(rim-spill*2.6)))*(1.-smoothstep(.18,1.2,spill));
 litSea=vec4f(mix(mix(litSea.rgb,crimson,stain*.94),vec3f(.91,.94,1.),froth*.82),litSea.a);
 }}
 if(distance(w.at,camera.at)<42.){let N=normalize(w.normal);let V=normalize(camera.at-w.at);let facing=clamp(dot(N,V),0.,1.);let spillLight=lamplight(w.at,N)*vec3f(.23,.32,.33)+lamplight(w.at,reflect(-V,N))*(.065+.23*pow(1.-facing,4.));litSea=vec4f(litSea.rgb+spillLight*(1.-smoothstep(31.,42.,distance(w.at,camera.at))),litSea.a);}
 if(orcaWash[2]==0. || u32(camera.space)!=u32(orcaWash[2])){return litSea;}
 let uv=(w.at.xz-vec2f(orcaWash[0],orcaWash[1]))*2.5;
 if(any(uv<vec2f(1.))||any(uv>=vec2f(254.))){return litSea;}
 let ix=4u+u32(uv.x)+256u*u32(uv.y);let f=fract(uv);
 let bodyFoam=mix(mix(orcaWash[ix],orcaWash[ix+1u],f.x),mix(orcaWash[ix+256u],orcaWash[ix+257u],f.x),f.y);
 if(bodyFoam<.012){return litSea;}
 let t=camera.time;let p=w.at.xz;
 let eddy=grained((p*1.52+vec2f(t*.27,-t*.21))/128.).xy;
 let bubbles=grained((p*7.6+eddy*3.4+t*.38)/128.).xy;
 let fleck=grained((p*27.+bubbles*2.+eddy*4.1)/128.).x;
 let froth=bodyFoam*(1.+eddy.x*.87+bubbles.x*.83+fleck*.57);
 let fizz=smoothstep(.26,.96,froth);
 let moonWash=select(vec3f(1.),vec3f(.18,.27,.38),u32(camera.space)==9u);let under=mix(litSea.rgb,moonWash*vec3f(.081,.33,.355),.68*smoothstep(.015,.46,froth));
 return vec4f(mix(under,moonWash*vec3f(.78,.88,.91)*(.92+.27*bubbles.y+.26*fleck),fizz*.87),litSea.a);
}
fn amityWater(w:Water)->vec4f{
 if(camera.space==22.){let v=normalize(w.at-camera.at);let r=reflect(v,w.normal);let f=pow(1.-saturate(dot(-v,w.normal)),4.);let glare=pow(saturate(dot(r,sunDirection())),235.);let sea=mix(vec3f(.009,.127,.23),vec3f(.014,.53,.51),.6+.23*sin(w.at.x*.047+w.at.z*.106)+w.normal.x*.19);return vec4f(mix(sea,sky(r),.05+.59*f)+glare*3.,1.);}
 if(camera.space==21.){let reflected=reflect(normalize(w.at-camera.at),w.normal);return vec4f(vec3f(.007,.011,.027)+sky(reflected)*vec3f(.31,.19,.16),1.);}var base=waterPlain(w);
 if((camera.space==66.||camera.space==68.)&&camera.at.y>0.){let V=normalize(w.at-camera.at);let R=reflect(V,w.normal);let glint=pow(saturate(dot(R,sunDirection())),265.);let fres=pow(1.-saturate(dot(-V,w.normal)),4.);let aqua=mix(vec3f(.004,.107,.175),vec3f(.018,.38,.48),.43+.35*sin(w.at.x*.056+w.at.z*.105)+.22*w.normal.x);let film=mix(select(aqua,aqua*vec3f(.49,.58,.51),camera.space==68.),sky(R),.13+.58*fres);return vec4f(mix(base.rgb,film*base.a,.62*(1.-smoothstep(.01,.3,w.foam)))+glint*vec3f(4.8,4.5,3.8)*base.a,base.a);}if(camera.space==1.&&camera.at.y> -1.35){
  let V=normalize(w.at-camera.at);let g=pow(saturate(dot(reflect(V,w.normal),sunDirection())),382.);
  let roll=smoothstep(.76,3.9,w.thick)*(1.-smoothstep(.0,.31,w.foam));
  let seaTint=mix(vec3f(.02,.232,.43),vec3f(.0055,.046,.135),roll);
  base=vec4f(mix(base.rgb,seaTint*base.a,.16+.4*roll)+vec3f(3.7,3.3,2.8)*g*base.a,base.a);
 }
 let ray=w.at-mainCamera.at; let range=length(ray);
 if(range<13. || w.thick<.35 || u32(camera.space)!=1u){return base;}
 let view=ray/range; let t=mainCamera.time;
 let axis=vec2f(.866,.5); let p=vec2f(dot(w.at.xz,axis),dot(w.at.xz,vec2f(-.5,.866)));
 let drift=grained((p*vec2f(.022,.049)-vec2f(.0,.038)*t)/128.);
 let swell=grained((p*vec2f(.143,.44)+drift*1.7-vec2f(.12,.97)*t)/128.);
 let chop=grained((p*vec2f(.56,2.45)+swell*1.23-vec2f(.42,2.16)*t)/128.);
 let capillary=grained((w.at.xz*vec2f(3.45,9.8)+chop*2.-vec2f(.67,3.3)*t)/128.);
 let fine=1.-smoothstep(.18,1.8,w.foot); let medium=1.-smoothstep(.66,6.,w.foot);
 let ridge=swell.x*.66+chop.x*medium*.95+capillary.y*fine*.67+drift.x*.28;
 let gloss=clamp(.39+ridge+w.normal.z*.72,.0,1.);
 let deepBlue=mix(vec3f(.004,.034,.124),vec3f(.011,.109,.27),.5+drift.y);
 let reflection=mix(vec3f(.072,.184,.321),vec3f(.255,.423,.588),gloss*gloss);
 let sea=mix(deepBlue,reflection,(.22+.69*gloss)*exp(-2.3*abs(view.y)));
 let caps=smoothstep(.46,.8,ridge)*smoothstep(-.09,.41,swell.y+drift.y*.48)*medium;
 let sunward=pow(max(.0,dot(normalize(view.xz+vec2f(.00001)),normalize(sunDirection().xz))),14.);
 let scatter=vec3f(.98,.89,.73)*sunward*(.057+2.4*smoothstep(.39,.83,ridge)*fine);
 let mixSea=mix(base.rgb,sea*base.a,.87)+vec3f(.49,.6,.66)*caps+scatter;
 let mist=1.-exp(-.00185*max(range-110.,0.));
 let ocean=mix(mixSea,mix(vec3f(.48,.61,.72),skyFoot,smoothstep(420.,960.,range)),mist);
 return vec4f(mix(base.rgb,ocean,smoothstep(13.,52.,range)*smoothstep(.35,2.6,w.thick)*(1.-smoothstep(.02,.48,w.foam))),base.a);
}
fn shoreWear(p:vec3f)->f32{
 let v=p.xz+vec2f(.74,-.51)*p.y;
 let a=sin(dot(v,vec2f(.83,.69))+1.62*sin(v.y*.33));
 let b=sin(dot(v,vec2f(-1.55,1.97))+.82*sin(v.x*2.4));
 return .47*a+.33*b+.2*sin(dot(v,vec2f(6.6,4.4))+a+b);
}
fn metroStreet(siteAt:vec3f,p:vec2f,D:vec2f,baseTar:vec3f,roadNorm:vec3f,width:f32)->Lit{let d=min(D.x,D.y);var a=baseTar*.52+vec3f(.025);if(d>width){a=vec3f(.32,.311,.29)*(.87+baseTar.r);if(min(fract(p.x/2.),fract(p.y/2.))<.016){a*=.68;}}else if(max(D.x,D.y)>10.){if(abs(d-.16)<.078){a=vec3f(.93,.51,.04);}if(d>width-.4||width>6.&&abs(d-4.4)<.09&&fract((p.x+p.y)/6.)<.52||max(D.x,D.y)<13.&&fract(d*.82)<.55&&!(p.x>132.&&p.x<268.)){a=vec3f(.82);}}let grime=grained(p*.0027);let fineNY=grained(p*.023);let tracks=abs(abs(d-width*.48)-1.02);a*=.88+.48*grime.x+.26*fineNY.y-.28*(1.-smoothstep(.09,.42,tracks))-.32*exp(-abs(d-width+.1)*1.8);let drain=length(fract((p+vec2f(1.,5.))/20.)*20.-10.);if(drain<.48&&d<8.){a=vec3f(.044+.02*sin(drain*118.));}if(d>width&&min(fract(p.x/2.),fract(p.y/2.))<.018){a*=.59;}return Lit(a,siteAt,roadNorm,.84,0.,a*.09);}
fn gLamp(q:vec3f,n:vec3f,p:vec3f)->vec3f{let v=p-q;return vec3f(4.*(.08+max(0.,dot(normalize(v),n)))/(1.+.2*dot(v,v)));}
var<uniform> deckRay:vec4f;
fn watchBeam(q:vec3f)->f32{let d=q-vec3f(0.,3.,-2.);return smoothstep(.969,.996,dot(normalize(d),normalize(vec3f(deckRay.x,-.15,deckRay.y))))*deckRay.z;}
fn lit(s: Lit) -> vec4f {
 if(camera.space==22.){let p=s.at;let n=s.normal;let warm=mix(vec3f(1.01,.935,.85),vec3f(1.27,.62,.32),oaxFilm.y);let light=sunlight(p,n)*warm;let refl=specular(p,n,s.roughness,mix(vec3f(.04),s.color,s.metalness));let local=abs(p.xz-vec2f(-28.,222.));let ring=all(local<vec2f(18.,15.))&&p.y<16.;let hall=all(abs(p.xz-vec2f(-510.,-50.))<vec2f(24.,19.))&&p.y<24.;let shade=select(vec3f(.355,.33,.32),vec3f(.24,.28,.35),ring||hall);let bounce=shade*(.94+n.y*.21)+.16*ambient(p,n);var col=s.emissive+refl+s.color*(1.-s.metalness)*(light+bounce+lamplight(p,n));let dist=distance(camera.at,p);
 if(hall||ring){let slit=abs(fract((p.x+p.y*.51)*.2)-.5);let dust=(1.-smoothstep(.02,.16,slit))*smoothstep(3.,11.,dist);col+=vec3f(.022,.019,.015)*dust;}
 let air=mix(vec3f(.58,.759,.86),vec3f(.89,.493,.26),oaxFilm.y);return vec4f(mix(col,air,1.-exp(-.00088*dist)),1.);}


 if(camera.space==67.){let p=s.at;let warmth=select(vec3f(.24,.34,.67),vec3f(1.1,.67,.4),p.z> -9.);let hue=select(warmth,mix(vec3f(.34,.92,.75),vec3f(1.,.34,.53),smoothstep(-8.,8.,p.x)),p.z< -201.);let n=s.normal;let eye=normalize(camera.at-p);let rim=pow(1.-abs(dot(n,eye)),3.);return s.emissive+s.color*(.21+hue*(.23+.77*max(0.,dot(n,normalize(vec3f(-.54,.65,.53))))+.24*abs(n.y)))+vec3f(.12,.14,.18)*rim*(1.-s.roughness);}if(camera.space==27.){let p=s.at;let n=s.normal;let l=vec3f(.68,.85,1.23)*(.43+.69*max(n.y,0.)+.47*abs(n.z))+vec3f(.83,.51,.16)*max(n.x,0.);let rim=pow(1.-saturate(dot(n,normalize(camera.at-p))),3.);let ruins=step(4.,p.y)*step(87.,p.x)*step(p.x,113.)*step(abs(p.z),12.);let shafts=.28+.72*smoothstep(.05,.85,sin(p.x*1.3+p.y*.48+p.z*.69));let moon=vec3f(.27,.49,.64)*(.32+shafts)*(.46+.8*max(n.y,0.));let night=mix(l*.66,moon,ruins);var col=s.color*night+s.emissive+rim*night*.21;if(ruins>0.){col+=vec3f(.08,.13,.16)*exp(-max(0.,p.y-5.)*1.3)*(.56+.36*sin(p.z*1.24+p.x+camera.time*.54));}if(p.y<0.){col=vec3f(.012,.043,.083)+vec3f(.9,.64,.28)*pow(abs(sin(p.x*1.53+sin(p.z*5.+camera.time)*.47)),18.)*(.4+.38*sin(p.z*20.+camera.time));}return vec4f(mix(col,vec3f(.034,.061,.098),1.-exp(-.009*distance(camera.at,p))),1.);}if(camera.space==26.){let n=s.normal;let p=s.at;let fire=step(p.x,-20.)+step(-20.,p.x)*step(p.x,40.);let lamp=vec3f(.54,.71,1.)*(.45+.59*max(0.,n.y)+.6*max(0.,n.z));let heat=vec3f(2.3,.54,.13)*fire*(.88+.14*sin(camera.time*12.+p.x))*(.28+abs(n.x)+max(0.,-n.z));let rim=pow(1.-saturate(dot(n,normalize(camera.at-p))),3.);return vec4f(mix(s.color*(lamp+heat)+s.emissive+rim*(lamp+heat)*.17,vec3f(.043,.035,.052),1.-exp(-.018*distance(camera.at,p))),1.);}

 if(camera.space==41.||camera.space==42.||camera.space>=23.&&camera.space<=24.){let n=s.normal;let p=s.at;let ring=camera.space==41.;let road=camera.space==42.;let fog=1.-exp(-distance(camera.at,p)*select(.027,.009,road));let a=select(vec3f(.34,.43,.7),vec3f(.85,.82,.85),ring);let key=normalize(vec3f(.45,1.,.46));let eye=normalize(camera.at-p);let rim=pow(1.-saturate(dot(n,eye)),3.);let lamp=select(select(.32+1.14*exp(-.14*pow(abs(p.z+28.),2.))+.83*exp(-.24*pow(abs(fract((p.z-1.)/7.)-.5)*7.,2.)),.68,road),.23+.77*exp(-.027*dot(p.xz,p.xz)),ring);let sheen=pow(saturate(dot(normalize(eye+key),n)),24.);var wash=vec3f(0.);if(road){let dx=abs(p.x)-8.;let dz=fract(p.z/20.+.5)*20.-10.;let pool=exp(-.056*(dx*dx+dz*dz));wash+=vec3f(1.7,.68,.18)*pool*(.045+s.color)*saturate(n.y);let flash=sin(camera.time*9.+p.x*.53);wash+=mix(vec3f(.025,.14,1.),vec3f(1.,.024,.012),.5+.5*flash)*exp(-.09*dot(p.xz,p.xz))*(s.color+.045)*1.4;let refl=reflect(-eye,n);let glint=pow(saturate(dot(refl,normalize(vec3f(-dx*sign(p.x),6.,-dz)))),12.);wash+=vec3f(.87,.54,.23)*exp(-.26*abs(dz))*glint*saturate(n.y);}
 if(ring){wash+=vec3f(.15,.42,1.)*(rim*.21+.14*saturate(p.y/6.));}else if(!road){wash+=vec3f(.18,.34,.57)*exp(-.19*abs(p.z+23.))*saturate(-n.z+.42);}
 return mix(wash+s.emissive+lamp*(s.color*(a*(.44+1.42*saturate(dot(key,n)))+vec3f(.36,.19,.11)*saturate(dot(n,eye)))+vec3f(.075,.24,.45)*rim+sheen*(1.-s.roughness)*.47),vec3f(.015,.037,.08),fog);}

 if(camera.space==20.){
  let n=s.normal;let eye=normalize(s.at-camera.at);let ref=reflect(eye,n);
  let rim=pow(1.-saturate(-dot(n,eye)),4.);
  let wet=1.-smoothstep(.13,1.32,s.at.y);
  let rough=max(.08,s.roughness*(1.-.38*wet));
  let sun=vec3f(2.17,1.214,.509);let amber=saturate(dot(n,lastSun()));
  let fill=vec3f(.378,.471,.579)*(.85+.49*n.y)+vec3f(.002,.08,.074)*(1.-n.y);
  let shine=pow(saturate(dot(ref,lastSun())),6./(rough*rough));
  let f0=mix(vec3f(.04),s.color,s.metalness);
  let light=s.color*((1.-s.metalness)*(fill+sun*amber)+lamplight(s.at,n));
  let sheen=(goldAir(ref)*(.63-.48*rough)+sun*shine/(.12+rough))*mix(f0,vec3f(1.),rim*.83);
  let co=light+sheen+s.emissive;
  return vec4f(mix(co,vec3f(.014,.119,.13),.79*smoothstep(.0,4.,-s.at.y)),1.);
 }
 if(camera.space==19.){
 let q=s.at;let n=s.normal;let eye=normalize(q-camera.at);let ref=reflect(eye,n);
 let rim=pow(1.-saturate(-dot(n,eye)),3.);
 let wet=(1.-smoothstep(1.21,2.13,q.y))*(1.-smoothstep(.38,.92,s.roughness));
 let sheen=sky(ref)*(.046+.57*rim)*wet;
 let amber=max(dot(n,normalize(vec3f(-.66,.52,.91))),0.);
 let irradiance=vec3f(.51,.61,.72)*(.8+.56*n.y)+vec3f(.81,.62,.4)*amber;
 let bounce=lamplight(q,n);
 let co=s.color*(irradiance+bounce)+sheen+s.emissive+vec3f(.12,.17,.19)*rim+.135*s.metalness*sky(ref);
 return vec4f(mix(co,vec3f(.51,.6,.64),smoothstep(18.,105.,distance(q,camera.at))),1.);
 }
 if(camera.space==18.){let q=s.at;let lamp=mix(vec3f(1.7,.035,.009),vec3f(1.32,.73,.34),deckRay.z);let d=length(q.xz-vec2f(0.,1.));let light=vec3f(.048,.094,.19)*(.8+.5*s.normal.y)+lamp*exp(-d*.33)*(.72+.46*s.normal.y)+watchBeam(q)*.85;return vec4f(mix(s.color*light+s.emissive,vec3f(.034,.063,.103),smoothstep(4.,47.,distance(camera.at,q))),1.);}
 if(camera.space==15.){
  let n=s.normal;let q=s.at;
  let fill=ambient(q,n)*vec3f(.86,.93,1.)+vec3f(.054,.063,.087)*(.85+.15*n.y);
  let key=sunlight(q,n)*spySun();let practical=lamplight(q,n);
  let shine=specular(q,n,max(.04,s.roughness),mix(vec3f(.04),s.color,s.metalness));
  let shade=s.color*(1.-s.metalness)*(key+fill+practical*1.1)+shine+s.emissive;
  return vec4f(spyHaze(shade,q),1.);
 }
 if(camera.space==12. && spyWeather.air.z>.001){
  let n=s.normal;let v=normalize(camera.at-s.at);let lamp=vec3f(-.565,.573,.594);
  let flash=pow(saturate(dot(n,normalize(lamp+v))),72.);
  let fill=vec3f(.38,.45,.57)+vec3f(.24,.25,.29)*n.y;
  let key=mix(vec3f(1.28,1.14,.97)*saturate(dot(n,vec3f(-.48,.76,.44))),spySun()*2.36*saturate(dot(n,lamp)),spyWeather.air.z);
  return vec4f(s.color*(key+fill)+s.emissive+spySun()*.29*flash,1.);
 }
 if(camera.space==12. && gwcBudget.x>.5){
  let n=s.normal;let view=normalize(camera.at-s.at);
  let key=vec3f(-.48,.76,.44);let rim=1.-saturate(dot(view,n));
  let diffuse=vec3f(.38,.45,.57)+vec3f(.24,.25,.29)*n.y+vec3f(1.28,1.14,.97)*saturate(dot(n,key));
  let glint=saturate(dot(n,normalize(view+key)));let a=glint*glint;let b=a*a;let d=b*b;
  return vec4f(s.color*diffuse+s.emissive+vec3f(.055,.112,.19)*rim*rim+vec3f(.14)*d*d,1.);
 }
 if(camera.space==13.){
 let p=s.at;let N=s.normal;let D=distance(p,camera.at);let view=normalize(camera.at-p);let green=valleyShop(p,vec2f(-77.,-32.));let records=valleyShop(p,vec2f(-165.,-54.));
 let lights=lamplight(p,N);let edge=pow(1.-saturate(dot(N,view)),3.)*(1.-smoothstep(5.,13.,D));
 let skyFill=mix(vec3f(.026,.038,.041),vec3f(.118,.17,.19),N.y*.5+.5);
 let ambient=s.color*(1.-s.metalness)*(skyFill+lights*.96);let spec=specular(p,N,max(.045,s.roughness),mix(vec3f(.04),s.color,s.metalness));
 var col=ambient*.79+spec+s.color*(vec3f(.019,.023,.031)+lights*.09)+vec3f(.059,.104,.13)*edge;
 let glint=pow(saturate(dot(N,normalize(view+vec3f(.24,.38,.1)))),105.)*(1.-smoothstep(.21,.43,s.roughness))*(1.-smoothstep(3.,6.,D));col+=vec3f(.68,.81,.88)*glint;
 let leafy=smoothstep(.0,.09,s.color.g-max(s.color.r,s.color.b));let fill=green*vec3f(.63,.56+leafy*.47,.39)+records*vec3f(.47,.56,.59);
 col=mix(col,s.color*(fill*(.72+.26*N.y)+lights*.23)+spec*.56,max(green,records))+s.emissive;
 let supper=valleyShop(p,vec2f(21.,-32.));
 if(supper>0.){
  let q=p.xz-vec2f(21.,-25.);let floorT=1.-smoothstep(4.061,4.13,p.y);
  let row=min(abs(abs(q.x)-9.05),select(abs(q.x+2.425),abs(q.x-3.165),q.x>0.));
  let seat=select(row,max(row,5.96+q.y),q.x>0.);
  let shadeT=.34+.66*smoothstep(.48,1.62,min(seat,13.9+q.y));
  let bounce=vec3f(.45,.34,.254)*(.89+.13*N.y)+vec3f(.093,.06,.039)*smoothstep(6.5,7.43,p.y);
  let roomT=s.color*(bounce+lights*.31)*mix(1.,shadeT,floorT)+spec*.58+s.emissive;
  col=mix(col,roomT,supper);
 }
 if(green>.0){
  let q=p.xz+vec2f(77.,25.);
  let tile=1.-smoothstep(4.061,4.14,p.y);
  let edgeWall=min(10.2-abs(q.x),13.68+q.y);
  let table1=length(q-vec2f(-4.33,-5.));let table2=length(q-vec2f(5.92,-8.47));
  let rack=max(abs(q.x)-1.11,abs(q.y+7.)-.375);let counter=max(abs(q.x)-2.,abs(q.y+10.72)-.51);
  let closest=min(min(edgeWall-.45,min(rack,counter)),min(table1,table2)-1.07);
  let occlusion=mix(1.,.32+.68*smoothstep(-.35,.86,closest),tile);
  let candle=1./(1.+.64*min(table1*table1,table2*table2));
  let register=1./(.75+length(p-vec3f(-78.39,5.66,-35.68)));
  let warmth=vec3f(1.,.61,.27)*(.43*candle+.34*register)+vec3f(.02,.16,.17)*smoothstep(8.,13.,-q.y);
  let base=(col-s.emissive)*vec3f(.76,.71,.70)+s.color*warmth;
  col=mix(col,base*occlusion+s.emissive,green);
 }
 if(records>.0){
  let floorSale=1.-smoothstep(4.08,4.65,p.y);let canopy=smoothstep(7.26,7.82,p.y);
  let d=length((p.xz+vec2f(165.,54.))/vec2f(10.,7.));
  let tone=mix(vec3f(1.01,1.03,.99),vec3f(.82,.84,.79),smoothstep(.5,1.24,d));
  var factor=vec3f(.86-.21*floorSale-.07*canopy)*tone;
  let accents=vec3f(1.,.66,.32)*.23/(.6+length(p-vec3f(-170.32,5.6,-54.85)))+vec3f(.07,.119,.125)*smoothstep(5.,6.85,p.y);
  col=mix(col,(col-s.emissive)*factor+s.color*accents+s.emissive,records);
 }
 if(abs(p.x+195.)<5.36&&abs(p.z-100.)<4.92&&p.y>=4.49&&p.y<7.65){let lampPos=select(select(vec3f(-199.78,6.11,101.66),vec3f(-191.48,6.42,98.52),p.x> -194.),vec3f(-199.61,5.84,96.48),p.z<100.59&&p.x< -195.);let warmth=.43+.7/(1.+distance(p,lampPos));col=s.color*(vec3f(1.,.7,.45)*warmth*(.83+.2*N.y)+min(lights,vec3f(1.3))*.35)+spec*.4+s.emissive;}
 if(abs(p.x+166.98)<3.78&&p.z< -61.01&&p.z> -66.34&&p.y>4.039&&p.y<7.136){
  let warm=length((p-vec3f(-165.26,5.32,-63.45))*vec3f(.87,.58,.87));let pool=length(p-vec3f(-167.41,5.26,-65.76));let aisle=length(p-vec3f(-168.12,5.4,-60.91));
  let soft=vec3f(.145,.116,.093)+vec3f(.89,.54,.29)*(.64/(1.+warm*warm*.84)+.61/(1.+pool*pool*1.92))+vec3f(.04,.24,.29)/(1.+aisle*aisle*.79);
  col=s.color*(soft*(.81+.21*N.y)+.12*min(lights,vec3f(1.2)))+spec*.34+s.emissive;
 }
 let haze=(1.-exp(-max(0.,D-10.)*.0037))*(1.-.86*valleyLens.z);
 return vec4f(fogged(mix(col,vec3f(.052,.081,.099),haze),p),1.);
 }
 // Below the concrete deck use practicals and a fixed wash from the ocean windows.
 if(u32(camera.space)==7u && s.at.y<34.8 && s.at.y>26.9 && s.at.x > -6479. && s.at.x < -6408. && s.at.z>715. && s.at.z<764.){
 let ocean=smoothstep(741.,761.,s.at.z)*max(0.,dot(s.normal,normalize(vec3f(-.25,.47,1.))));
 let fill=vec3f(.25,.32,.43)*(.81+.33*s.normal.y)+ocean*vec3f(.74,.69,.55);
 let gleam=pow(max(0.,reflect(normalize(s.at-camera.at),s.normal).y),12.);
 return vec4f(s.color*(fill+lamplight(s.at,s.normal))+s.emissive+vec3f(.055,.076,.09)*gleam*s.metalness,1.);
 }

 if(gizaSun()>0.){let q=s.at;let h=q.y-12.;let d=distance(camera.at,q);let p=abs(q.xz-vec2f(-5200.,6000.));let indoor=(1.-smoothstep(109.,115.,max(p.x,p.y)+max(0.,h-7.)*.84))*(1.-smoothstep(80.,120.,p.y));let fire=lamplight(q,s.normal)*(.9+.1*sin(camera.time*12.+q.z));let key=max(0.,dot(s.normal,normalize(vec3f(-.8,.54,.5))));let desert=s.color*(vec3f(.52,.38,.27)+key*vec3f(1.43,1.04,.67)+fire)+s.emissive;let localG=q-vec3f(-5200.,12.,6000.);let ref=vec3f(abs(localG.x),h,localG.z);let flame=vec3f(1.,.39,.086)*(.89+.11*sin(camera.time*7.+p.x*.4));let cast1=gLamp(ref,s.normal,vec3f(6.,1.9,-6.))+gLamp(ref,s.normal,vec3f(10.,4.6,-16.))+gLamp(ref,s.normal,vec3f(16.,4.,10.))+gLamp(ref,s.normal,vec3f(19.,5.,-6.));let statueLight=vec3f(.67,.78,.94)*(.13+.69*max(0.,dot(s.normal,normalize(vec3f(-.42,.8,.48)))))*smoothstep(4.,13.,h)*(1.-smoothstep(20.,35.,h));let hall=s.color*(vec3f(.024,.019,.024)+fire*.51+flame*cast1+statueLight*.44)+s.emissive+statueLight*.08;let c=mix(mix(desert,vec3f(1.4,.82,.39),1.-exp(-.00154*d)),hall+vec3f(.035,.018,.009)*smoothstep(4.,56.,d),indoor);return vec4f(mix(hazed(matteOf(s.color,q,s.normal)+s.emissive,q),c,gizaSun()),1.);}
 if(westernDusk()>0.){let q=s.at;let f=distance(camera.at,q);let haze=1.-exp(-f*(.00097+.0014*exp(-abs(q.y-25.)*.018))*(1.+.3*grained(q.xz*.00018+camera.time*.0003).x));let litV=s.color*(sunlight(q,s.normal)*vec3f(.45,.62,.94)+vec3f(.155,.22,.36)*(.8+.45*s.normal.y)+lamplight(q,s.normal))+s.emissive;return vec4f(mix(hazed(matteOf(s.color,q,s.normal)+s.emissive,q),mix(litV,vec3f(.196,.275,.398),haze),westernDusk()),1.);}
 if(u32(camera.space)==5u){
 let n=s.normal;let key=max(0.,dot(n,normalize(vec3f(-.7,.8,.9))));let fill=max(0.,dot(n,normalize(vec3f(.7,.05,.32))));let edge=pow(1.-clamp(dot(n,normalize(camera.at-s.at)),0.,1.),3.);
 return vec4f(s.color*(vec3f(.48,.55,.67)+vec3f(1.43,1.26,1.07)*key+vec3f(.27,.34,.44)*fill)+s.emissive+edge*mix(vec3f(.065,.13,.16),vec3f(.41,.23,.095),smoothstep(-.2,.6,n.x))*(.3+.7*smoothstep(-.32,.6,n.y)),1.);
 }
 let reach=distance(camera.at,s.at);var wear=0.;if(gwcBudget.x<.5||reach<gwcBudget.y){if(u32(camera.space)==7u){let uv=s.at.xz+s.at.y*vec2f(.376,.913);wear=((grained(uv*.012).r-.5)*.18+(grained(uv*.119).g-.5)*.12-.12*exp(-abs(s.at.y-.3)*1.95))*smoothstep(.28,.72,s.roughness);}else if(!hudsonSky()&&camera.space!=10.&&camera.space!=4.){wear=shoreWear(s.at)*.13+shoreWear(s.at*3.62)*.053;}}
 let aged=s.color*(vec3f(1.)+vec3f(.84,1.,1.11)*wear*s.roughness);
  var highlight=vec3f(0.);
  if(s.roughness<1.||s.metalness!=0.){highlight=specular(s.at,s.normal,s.roughness,mix(vec3f(.04),aged,s.metalness));}
  let key=sunlight(s.at,s.normal);let fill=ambient(s.at,s.normal);let lamps=lamplight(s.at,s.normal);
 if(camera.space==21.&&s.at.y>700.){return s.color*(.47+.6*max(0.,dot(s.normal,normalize(vec3f(.4,.67,.58)))))+highlight+s.emissive;}if(camera.space==21.){let f=distance(camera.at,s.at);let fog=mix(vec3f(.052,.033,.067),vec3f(.54,.046,.022),smoothstep(88.,610.,f));let air=.00144+(.0019+.0012*step(560.,s.at.x))*exp(-abs(s.at.y-6.)*.087);let shelter=(s.at.y<5.&&all(abs(s.at.xz-vec2f(300.,180.))<vec2f(42.)))||(s.at.y<15.&&all(abs(s.at.xz-vec2f(300.,180.))<vec2f(24.)))||(s.at.y<63.5&&all(abs(s.at.xz-vec2f(-780.,-660.))<vec2f(24.5,16.7)))||s.at.y<25.&&(all(abs(s.at.xz-vec2f(-780.,-700.))<vec2f(41.,36.))||distance(s.at.xz,vec2f(-780.,-660.))<20.||distance(s.at.xz,vec2f(-180.,-60.))<20.||distance(s.at.xz,vec2f(60.,180.))<20.||distance(s.at.xz,vec2f(900.,-420.))<20.);let tile=s.at.xz*1.43;let seed=hash(u32(i32(floor(tile.x))),u32(i32(floor(tile.y))));let age=fract(camera.time*2.1+seed.x);let ring=select(1.,0.,shelter)*(1.-smoothstep(.01,.039,abs(length(fract(tile)-(.24+.52*seed.yz))-.22*age)))*(1.-age)*step(.79,seed.w)*step(.92,s.normal.y)*(1.-smoothstep(8.,25.,f));let rgb=vec3f(.081,.13,.17)*ring+highlight*.83+aged*(key*vec3f(.31,.43,.72)+fill*.36+lamps+vec3f(.19,.24,.34))+s.emissive;let street=1.-smoothstep(12.,51.,s.at.y);let skyline=smoothstep(14.,95.,f);let redSide=pow(max(0.,dot(s.normal,normalize(vec3f(.92,.13,-.48)))),3.);let silhouette=vec3f(.005,.006,.015)+aged*(vec3f(.092,.085,.151)+vec3f(.44,.086,.031)*redSide)+s.emissive*vec3f(.54,.27,.126);let noir=mix(rgb*vec3f(.82,.69,.73)+.004,silhouette,skyline*(1.-.34*street));let grove=(1.-smoothstep(85.,185.,distance(camera.at.xz,vec2f(-780.,-660.))))*smoothstep(1.,5.,camera.at.y);let pool=exp(-.037*dot(s.at.xz-vec2f(-780.,-637.),s.at.xz-vec2f(-780.,-637.)))*exp(-.25*abs(s.at.y-38.));let roomPos=s.at-vec3f(-780.,38.,-660.);var roomTone=noir;
if(all(abs(roomPos.xz)<vec2f(22.1,14.36))&&roomPos.y>-.12&&roomPos.y<24.1){
 let paneDist=abs(abs(roomPos.x)-21.);let band=abs(fract((roomPos.z+roomPos.x*.46)*.24)-.5);let shaft=(1.-smoothstep(.12,.27,band))*exp(-paneDist*.22);
 let along=abs(roomPos.x-.32*(roomPos.z-14.));let fan=exp(-abs(along-7.)*.61)*exp(-abs(roomPos.z-14.)*.16);
 let cold=vec3f(.13,.27,.53)*(shaft+fan)*max(.15,s.normal.y);
 let warm=lamps*vec3f(.86,.72,.5);let stairs=vec3f(abs(roomPos.x)-7.,roomPos.y-3.,roomPos.z+3.);let glow=exp(-dot(stairs,stairs)*.039)+.52*exp(-dot(roomPos.xz,roomPos.xz)*.028);
 let furnished=smoothstep(3.,9.,abs(roomPos.x));let tint=vec3f(.118,.112,.156)+furnished*vec3f(.14,.095,.066)+warm+cold+vec3f(.46,.22,.08)*glow;
 roomTone=aged*tint+highlight*.12+s.emissive*.82+vec3f(.002,.002,.005);
}return vec4f(mix(roomTone+pool*vec3f(.23,.099,.038),mix(fog,vec3f(.036,.079,.18),grove),1.-exp(-f*(air+grove*.002))),1.);}
  if(profiledSky(camera.space)){return vec4f(printLight(Lit(aged,s.at,s.normal,s.roughness,s.metalness,s.emissive),key,fill,lamps,highlight),1.);}
  return vec4f(hazed(highlight+aged*(1.-s.metalness)*(key+fill+lamps)+s.emissive,s.at),1.);
}
fn matteOf(color: vec3f, at: vec3f, normal: vec3f) -> vec3f { let key=sunlight(at,normal);let fill=ambient(at,normal);let lamps=lamplight(at,normal);
 if(hudsonSky()){return color*(key*vec3f(1.12,1.035,.943)+lamps+fill*vec3f(.99,1.055,1.105));}
 return color*(key+lamps+fill); }
fn fog(at:vec3f)->vec4f{if(camera.space==22.){return vec4f(0.);}
 if(camera.space==68.){return vec4f(.73,.86,.98,.0022);}if(camera.space==66.){return vec4f(.67,.9,1.1,.00084);}
 if(camera.space==15.){
  let w=spyWeather.land;let drift=grained((at.xz+camera.time*vec2f(1.95,.74))*.00016).x;
  let shelf=1.-smoothstep(28.,126.,at.y-47.*drift);
  let snow=1.-smoothstep(42.,154.,abs(at.y-138.-62.*drift));
  let density=.000031+shelf*(.00098*w.x+.00076*w.z+.00047*w.w)+snow*.00082*w.y;
  return vec4f(spyAir(),density*(.89+.86*drift));
 }
 if(camera.space==4.){let across=at.xz-sunDirection().xz*at.y/sunDirection().y;let drift=.5+.5*sin(.51*across.x+.216*across.y+camera.time*.24);return vec4f(.98,.742,.36,.00145*drift*drift*(1.-smoothstep(7.,36.,at.y)));}
 if(camera.space==11.){return vec4f(.66,.751,.94,.00128*(1.-.75*winterDay())*(1.-smoothstep(6.,22.,at.y)));}
 if(camera.space==14.){return vec4f(.43,.69,.91,.00024);}if(camera.space==13.){let mist=.0022*(1.-smoothstep(6.,28.,at.y));return vec4f(vec3f(.43,.54,.58),mist);}
 if(u32(camera.space)==9u){// Advect the banks in world space, with finer curls lifted off the lake.
 // Broad stationary banks beyond the near field. No moving, narrow
 // density peaks for the coarser fog cells to resample at the horizon.
 let h=at.y+1.34;
 let q=at.xz;
 let nearBank=1.-smoothstep(22.,78.,distance(camera.at,at));
 let drift=nearBank*sin(camera.time*.098+q.x*.083+q.y*.059);
 let banks=.5+.21*sin(q.x*.031+q.y*.024+drift*.37)+.15*cos(q.y*.049-q.x*.016)+.1*drift;
 let low=exp(-.078*h*h);
 let density=(.00014+.00026*banks)*exp(-.009*h*h)+low*(.00055+.00135*banks+.00046*drift);
 let baseCamp=2.2+max(0.,(-at.z-700.)*.135);
 let thread=exp(-1.25*pow(abs(at.y-baseCamp-.45-.36*drift),2.));
 return vec4f(vec3f(.33,.48,.67),density*1.53+thread*(.002+.006*banks));
 }let bank9=1.-smoothstep(1.,25.,at.y);
 if(hudsonSky()){return vec4f(mix(vec3f(.49,.71,1.),vec3f(.196,.275,.398),westernDusk()),.000009+.000014*bank9);}
 return vec4f(.74,.84,.95,select(0.,.000006+.000041*bank9,u32(camera.space)==1u));
}
fn hazed(color: vec3f, at: vec3f) -> vec3f {
  let way = at - camera.at; let far = length(way); let to = max(dot(way / max(far, .001), sunDirection()), 0.);
  if(u32(camera.space)==9u){
    // Night air: keep the same extinction without scattering Amity daylight onto distant silhouettes.
    let veil=lakeVeil(far);
    return fogged(mix(color,vec3f(.022,.046,.082)+vec3f(.11,.185,.28)*winterUniform.y,veil),at);
  }
  if(hudsonSky()){
    let skyline=mix(vec3f(.32,.55,.84),vec3f(1.,.84,.63),pow(to,12.));
    let d=max(far-82.,0.);
    return fogged(mix(color+vec3f(.59,.015,.024)*exp(-abs(hexDist50(at))*.077),skyline,1.-exp(-d*(.00025+.00033*smoothstep(110.,570.,d)))),at);
  }
  return fogged(mix(color, mix(airFar, airWarm, exp(-(1. - to) / .02)), 1. - exp(-airThick * .49 * far)),at);
}
fn pbr(color: vec3f, at: vec3f, normal: vec3f, roughness: f32, metalness: f32, emissive: vec3f) -> vec3f { return lit(Lit(color, at, normal, roughness, metalness, emissive)).rgb; }
${profile.grade}
var<uniform> valleyLens:vec4f;
fn valleyShop(p:vec3f,center:vec2f)->f32{
 let q=abs(p.xz-center)-vec2f(10.1,6.88);return (1.-smoothstep(-.18,.22,max(q.x,q.y)))*(1.-smoothstep(7.9,8.1,p.y));
}
fn valleyPrint(rgb:vec3f)->vec3f{
 let shop=valleyLens.z;let l=dot(rgb,vec3f(.2126,.7152,.0722));let red=smoothstep(.025,.21,rgb.r-max(rgb.g,rgb.b)*2.7);
 let hot=smoothstep(.18,.92,l)*smoothstep(.0,.25,rgb.r-rgb.b);
 let sat=mix(.69,.93,hot)*(1.-.20*shop)+.30*red;
 let low=(1.-smoothstep(.045,.39,l))*(1.-shop)*(1.-red);
 let x=max(vec3f(0.),mix(vec3f(l),rgb,sat)*mix(1.,exp2(-.35),1.-shop)*mix(vec3f(1.),vec3f(.76,.95,.96),low)*mix(vec3f(1.),vec3f(1.1,.99,.85),hot*(1.-shop)));
 let raw=x*(2.51*x+.03)/(x*(2.43*x+.59)+.14);let a=mix(raw,vec3f(dot(raw,vec3f(.21,.72,.07))),.42*smoothstep(.95,3.,l)*(1.-red));
 return a+vec3f(.0028,.0057,.0062)*(1.-smoothstep(.0,.22,l));
}
fn valleyGlass(src:vec3f,uv:vec2f)->vec3f{
 let d=depth(uv);let delta=uv-.5;let r=dot(delta,delta);let px=1./camera.resolution;let focus=valleyLens.x;
 let far=smoothstep(58.-focus*34.,143.-focus*80.,d)*smoothstep(.03,.28,.84-uv.y);
 var out=src;
 if(gwcBudget.x>1.5){return out*(1.-.23*smoothstep(.055,.48,r));}
 if(gwcBudget.x<.5&&far>.01){let h=px*(1.17+2.1*focus);var sum=vec3f(0.);var weight=0.;for(var i=0;i<6;i++){let a=f32(i)*1.0472;let t=uv+h*vec2f(cos(a),sin(a));let k=smoothstep(20.,50.,depth(colliderUV(t)));sum+=max(colliderTap(t).rgb,vec3f(0.))*k;weight+=k;}out=mix(out,valleyPrint(sum/max(.001,weight)),far*(.31+.35*focus));}
 let shift=delta*px*(.55+valleyLens.y*5.)*(r*2.5+.09);let red=valleyPrint(colliderTap(uv+shift).rgb);let blue=valleyPrint(colliderTap(uv-shift).rgb);out+=clamp(vec3f(red.r-out.r,0.,blue.b-out.b),vec3f(-.14),vec3f(.14))*(.21+.33*valleyLens.y)*smoothstep(.04,.32,r);
 let noise=hash(u32(uv.x*camera.resolution.x)+u32(camera.time*24.)*317u,u32(uv.y*camera.resolution.y));let grain=(noise.x+noise.y-1.)*.0021*(1.-smoothstep(.04,.51,out.g));
 return max(vec3f(0.),out*(1.-.23*smoothstep(.055,.48,r))+grain);
}

fn oxPrint(c:vec3f)->vec3f{let x=max(vec3f(0.),c)*vec3f(.77,.746,.722);let a=x*(2.51*x+.03)/(x*(2.43*x+.59)+.14);let l=dot(a,vec3f(.23,.65,.12));let color=mix(vec3f(l),a,1.055);let toe=vec3f(.018,.009,.005)*(1.-l)*(1.-l);let mid=vec3f(.041,.012,-.026)*l*(1.-l);return max(vec3f(0.),toe+mid+color*vec3f(1.,.988,.961));}
fn tonemap(c:vec3f)->vec3f{if(camera.space==22.){return oxPrint(c);}if(camera.space==12.&&oaxFilm.x>0.){return mix(printCurve(c),oxPrint(c),oaxFilm.x);}if(camera.space==15.){return spyPrint(c);}if(camera.space==12.&&spyWeather.air.z>.001){return mix(printCurve(c),spyPrint(c),spyWeather.air.z);}if(camera.space==14.){let a=max(c,vec3f(0.))*vec3f(.87,.81,.76);return vec3f(.009,.021,.039)+.96*a*(2.51*a+.03)/(a*(2.43*a+.59)+.14);}if(profiledSky(camera.space)){return negative(c);}if(camera.space==13.){return valleyPrint(c);}let x=max(c,vec3f(0.));return (x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);}
fn bloom(c:vec3f)->vec3f{if(camera.space==15.){return min(vec3f(6.),max(vec3f(0.),c-1.54))*vec3f(.114,.094,.093);}if(camera.space==14.){return .15*max(vec3f(0.),c-1.28);}if(profiledSky(camera.space)){return stockBloom(c);}if(camera.space==13.){let h=max(c-.7,vec3f(0.));return h*vec3f(.183,.146,.117)+vec3f(.037,.009,.003)*max(h.g,h.r);}return .14*max(c-.85,vec3f(0.));}
fn exposure(luminance:f32)->f32{return .92;}
fn colliderUV(q:vec2f)->vec2f{let pad=.5/max(camera.resolution,vec2f(1.));return clamp(q,pad,1.-pad);}
fn colliderTap(q:vec2f)->vec4f{return scene(colliderUV(q));}
fn post(pixelMoon:vec3f,uv:vec2f)->vec3f{
 if(camera.space==22.){let p=uv-.5;let D=depth(uv);let px=1./camera.resolution;let grain=hash(u32(uv.x*camera.resolution.x),u32(uv.y*camera.resolution.y)+u32(camera.time*24.)*4567u).x-.5;var col=pixelMoon;let blur=smoothstep(128.,380.,D);if(camera.detail>.42){let a=vec2f(1.,sin(uv.y*238.+camera.time*4.9)*1.31)*px;let q=.25*(scene(uv+a*2.).rgb+scene(uv-a*2.).rgb+scene(uv+px*vec2f(0.,2.)).rgb+scene(uv-px*vec2f(0.,2.)).rgb);col=mix(col,q,.31*blur);col+=vec3f(.18,.083,.03)*max(0.,q.r-.82);}if(camera.at.y< -.18){col=mix(col,vec3f(.009,.31,.365),.25+.75*smoothstep(0.,29.,D));}return max(vec3f(0.),col*(1.-.124*dot(p,p))+.014*grain);}

 if(camera.space==66.||camera.space==68.){let l=dot(pixelMoon,vec3f(.25,.65,.1));var film=mix(vec3f(l),pixelMoon,1.14);if(camera.at.y< -0.12){let d=min(45.,depth(uv));let ca=uv.x+.38*uv.y+camera.time*.021;let beams=pow(.5+.5*cos(47.*ca+sin(29.*ca)*2.3),4.);film+=vec3f(.09,.25,.24)*beams*smoothstep(2.,30.,d)*(1.-uv.y);}return max(vec3f(0.),film);}
 if(camera.space==21.){let h=camera.at;var col=pixelMoon;let range=depth(uv);let px=1./camera.resolution;
if(camera.detail>.65){for(var j=0;j<4;j++){let delta=vec2f(cos(f32(j)*1.571),sin(f32(j)*1.571))*px;let c1=colliderTap(uv+delta*4.).rgb;col+=max(vec3f(0.),c1-.63)*.041;if(range>260.){col=mix(col,colliderTap(uv+delta*1.6).rgb,.13);}}}
let ray=normalize(camera.forward+tan(camera.fov*.5)*(camera.up*(1.-2.*uv.y)+camera.right*(2.*uv.x-1.)*camera.resolution.x/camera.resolution.y));let hit=h+ray*range;
let orbit=smoothstep(650.,1190.,h.y);let distant=range<=0.||range>min(1900.,h.y*.71+400.);
if(distant){let q=ray.xy*241./(.5+abs(ray.z));let star=hash(u32(i32(floor(q.x))),u32(i32(floor(q.y))));let neb=grained(ray.xy*5.+ray.z*3.).x;var voidSky=vec3f(.004,.008,.026)+vec3f(.063,.028,.106)*pow(abs(neb),3.)+step(.978,star.z)*(1.-smoothstep(.01,.29,length(fract(q)-star.xy)))*vec3f(.84,1.,1.32);
let edge=ray.y+.21+.00014*(h.y-650.);let earth=vec3f(.016,.08,.17)+vec3f(.25,.34,.43)*smoothstep(.2,.8,grained(ray.xz*11.).x+grained(ray.xz*43.).y*.44);voidSky=mix(earth,voidSky,smoothstep(-.016,.012,edge))+vec3f(.11,.49,1.2)*exp(-abs(edge)*41.);
col=mix(col,voidSky,orbit);if(h.y>=1200.&&h.y<2240.){let axis=normalize(vec3f(0.,1.,-.36-smoothstep(1450.,2200.,h.y)*2.));let rad=112./max(220.,2440.-h.y);let r=distance(ray,axis)/rad;let land=grained(ray.xy*13./rad).x+.46*grained(ray.xy*34./rad).y;let planet=mix(vec3f(.035,.29,.39),vec3f(.16,.64,.18),smoothstep(.1,.23,land))*(1.-.63*r)+vec3f(.46,.88,.7)*smoothstep(.86,1.,r);col=mix(col,planet,smoothstep(1200.,1350.,h.y)*(1.-smoothstep(.98,1.,r)))+vec3f(.06,.59,.29)*exp(-abs(r-1.)*5.)*(.22+orbit)*smoothstep(1200.,1350.,h.y);}else if(h.y>=2240.){col+=vec3f(.02,.28,.21)*exp(-abs(ray.y)*3.);}}
if(h.y>650.&&h.y<1200.){var mist=0.;for(var i=1;i<=6;i++){let p=h+ray*f32(i)*11.;mist+=max(0.,.4+grained(p.xz*.013+p.y*.004).x*.69)*exp(-abs(p.y-894.)*.012);}col=mix(col,vec3f(.29,.37,.56),1.-exp(-mist*.62));}
if(abs(hit.y-6.04)<.08&&range<100.&&ray.y<0.){let pool=smoothstep(-.15,.21,grained(hit.xz*.057).x);let ref=colliderTap(uv-vec2f(0.,.15+.035*grained(hit.xz*.45).y)).rgb;col+=pool*(.11*ref+.39*max(vec3f(0.),ref-.25));}
let x=col*vec3f(.96,.991,1.03);return (x*(2.51*x+.03))/(x*(2.43*x+.59)+.14)*(1.-.54*dot(uv-.5,uv-.5))+.006;}
 if(camera.space==41.||camera.space==42.||camera.space>=23.&&camera.space<=24.){let road=camera.space==42.;let streak=fract((uv.x+.08*uv.y)*162.);let drops=fract(uv.y*7.-camera.time*6.+sin(floor((uv.x+.08*uv.y)*162.)*38.));let rain=select(0.,.088,road&&streak<.15&&drops<.21);return pixelMoon*(1.-.78*dot(uv-.5,uv-.5))+rain;}

 if(camera.space==20.){
  let d=depth(uv);let fogSea=1.-exp(-.127*select(120.,d,d>0.));
  let wet=mix(pixelMoon*vec3f(.39,.85,.89),vec3f(.004,.135,.159),fogSea);
  return mix(pixelMoon,wet,smoothstep(.09,.54,-camera.at.y))*(1.-.29*dot(uv-.5,uv-.5));
 }
 if(camera.space==15.){return spyLens(pixelMoon,uv);}if(camera.space==14.){let p=uv-.5;return mix(vec3f(dot(pixelMoon,vec3f(.24,.64,.12))),pixelMoon,1.09)*(1.-.13*dot(p,p));}if(camera.space==13.){return valleyGlass(pixelMoon,uv);}var c=pixelMoon*mix(vec3f(1.),vec3f(1.15,1.03,.89),sunsetCA());if(camera.space==7.){let iceX=(1.-smoothstep(240.,1050.,distance(camera.at.xz,vec2f(-5000.,-1510.))))*smoothstep(96.,104.,camera.at.y+5.);c=mix(c,c*vec3f(.83,.94,1.09),iceX);c=mix(c,vec3f(.54,.66,.78),iceX*.69*(1.-exp(-depth(uv)*.005)));}if(gizaSun()>0.){let a=grained(uv*vec2f(.53,1.5)+vec2f(camera.time*.04,camera.time*.23));let b=grained(uv*3.+vec2f(camera.time*.13,.03*camera.time));let e=gizaSun()*smoothstep(55.,160.,depth(uv));c=mix(c,colliderTap(uv+vec2f(.0014*a.x,.001*a.y)).rgb,e*.29)+vec3f(.43,.29,.095)*smoothstep(.88,1.,b.x)*gizaSun();}
 if(camera.space==5. && prismPulses_count()>0u){
 let pulse=prismPulses_k(0u);let t=spectrum_phase(pulse);let h=spectrum_height(pulse);
 let r=(uv-.5)*vec2f(camera.resolution.x/camera.resolution.y,-1.)*2.*tan(camera.fov*.5);
 let ray=normalize(camera.forward+camera.right*r.x+camera.up*r.y);
 let p=camera.at+ray*depth(uv)-vec3f(0.,60.,0.);
 let rad=length(p.xz);let ink=spectrum_ink(pulse)>.5;
 if(p.y<=.003 && p.y> -.22 && rad<1.07){
 let halo=smoothstep(.62,.71,rad);let dots=step(.36,cos(p.x*272.)*cos(p.z*272.));
 let sheen=select(.76+.18*cos(rad*1090.)+.2*cos(atan2(p.x,p.z)*6.-camera.time),.44+.65*dots,ink);
 c=vec3f(.46,.77,1.13)*dot(c,vec3f(.4,.49,.11))*sheen+halo*vec3f(.03,.11,.19)*sheen;
 }
 if(t<1.){
 let plane=h*(1.12-1.24*t);let v=camera.at+ray*(-camera.at.z/ray.z)-vec3f(0.,60.,0.);
 let d=select(v.y,p.y,rad<.78*h && abs(p.y-h*.5)<.56*h)/h-plane/h;
 let mask=(1.-smoothstep(.26,.55,abs(v.x)/h))*smoothstep(0.,.11,min(t,1.-t));
 let a=mask*exp(-abs(d)*16.);let off=vec2f(.009,.006)*a;
 let split=vec3f(colliderTap(uv+off).r,colliderTap(uv-off*.5).g,colliderTap(uv-off).b);
 c=mix(c,split,a)+a*mix(vec3f(.48,.1,1.),vec3f(.04,.73,1.),smoothstep(-.04,.04,d))+vec3f(2.4)*mask*exp(-abs(d)*198.);
 }}
 if(camera.space==11. && citrusMarks_count()>0u){let o=citrusMarks_k(0u);let r=(uv-.5)*vec2f(camera.resolution.x/camera.resolution.y,-1.)*2.*tan(camera.fov*.5);let w=camera.at+normalize(camera.forward+camera.right*r.x+camera.up*r.y)*depth(uv)-vec3f(at_x(o),at_y(o),at_z(o));let u=rotate(vec3f(1.,0.,0.),o);let v=vec3f(dot(w,u),w.y,dot(w,vec3f(-u.z,0.,u.x)))/size_y(o);if(v.y> -.445&&v.y<.5&&length(v.xz)<.244){let a=grained(v.xy*4.+v.z*2.).x+.28*grained(v.xy*17.).x;let orange=vec3f(1.5,.34,.008)*(.92+dot(c,vec3f(.3,.5,.2)));c=mix(c,orange,zest(o)*(.31+.67*smoothstep(.33,.64,a)));}}
 if(lunarGod_count()>0u){let god=lunarGod_k(0u);let epoch=lunarGod(god);let dark=smoothstep(0.,.44,epoch)*(1.-smoothstep(2.15,2.85,epoch));let r2=uv-.5;let farD=smoothstep(9.,38.,depth(uv));let lightness=dot(c,vec3f(.23,.68,.09));let dusk=mix(c,vec3f(lightness),.58)*mix(vec3f(.55,.76,.99),vec3f(.044,.089,.206),farD);c=mix(c,dusk,dark*min(1.,.84+dot(r2,r2)*1.7));}
 if(u32(camera.space)==10u){
   let visitor=eye_own(camera.thing);
   let ride=voyage_seat(visitor);
   let anchor=select(vec2f(at_x(visitor),at_z(visitor)),vec2f(at_x(ride),at_z(ride)),has(ride));
   let endCenter=vec2f(210.,167.);
   let endRange=distance(anchor,endCenter);
   if(endRange<72.){
     let dEnd=depth(uv);
     let screenEnd=(uv-.5)*vec2f(camera.resolution.x/camera.resolution.y,-1.)*2.*tan(camera.fov*.5);
     let hitEnd=camera.at+normalize(camera.forward+camera.right*screenEnd.x+camera.up*screenEnd.y)*dEnd;
     if(!(dEnd>0. && hitEnd.y>0. && distance(hitEnd.xz,endCenter)<36.)){
       // Distant horizon goes first. Keep the flyer and nearby objects in view.
       let farEnd=select(smoothstep(9.,85.,dEnd),1.,!(dEnd>0.));
       let fadeEnd=1.-smoothstep(36.,56.+16.*farEnd,endRange);
       let twilight=mix(c,vec3f(.075,.026,.155)*(.38+dot(c,vec3f(.25,.6,.15))),smoothstep(0.,.78,fadeEnd));
       let keepNear=select(1.-smoothstep(5.,10.,dEnd),0.,!(dEnd>0.));
       return mix(twilight*(1.-smoothstep(.14,1.,fadeEnd)),c,keepNear);
     }
   }
 }
 if(u32(camera.space)==9u&&camera.at.y< -1.55){
 let raw9=depth(uv);let dist9=select(4000.,min(raw9,4000.),raw9>0.);
 let deep9=smoothstep(2.,32.,-camera.at.y);
 let lens9=(uv-.5)*vec2f(camera.resolution.x/camera.resolution.y,-1.)*2.*tan(camera.fov*.5);
 let ray9=normalize(camera.forward+camera.right*lens9.x+camera.up*lens9.y);
 let lift9=max(0.,ray9.y);
 let bed9=camera.at+ray9*dist9;
 // Looking out of the water sees only diffuse surface glow, never a far bank or sky cutout.
 let surface9=smoothstep(-2.25,-1.53,bed9.y)*smoothstep(0.,.05,ray9.y);
 let fog9=max(surface9,mix(1.-exp(-.088*max(0.,dist9-2.)),1.,smoothstep(12.,27.,dist9)));
 let sea9=mix(vec3f(.0013,.0065,.0048),vec3f(.006,.028,.019),lift9)*mix(1.65,.72,deep9);
 let near9=sqrt(max(c,vec3f(0.)))*vec3f(.123,.295,.185)*mix(1.32,.79,deep9)+vec3f(.00045,.0016,.001);
 // The deep silt has no reflective surface film. Sample its diffuse wash in lake coordinates.
 let sand9=bed9.xz;
 let grain9=grained(sand9*.019).x;
 let patch9=.5+.25*sin(dot(sand9,vec2f(.61,.77))+grain9)+.25*cos(sand9.y*.91-sand9.x*.3);
 let silt9=vec3f(.0022,.009,.0064)*(.58+.55*patch9+.26*grain9);
 let deepBed9=1.-smoothstep(.012,.055,abs(bed9.y+38.));
 return mix(c,mix(mix(near9,silt9,deepBed9),sea9,fog9),smoothstep(1.55,3.6,-camera.at.y));}
 if(camera.space==2.){let r=uv-.5;return c*(1.-dot(r,r)*.41);}
 if(camera.space==4.||camera.space==10.){return c;}
 if(camera.space==7.){return sitcom50(stockGlass(c,uv),uv);}
 if(camera.space==9.||camera.space==11.||camera.space==1.){return stockGlass(c,uv);}
 return c;}
`;