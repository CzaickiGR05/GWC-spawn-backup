import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,bounds=3,pointerEvents='none',surfaces={oak:'cdn/texture-oak.png.pbr.json'},shader=material(surfaces,{},0,{recolor:['oak']})
export function mesh(m,l,t){let k=t.huntGear;if(!k)return
 build(m,g=>{
 const iron='#3e454c',rubber='#191d24',steel='#bac1be',cream='#eee1bf',brass='#d59b44',red='#d92718',orange='#ff5311',wood='#864b32'
 const paint=c=>{let metal=c===iron||c===steel||c===brass;return g.surface(c===wood?'oak':null,.48).color(c).metalness(metal?.82:0).roughness(metal?.29:c===red?.32:.62)}
 const B=(c,x,y,z,w,h,d)=>paint(c).box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],Math.min(w,h,d,.04)*.23),L=(c,a,b,r,e=r)=>paint(c).cylinder(a,b,r,e,14),Z=(c,y,z,end,r,e)=>L(c,[0,y,z],[0,y,end],r,e),Y=(c,a,b,r,e)=>L(c,[0,a,0],[0,b,0],r,e),T=(c,pts,r)=>paint(c).tube(pts,r,9)
 if(k===1||k===2||k===7){let flare=k===1,harp=k===7
  L(flare?orange:wood,[0,.065,-.02],[0,-.087,.025],.033,.038);B(rubber,0,-.09,.025,.066,.015,.071)
  T(iron,[[0,.064,0],[0,-.014,-.023],[0,-.015,-.076],[0,.056,-.093]],.006);T(brass,[[0,.06,-.036],[0,.021,-.049],[0,.005,-.04]],.006)
  B(iron,0,.074,-.047,.069,.074,.204);B(steel,0,.116,-.069,.045,.014,.111)
  if(flare){Z(orange,.085,-.055,-.242,.046);Z(brass,.085,-.232,-.252,.047);Z(rubber,.085,-.25,-.254,.032);B(orange,0,.14,-.205,.011,.03,.023);return}
  B(wood,0,.055,.187,.063,.082,.278);B(wood,0,.029,.296,.058,.131,.098);B(rubber,0,.03,.348,.06,.136,.019)
  B(wood,0,.047,-.286,.069,.057,.344);Z(iron,.088,-.12,-.73,.024,.015);Z(rubber,.088,-.73,-.733,.009);B(iron,0,.105,-.68,.012,.047,.025)
  for(let z of [-.392,-.203])B(iron,0,.063,z,.076,.088,.019)
  if(harp){Z(steel,.127,.03,-.93,.009);Z(iron,.127,-.91,-1,.022,.001);T(steel,[[0,.17,-.82],[0,.127,-.938],[0,.082,-.82]],.008);L(brass,[-.06,.02,-.26],[.06,.02,-.26],.067);for(let j=-3;j<=3;j++)paint(cream).torus([j*.013,.02,-.26],[1,0,0],.069,.007,20)}
  return
 }
 if(k===3){Y(red,-.48,-.117,.111);Y(red,-.12,-.074,.111,.045);Y(iron,-.074,.027,.036);Y(rubber,-.489,-.46,.115);Y(cream,-.369,-.215,.112);Y(iron,-.22,-.204,.113);B(iron,0,.038,.01,.035,.026,.168);B(red,0,.069,.046,.036,.016,.11);Z(brass,0,0,-.19,.023);Z(rubber,0,-.16,-.34,.031,.085);Z(iron,0,-.34,-.343,.063);T(rubber,[[0,.01,.09],[.12,-.05,.17],[.14,-.31,.13],[.09,-.39,0]],.014);for(let d of [-1,1]){B(red,d*.113,-.29,0,.006,.092,.028);B(red,d*.113,-.29,0,.006,.029,.083)}}
 if(k===4){B(rubber,0,0,0,.077,.149,.061);for(let j=-3;j<=3;j++)B(iron,0,j*.013,-.032,.059,.006,.007);B(red,.039,.042,0,.014,.036,.041);T(rubber,[[0,-.05,0],[0,-.23,.05],[0,-.34,-.07],[0,-.21,-.27]],.009)}
 if(k===5){Y(wood,-.094,.086,.022);B(brass,0,.083,0,.045,.018,.092);B(steel,0,.252,0,.012,.35,.068);L(steel,[0,.416,0],[0,.508,.03],.032,.002)}
 if(k===6){Z(wood,0,.142,-.16,.019);Z(wood,0,-.16,-.47,.019,.042);Z(wood,0,-.47,-.74,.042,.04);Z(wood,0,.15,.129,.032);paint(wood).sphere([0,0,-.74],[.04,.04,.021],16);for(let j=0;j<17;j++)Z(rubber,0,.124-j*.014,.111-j*.014,.02);Z(iron,0,-.6,-.651,.042);Z(cream,0,-.58,-.596,.043)}
 if(k>=8){for(let j=0;j<4;j++){let path=[];for(let i=0;i<=32;i++){let a=i*Math.PI/16,x=Math.sin(a),z=Math.cos(a);path.push(k===9?[.319*x,.038*j-.12+.17*x,.224*z]:[.027*j-.041,.153*z-.152,.11*x])}T(j===2?'#bf873e':cream,path,.014)}T(cream,[[0,0,0],[.12,-.34,-.13],[.09,-.64,.07],[.26,-.71,.11]],.012)}
 },surfaces,{},l)}
