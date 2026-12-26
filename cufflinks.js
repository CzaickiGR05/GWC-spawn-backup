import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,pointerEvents='none'
export const shader=material({}, {},0)
export function mesh(m,l,o){build(m,g=>{
 let n=o.cufflinks,pi=Math.PI,metal='#c6cbd2',blue='#142132',skin='#bd8261',warm='#ad6a51'
 if(n===12){g.color('#181922').roughness(.23).lathe([[0,-.03],[.041,-.03],[.051,.01],[.052,.06],[0,.06]],24);return}
 if(n===0||n===11){ // timepiece and ivory cuff, local +y towards elbow
 if(!n){g.smooth().color('#fffdf8').lathe([[.029,-.012],[.042,-.012],[.044,.027],[.052,.029],[.052,.045],[.044,.05]],32)
 for(let i=0;i<4;i++)g.color('#e2dfcd').sphere([-.052,.055+i*.019,0],[.004,.008,.008],12)
 }g.metalness(.86).roughness(.22)
 for(let i=0;i<24;i++){g.save().rotate(0,i*pi/12,0).translate(0,-.017,.039);g.color(metal).box([-.005,-.009,-.003],[.005,.009,.003],.001);g.color('#9aa5a9').box([-.004,-.004,.002],[.004,.004,.004],.001);g.restore()}
 g.translate(-.04,-.016,0).rotate(0,0,pi/2).color(metal).lathe([[0,0],[.021,0],[.022,.008],[.019,.011],[0,.011]],32)
 g.color(blue).metalness(.3).cylinder([0,.011,0],[0,.012,0],.018,.018,32)
 g.color('#f7f0d9');for(let i=0;i<12;i++){g.rotate(0,pi/6,0).sphere([0,.012,.015],.0012,8)}
 for(let a of [.88,-1.9])g.save().rotate(0,a,0).box([-.0007,.012,-.003],[.0007,.013,.011]).restore();return}
 if(n===1){ // screened prop, grip at origin, axis -z
 g.metalness(.7).roughness(.27).color('#28313b').box([-.014,.026,-.109],[.014,.059,.04],.004)
 g.color('#171a20').box([-.013,.014,-.094],[.013,.032,.03],.005).save().rotate(-.24,0,0).box([-.016,-.072,-.019],[.016,.034,.022],.007).restore()
 g.color('#353944').cylinder([0,.043,-.102],[0,.043,-.255],.016,.016,24);g.color('#0a0c11').cylinder([0,.043,-.253],[0,.043,-.256],.009,.009,16)
 g.color('#545964').box([-.003,.056,-.099],[.003,.064,-.094],.001);for(let s of [-1,1]){g.box([s*.009-.003,.055,.018],[s*.009+.003,.064,.027],.001);for(let i=0;i<8;i++)g.box([s*.014-.001,.03,.004+i*.004],[s*.014+.001,.055,.006+i*.004])}
 g.color('#1e252e').tube([[0,.018,-.059],[0,-.009,-.053],[0,-.012,-.028],[0,-.007,-.014]],.003,9);return}
 if(n===2){g.color('#393f46').metalness(.68).box([-.011,-.045,-.012],[.011,.041,.012],.003);return}
 // mirrored anatomical hands: open, half-curled, gripping, fist. Local fingers point down.
 let insulated=n>=60,glove=n>=20
 if(glove){skin=n>=80?'#edf2fc':n>=40?'#171821':'#b11a24';warm=n>=80?'#bdc6cb':n>=40?'#31323a':'#ea4c3a';n%=20;g.scale(1.14,1.05,1.12).color(skin).roughness(.32).lathe([[.026,-.04],[.039,-.02],[.044,.028],[.045,.035],[.036,.038]],28)}
 let s=n%2?1:-1,pose=Math.floor((n-3)/2),grip=pose===2,flex=[.08,.55,1.12,1.55][pose]
 g.smooth().roughness(insulated?.67:glove?.29:.6).color(skin)
 g.parametric((u,v)=>{let a=u*2*pi,f=Math.sin(v*pi*.87),d=Math.sin(a);return [s*(.024+.004*f)*Math.cos(a),.031-v*.121,(.028+.019*f)*d-.004*v]},32,12)
 for(let k=0;k<4;k++){
  let z=(k-1.55)*.0215,y=-.073+Math.max(0,k-1)*.004,len=[.088,.097,.089,.071][k],r=[.0114,.0118,.0105,.0096][k],x=.011*s,pts=[[x,y+.016,z]],a=grip&&k===0?.26:flex
  for(let i=0;i<3;i++){let b=a*[.5,1.42,2.03][i],d=len*[.42,.34,.24][i];x-=s*Math.sin(b)*d;y-=Math.cos(b)*d;z+=(k-1.5)*.002-(grip&&k===0?.012:0);pts.push([x,y,z])}
  g.color(skin).tube(pts,[r*1.17,r,r*.93,r*.81],12);g.sphere([x,y,z],r*.82,12);g.color(glove?skin:'#cf9276').save().translate(x,y,z).rotate(0,0,-s*a*2.03).sphere([s*r*.69,.006,0],[.002,.008,.006],10).restore()
  g.color(warm).tube([[s*.024,-.02,z*.7],[s*.026,-.052,z*.86],[s*.021,-.073,z]],.0012,6)
 }
 let tip=[-s*(.031+flex*.009),-.089,-.046+.03*flex];g.color(skin).tube([[0,0,-.019],[-s*.018,-.027,-.034],[-s*.033,-.056,-.049],tip],[.022,.024,.016,.012],16).sphere(tip,.012,14)
})}
