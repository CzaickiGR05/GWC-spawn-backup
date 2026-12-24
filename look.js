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
fn environment(direction: vec3f) -> vec3f {if(camera.space==13.){return mix(vec3f(.012,.031,.058),vec3f(.091,.124,.129),exp(-abs(direction.y)*7.));}if(camera.space==11.){return wintersky(direction);}if(u32(camera.space)==9u){return vec3f(.038,.065,.098);}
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
 let storm=mix(clear,banks,smoothstep(.035,.154,d));
 var disc=vec3f(0.);
 if(d<.052){
  let uv=(ray.xy-moon.xy)*.54+vec2f(.31,.74);
  let maria=grained(uv).r*.64+grained(uv*3.).g*.24+grained(uv*11.).x*.12;
  disc=vec3f(1.,.93,.77)*(1.65+2.8*maria)*(1.-smoothstep(.046,.049,d));
 }
 return mix(vec3f(.022,.046,.082),storm,smoothstep(.045,.15,ray.y))+disc;
}
fn sky(direction: vec3f) -> vec3f {if(camera.space==13.){return mix(vec3f(.012,.031,.058),vec3f(.091,.124,.129),exp(-abs(direction.y)*7.));}if(camera.space==11.){return wintersky(direction);}if(u32(camera.space)==9u){return crystalSky(direction);}let day=mix(marvelDay(direction),mix(vec3f(1.42,.89,.47),vec3f(.09,.38,.84),smoothstep(-.02,.44,direction.y))+vec3f(2.,1.23,.5)*exp(-7.*distance(direction,normalize(vec3f(-.6,.26,.8)))),sunsetCA());if(gizaSun()>0.){let m=distance(direction,normalize(vec3f(-.76,.32,-.61)));return mix(day,mix(vec3f(1.6,.88,.38),vec3f(.15,.41,.68),smoothstep(-.04,.58,direction.y))+vec3f(1.,.58,.21)*(exp(-m*6.)+4.*(1.-smoothstep(.035,.039,m))),gizaSun());}if(westernDusk()==0.){return day;}return mix(day,marvelNight(direction),westernDusk());}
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
 let edge=select(.795,.61,firstHour())+.34*pow(abs(h-.33),1.4)+.3*(1.-smoothstep(0.,.19,h));
 let density=.006*smoothstep(edge,edge+.125,n)*(1.-smoothstep(.74,1.,h));
 return vec4f(mix(vec3f(.76,.81,.89),vec3f(1.,.965,.93),h),density);
}
fn wisped(light:vec3f,direction:vec3f,off:f32)->vec3f{return mix(light,clouded(light,direction),select(.46,.974,hudsonSky()));}
struct Lit { color: vec3f, at: vec3f, normal: vec3f, roughness: f32, metalness: f32, emissive: vec3f }
// Offshore: wind combs the shorter waves across the longer Atlantic swell.
var<storage,read> orcaWash:array<f32>;
fn water(w:Water)->vec4f{
 if(u32(camera.space)==10u && camera.at.y> -1.35){
 let grid=floor(w.at.xz*8.);
 let wave=sin(grid.x*.19+floor(camera.time*6.)*.33+sin(grid.y*.13))+cos(grid.y*.39+grid.x*.06);
 let sea=mix(vec3f(.023,.135,.428),vec3f(.065,.31,.63),.32+.125*wave);
 let mist=smoothstep(110.,570.,distance(camera.at,w.at));
 return vec4f(mix(sea,vec3f(.44,.62,.85),mist)*.83,.83);
 }
 let surface=waveFinish(w);
 if(u32(camera.space)==1u && camera.at.y>0.){
   let offshore=smoothstep(580.,1010.,distance(w.at.xz,vec2f(140.,90.)));
   let distant=distance(camera.at,w.at);
   let horizon=mix(vec3f(.16,.33,.43),skyFoot,1.-exp(-.00086*max(0.,distant-350.)));
   return mix(surface,vec4f(horizon,1.),offshore);
 }
 if(u32(camera.space)!=9u){return surface;}
 let far=distance(camera.at,w.at);
 let veil=lakeVeil(far)*smoothstep(2.,22.,far);
 return vec4f(mix(surface.rgb,vec3f(.022,.046,.082)*surface.a,veil),surface.a);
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
 let base=waterPlain(w);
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
 let deepBlue=mix(vec3f(.009,.048,.091),vec3f(.023,.124,.156),.5+drift.y);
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
fn lit(s: Lit) -> vec4f {
 if(camera.space==13.){
 let p=s.at;let N=s.normal;let D=distance(p,camera.at);let view=normalize(camera.at-p);let green=valleyShop(p,vec2f(-77.,-32.));let records=valleyShop(p,vec2f(-165.,-54.));
 let lights=lamplight(p,N);let edge=pow(1.-saturate(dot(N,view)),3.)*(1.-smoothstep(5.,13.,D));
 let skyFill=mix(vec3f(.026,.038,.041),vec3f(.118,.17,.19),N.y*.5+.5);
 let ambient=s.color*(1.-s.metalness)*(skyFill+lights*.96);let spec=specular(p,N,max(.045,s.roughness),mix(vec3f(.04),s.color,s.metalness));
 var col=ambient*.79+spec+s.color*(vec3f(.019,.023,.031)+lights*.09)+vec3f(.059,.104,.13)*edge;
 let glint=pow(saturate(dot(N,normalize(view+vec3f(.24,.38,.1)))),105.)*(1.-smoothstep(.21,.43,s.roughness))*(1.-smoothstep(3.,6.,D));col+=vec3f(.68,.81,.88)*glint;
 let leafy=smoothstep(.0,.09,s.color.g-max(s.color.r,s.color.b));let fill=green*vec3f(.63,.56+leafy*.47,.39)+records*vec3f(.47,.56,.59);
 col=mix(col,s.color*(fill*(.72+.26*N.y)+lights*.23)+spec*.56,max(green,records))+s.emissive;
 if(abs(p.x+195.)<5.36&&abs(p.z-100.)<4.92&&p.y>=4.49&&p.y<7.65){let lampPos=select(select(vec3f(-199.78,6.11,101.66),vec3f(-191.48,6.42,98.52),p.x> -194.),vec3f(-199.61,5.84,96.48),p.z<100.59&&p.x< -195.);let warmth=.43+.7/(1.+distance(p,lampPos));col=s.color*(vec3f(1.,.7,.45)*warmth*(.83+.2*N.y)+min(lights,vec3f(1.3))*.35)+spec*.4+s.emissive;}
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
 if(u32(camera.space)==4u){let rim=pow(1.-clamp(dot(s.normal,normalize(camera.at-s.at)),0.,1.),3.);return vec4f(mix(matteOf(s.color,s.at,s.normal)*vec3f(.86,.85,.83)+s.emissive+rim*vec3f(.12,.08,.06),vec3f(.49,.41,.84),smoothstep(50.,230.,distance(s.at,camera.at))*.74),1.);}
 var wear=0.;if(u32(camera.space)==7u){let uv=s.at.xz+s.at.y*vec2f(.376,.913);wear=((grained(uv*.012).r-.5)*.18+(grained(uv*.119).g-.5)*.12-.12*exp(-abs(s.at.y-.3)*1.95))*smoothstep(.28,.72,s.roughness);}else if(!hudsonSky()){wear=shoreWear(s.at)*.13+shoreWear(s.at*3.62)*.053;}
 let aged=s.color*(vec3f(1.)+vec3f(.84,1.,1.11)*wear*s.roughness);
  // glints and the sky in it, asked ahead of its matte light: none, all rough, no metal
  if (s.roughness < 1. || s.metalness != 0.) { return vec4f(hazed(specular(s.at, s.normal, s.roughness, mix(vec3f(.04), aged, s.metalness)) + matteOf(aged * (1. - s.metalness), s.at, s.normal) + s.emissive, s.at), 1.); }
  return vec4f(hazed(matteOf(aged, s.at, s.normal) + s.emissive, s.at), 1.);
}
fn matteOf(color: vec3f, at: vec3f, normal: vec3f) -> vec3f { let key=sunlight(at,normal);let fill=ambient(at,normal);let lamps=lamplight(at,normal);
 if(hudsonSky()){return color*(key*vec3f(1.12,1.035,.943)+lamps+fill*vec3f(.99,1.055,1.105));}
 return color*(key+lamps+fill); }
fn fog(at:vec3f)->vec4f{
 if(camera.space==13.){let mist=.0022*(1.-smoothstep(6.,28.,at.y));return vec4f(vec3f(.43,.54,.58),mist);}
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
 return vec4f(vec3f(.31,.44,.59),density);
 }let bank9=1.-smoothstep(1.,25.,at.y);
 if(hudsonSky()){return vec4f(mix(vec3f(.49,.71,1.),vec3f(.196,.275,.398),westernDusk()),.000009+.000014*bank9);}
 return vec4f(.74,.84,.95,select(0.,.000006+.000041*bank9,u32(camera.space)==1u));
}
fn hazed(color: vec3f, at: vec3f) -> vec3f {
  let way = at - camera.at; let far = length(way); let to = max(dot(way / max(far, .001), sunDirection()), 0.);
  if(u32(camera.space)==9u){
    // Night air: keep the same extinction without scattering Amity daylight onto distant silhouettes.
    let veil=lakeVeil(far);
    return fogged(mix(color,vec3f(.022,.046,.082),veil),at);
  }
  if(hudsonSky()){
    let skyline=mix(vec3f(.32,.55,.84),vec3f(1.,.84,.63),pow(to,12.));
    let d=max(far-42.,0.);
    return fogged(mix(color+vec3f(.59,.015,.024)*exp(-abs(hexDist50(at))*.077),skyline,1.-exp(-d*(.00032+.00036*smoothstep(110.,570.,d)))),at);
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
 if(far>.01){let h=px*(1.17+2.1*focus);var sum=vec3f(0.);var weight=0.;for(var i=0;i<6;i++){let a=f32(i)*1.0472;let t=uv+h*vec2f(cos(a),sin(a));let k=smoothstep(20.,50.,depth(t));sum+=max(scene(t).rgb,vec3f(0.))*k;weight+=k;}out=mix(out,valleyPrint(sum/max(.001,weight)),far*(.31+.35*focus));}
 let shift=delta*px*(.55+valleyLens.y*5.)*(r*2.5+.09);let red=valleyPrint(scene(uv+shift).rgb);let blue=valleyPrint(scene(uv-shift).rgb);out+=clamp(vec3f(red.r-out.r,0.,blue.b-out.b),vec3f(-.14),vec3f(.14))*(.21+.33*valleyLens.y)*smoothstep(.04,.32,r);
 let noise=hash(u32(uv.x*camera.resolution.x)+u32(camera.time*24.)*317u,u32(uv.y*camera.resolution.y));let grain=(noise.x+noise.y-1.)*.0021*(1.-smoothstep(.04,.51,out.g));
 return max(vec3f(0.),out*(1.-.23*smoothstep(.055,.48,r))+grain);
}

fn tonemap(c:vec3f)->vec3f{if(camera.space==13.){return valleyPrint(c);}let x=max(c,vec3f(0.));return (x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);}
fn bloom(c:vec3f)->vec3f{if(camera.space==13.){let h=max(c-.7,vec3f(0.));return h*vec3f(.183,.146,.117)+vec3f(.037,.009,.003)*max(h.g,h.r);}return .14*max(c-.85,vec3f(0.));}
fn exposure(luminance:f32)->f32{return .92;}
fn post(pixelMoon:vec3f,uv:vec2f)->vec3f{if(camera.space==13.){return valleyGlass(pixelMoon,uv);}var c=pixelMoon*mix(vec3f(1.),vec3f(1.15,1.03,.89),sunsetCA());if(camera.space==7.){let iceX=(1.-smoothstep(240.,1050.,distance(camera.at.xz,vec2f(-5000.,-1510.))))*smoothstep(96.,104.,camera.at.y+5.);c=mix(c,c*vec3f(.83,.94,1.09),iceX);c=mix(c,vec3f(.54,.66,.78),iceX*.69*(1.-exp(-depth(uv)*.005)));}if(gizaSun()>0.){let a=grained(uv*vec2f(.53,1.5)+vec2f(camera.time*.04,camera.time*.23));let b=grained(uv*3.+vec2f(camera.time*.13,.03*camera.time));let e=gizaSun()*smoothstep(55.,160.,depth(uv));c=mix(c,scene(uv+vec2f(.0014*a.x,.001*a.y)).rgb,e*.29)+vec3f(.43,.29,.095)*smoothstep(.88,1.,b.x)*gizaSun();}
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
 let split=vec3f(scene(uv+off).r,scene(uv-off*.5).g,scene(uv-off).b);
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
 let r=uv-.5;let vignette=1.-dot(r,r)*.41;if(u32(camera.space)==2u){return c*vignette;}if(u32(camera.space)==4u){let l=dot(c,vec3f(.23,.68,.09));let vivid=mix(vec3f(l),c,1.095);let glow=vec3f(.033,.018,.068)*(1.-smoothstep(.01,.48,l));return max(vec3f(0.),vivid*vec3f(1.01,.975,1.02)+glow+vec3f(.025,.009,.0)*smoothstep(.55,1.,l));}if(u32(camera.space)==7u){return sitcom50(c,uv);}if(u32(camera.space)!=1u){return c;}
 // Clean digital finish for Marvel. Skip both coastal film emulation and animated grain.
 if(hudsonSky()){
   let l=clamp(dot(c,vec3f(.2126,.7152,.0722)),0.,1.);
   let contrast=.17*l*(1.-l)*(2.*l-.67);
   let colorPop=mix(vec3f(l),c,1.+.125*smoothstep(.01,.29,l)*(1.-smoothstep(.66,.96,l)));
   let shadeNY=vec3f(.002,.006,.013)*(1.-smoothstep(.02,.35,l));
   let goldNY=vec3f(.022,.006,-.013)*smoothstep(.34,.8,l)*(1.-smoothstep(.82,1.,l));
   return max(vec3f(0.),colorPop+contrast+shadeNY+goldNY);
 }
 let stock=coastalPrint(c);let lightness=dot(stock,vec3f(.27,.63,.1));
 let tone=mix(vec3f(lightness),stock,.85)*vec3f(1.01,.972,.91);
 let shadows=vec3f(.001,.013,.022)*(1.-smoothstep(.02,.48,lightness));
 let daytime=max(vec3f(.0),tone*1.04-.022)+shadows;
 let graded=select(daytime,daytime*vec3f(1.07,.87,.8)+vec3f(.01,.012,.036),firstHour());
 let tick=floor(camera.time*24.);let px=uv*camera.resolution;
 let noise=grained((floor(px/1.55)+.5+vec2f(37.,59.)*tick)/128.);
 let grain35=noise.x+.46*grained((floor(px/2.8)+.5+vec2f(73.,19.)*tick)/128.).y;
 return max(vec3f(0.),graded*vignette+grain35*(.004+.024*sqrt(clamp(lightness,0.,1.))));}
`;
