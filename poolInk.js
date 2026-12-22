// Cut 13 onwards is pen and ink, including sidearms, eyes and equipment.
// Light in the studio follows the portrait camera; in the field it stays in the world.
export const printing=`
  if (tailor>=13. && tailor<=27.) {
    let nInk=normal;
    let vInk=normalize(camera.at-c.at);
    let kInk=normalize(select(vec3f(-.48,.78,.45),-.56*camera.right+.86*camera.up-.52*camera.forward,u32(camera.space)==5u || u32(camera.space)==3u));
    let lInk=dot(nInk,kInk);
    let edgeInk=abs(dot(nInk,vInk));
    let cutLight=.21+.70*smoothstep(-.01,.035,lInk)+.32*smoothstep(.57,.61,lInk);
    let contour=smoothstep(.215,.255,edgeInk);
    let darkInk=vec3f(.001,.0012,.004);
    let bonded=tailor==16. || tailor==18.;
    let hardSpec=dot(nInk,normalize(kInk+vInk));
    let gloss=select(.086,.32,bonded)+metalness*.33;
    let sheen=gloss*(.22*smoothstep(.87,.89,hardSpec)+.78*smoothstep(.968,.979,hardSpec));
    let cool=select(.038,.134,bonded)*(1.-smoothstep(.30,.35,edgeInk))*smoothstep(-.47,.12,lInk);
    var inks=c.color.rgb*cutLight+vec3f(.53,.73,1.)*cool+vec3f(.79,.88,1.)*sheen+c.emissive;
    if(tailor==14. && lInk<.28 && bone!=3.){
      let brush=sin((scaleMM.x+scaleMM.z*.71+scaleMM.y*.62)*.61);
      inks=mix(inks,darkInk,smoothstep(.43,.6,brush)*(1.-smoothstep(3.,8.,pixWidth))*.87);
    }
    if(tailor==25. && bone!=3. && c.color.r>.125){
      let refInk=reflect(-vInk,nInk);
      let horizon=refInk.y+.11*sin(4.*refInk.x);
      let skyInk=mix(vec3f(.058,.074,.115),vec3f(.55,.73,.97),smoothstep(-.21,.13,horizon));
      let windowInk=pow(max(0.,dot(refInk,normalize(vec3f(-.34,.23,.91)))),20.);
      inks=skyInk*(.22+.65*abs(horizon)) + vec3f(1.24)*windowInk+vec3f(.62,.76,.91)*(1.-smoothstep(.033,.092,abs(horizon-.22)))+.29*step(.88,lInk);
    }
    if(tailor==27.){inks=c.color.rgb*select(.34,1.1,lInk>.035)+c.emissive;}
    if(tailor==23.){inks+=c.emissive;}
    let painted=mix(darkInk,inks,contour)+select(vec3f(0.),.39*c.emissive,tailor==23.);
    return Painted_(painted*.058,c.at,nInk,.96,0.,painted,1.,true);
  }
`
export const writhe=`
  var restW=v.at;
  if (mercPart(k)==321. && v.color.a>.75 && v.color.a<.8) {
    let curl=restW.y*14.+restW.x*12.+restW.z*7.+camera.time*3.4;
    let grip=smoothstep(.205,.38,length(restW.xz)+max(0.,restW.y-.48));
    restW+=vec3f(.022*sin(curl),.030*cos(curl*.72),.029*sin(curl+.95))*grip;
  }
  c.at = afloat(toWorld(restW, k), k);`
