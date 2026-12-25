import {interiorPBR} from './materialPool'
import {build,material} from 'lib/mesh'
import {textures} from './toniPastryArt'
export {attributes} from 'lib/mesh'
export {textures}
export const local=true,schema='bool',bounds=8
export const surfaces={toniNoce:interiorPBR.walnut}
export const shader=material(surfaces,textures,0,{recolor:['toniNoce']})
export function mesh(m,lod){build(m,g=>{
 const near=lod<3,mid=lod<5,N=near?16:8,pi=Math.PI,ink='#19171a',wood='#49211b',edge='#6a3927',brass='#cb9855',milk='#fff4de',steel='#9da6a5',black='#292528'
 function paint(c){let metal=c===brass||c===steel;g.color(c).roughness(metal?.2:.36).metalness(metal?.78:0)}
 function b(x,y,z,w,h,d,c,r=0){paint(c);g.box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2],near?r:0)}
 function at(x,y,z,a,f){g.save();g.translate(x,y,z);g.rotate(0,a,0);f();g.restore()}
 function glow(c,p,f){g.save();g.emissive(c,p);f();g.restore()}
 function rect(x,y,z,w,h,t,i=0,u=1,v=1){g.save();paint('#ffffff');g.texture(t,i);g.quad([x-w/2,y,z,0,v],[x+w/2,y,z,u,v],[x+w/2,y+h,z,u,0],[x-w/2,y+h,z,0,0]);g.restore()}
 function print(x,y,z,w,h,i){rect(x,y,z,w,h,'toniLetter',i)}
 function lat(c,path,n=N){paint(c);g.lathe(path,n)}
 function woodwork(f){g.save();g.surface('toniNoce',.8);f();g.restore()}
 function frame(w,y,h,d,c){for(let s of [-1,1]){b(s*(w-d)/2,y,0,d,h,d,c,.004);b(0,y+(s>0?h-d:0),0,w-2*d,d,d,c,.004)}}
 function panel(x,y,z,w,h,a=0){at(x,y,z,a,()=>{b(0,0,0,w,h,.022,wood,.009);if(mid){g.translate(0,0,.018);frame(w,y*0,h,.038,edge);b(0,.066,0,w-.132,h-.132,.024,'#48231b',.011)}})}
 // Flanking marble wings, shared toe kick and low pastry plinth
 b(0,0,0,5.39,.144,.68,ink)
 woodwork(()=>{b(0,.104,0,5.52,.506,.74,wood);b(0,.11,0,5.56,.052,.78,edge,.008);panel(0,.183,.372,1.179,.362)
 for(let s of [-1,1]){let x=s*1.71;b(x,.59,0,2.1,.428,.74,wood);b(x,.95,0,2.12,.06,.784,edge,.009)
 for(let j of [-1,1])panel(x+j*.516,.195,.371,.943,.692)
 panel(2.76*s,.195,0,.643,.692,s*pi/2);for(let j of [-1,1])panel(x+j*.516,.195,-.372,.943,.692,pi)
 }})
 for(let s of [-1,1]){let x=s*1.73;b(x,1.005,0,2.14,.065,.84,'#e9dbbe',.009);g.save();paint('#fff');g.texture('toniCarrara');g.roughness(.16);g.quad([x-1.063,1.071,.413,0,1],[x+1.063,1.071,.413,1,1],[x+1.063,1.071,-.413,1,0],[x-1.063,1.071,-.413,0,0]);g.restore();rect(x,1.015,.421,2.12,.043,'toniCarrara',0,1,.11)}
 // Perniciously dark charcoal V-groove wall. Recess with a gilded olive-tree grille.
 b(0,0,-1.79,5.64,3.44,.14,'#272627');for(let i=0;i<7;i++){let x=-2.626+i*.39;b(x,0,-1.71,.375,3.44,.02,'#363639',.004);if(mid)b(x+.18,0,-1.697,.009,3.44,.008,'#4d4948')}
 rect(1.36,0,-1.692,2.92,3.44,'toniHavana',0,10,12)
 at(-1.428,1.326,-1.654,0,()=>{
 frame(1.795,0,1.8,.075,wood);b(0,.032,-.04,1.717,1.74,.019,brass)
 glow('#ffad42',.31,()=>b(0,.057,-.025,1.68,1.69,.013,'#97531e'))
 b(0,.08,-.014,1.635,1.645,.009,'#533328');if(!mid)return
 let seed=7861;function R(){return (seed=seed*16807%2147483647)/2147483647}
 function limb(x,y,dir,len,w,k){let q=dir+R()*.58-.29,ex=x+len*Math.sin(q),ey=y+len*Math.cos(q),mx=(ex+x)/2+.035*Math.cos(dir),my=(ey+y)/2-.035*Math.sin(dir);if(Math.abs(ex)>.83||ey>1.73||ey<.05)return
 paint('#c38b48');g.metalness(.48);g.tube([[x,y,0],[mx,my,0],[ex,ey,0]],[w,w*.87,w*.65],5)
 if(k>0){limb(ex,ey,q-.55,len*.75,w*.7,k-1);limb(ex,ey,q+.54,len*.78,w*.73,k-1)}
 if(k<2){for(let s of [-1,1]){let a=q+s*.69,dx=.085*Math.sin(a),dy=.085*Math.cos(a);g.color('#e4b865');g.quad([ex,ey,.004],[ex+dx*.54-dy*.25,ey+dy*.54+dx*.25,.004],[ex+dx,ey+dy,.008],[ex+dx*.54+dy*.25,ey+dy*.54-dx*.25,.004])}}
 }
 limb(0,.05,-.04,.47,.104,5);limb(-.013,.37,-1.03,.35,.044,4);limb(-.02,.29,1.29,.31,.037,4);limb(0,.59,.79,.4,.047,4)
 })
 for(let y of [1.12,1.869,2.619]){woodwork(()=>b(1.36,y,-1.518,2.91,.064,.37,edge,.007));b(1.36,y-.016,-1.55,2.91,.018,.277,ink);for(let x of [.08,1.4,2.62])b(x,y-.115,-1.64,.045,.11,.087,brass)}
 if(!mid){b(0,.6,0,1.32,.91,.81,steel);return}
 function plates(count,r){for(let i=0;i<count;i++){let y=i*.013;lat(milk,[[r*.64,y],[r,y+.021],[r,y+.025],[r*.7,y+.017],[0,y+.017]])}}
 function bottle(j){let c=['#1f2517','#43311e','#352328'][j%3];lat(c,[[.055,0],[.056,.232],[.051,.25],[.021,.295],[.018,.398],[0,.398]],10);lat(j%2?brass:'#7d2422',[[.02,.336],[.022,.405],[0,.405]],8);if(near)print(0,.066,.055,.084,.116,3)}
 for(let j=0;j<3;j++)for(let i=0;i<8;i++)at(.104+i*.356,1.184+j*.749,-1.511,.16*Math.sin(i*6+j),()=>{
 if(j===2||i===1||i===6){bottle(i);if(i%2||j===2){g.translate(.127,0,.054);bottle(i+1)}}else if(j===0)plates(5+i%3,.123);else if(i===4){b(0,0,0,.304,.392,.042,brass,.005);print(0,.029,.023,.258,.334,0)}else{lat('#bc7941',[[.096,0],[.105,.234],[.081,.289],[0,.29]]);lat(brass,[[.1,.264],[.1,.29],[.023,.31],[.021,.34],[0,.34]]);print(0,.07,.105,.125,.104,i%3)}})
 // Black gasketed cake fridge. Thin cool glints mark clear panes without hiding pastries.
 for(let y of [.595,1.473])b(0,y,0,1.32,.058,.832,ink,.006)
 for(let s of [-1,1])for(let l of [-1,1]){b(.633*s,.642,.387*l,.052,.84,.048,ink,.004);b(.604*s,.646,.375*l,.008,.824,.02,steel)}
 glow('#a6eaff',.21,()=>b(0,.646,-.395,1.23,.832,.032,'#617070'))
 for(let j=0;j<3;j++){let y=.653+j*.273
 b(0,y-.014,0,1.229,.014,.732,steel);glow('#acfbff',.88,()=>b(0,y-.012,.37,1.209,.008,.013,milk));glow('#c2faff',2.1,()=>b(0,y+.24,.292,1.19,.013,.023,milk));
 for(let i=0;i<4;i++)at((i-1.5)*.293,y,.12,0,()=>{let k=(i+j)%3,C=['#58301e','#ffe7ad','#f78f8a'][k];glow('#caefff',.29,()=>plates(1,.134));
 glow(C,.29,()=>lat(C,[[.109,.018],[.11,.122],[0,.122]]));glow(milk,.24,()=>lat(milk,[[.112,.06],[.112,.076],[.108,.078],[.111,.107],[.111,.123],[0,.124]]));
 if(near)for(let n=0;n<6;n++){let a=n*pi/3,x=.079*Math.sin(a),z=.079*Math.cos(a);paint(milk);g.sphere([x,.128,z],.018,6);paint(k===0?'#422019':'#c11224');g.sphere([x,.148,z],.013,6)}
 if(j!==1&&i%2===0)print(.029,.019,.265,.105,.073,k)
 })}
 if(near)for(let x of [-.59,-.538,.315])glow('#c8f6ff',.4,()=>{paint('#c0dcdf');g.quad([x,.661,.398],[x+.003,.661,.398],[x+.226,1.471,.398],[x+.225,1.471,.398])})
 for(let s of [-1,1])at(.433*s,1.531,.061,.12*s,()=>{b(0,0,0,.18,.019,.114,steel);b(0,.016,0,.157,.181,.008,milk);print(0,.016,.005,.156,.18,s+1)})
 // Point of sale, thermal printer, wired handset and takeaway menus
 at(-1.497,1.071,-.041,.16,()=>{b(0,0,0,.61,.095,.476,black,.011);b(0,.095,0,.317,.05,.28,steel,.009);b(0,.14,0,.169,.214,.142,black,.01);b(0,.023,.236,.56,.054,.009,ink);g.translate(0,.363,0);g.rotate(-.253,0,0);b(0,-.174,0,.563,.339,.069,ink,.012);b(0,-.117,.036,.351,.22,.031,black,.01);b(0,-.15,-.036,.51,.291,.005,'#152b35');for(let j=0;j<6;j++)b(0,-.072+j*.014,.052,.225,.006,.004,ink)})
 at(-2.108,1.071,0,-.347,()=>{b(0,0,0,.314,.086,.274,black,.011);g.translate(0,.107,0);g.rotate(-.28,0,0);b(0,0,0,.306,.16,.102,ink,.012);b(.049,.022,-.053,.142,.12,.01,'#455253');for(let i=0;i<3;i++)for(let j=0;j<4;j++)b(.012+i*.041,.033+j*.025,-.062,.028,.015,.01,black);b(-.106,-.03,-.023,.078,.266,.065,black,.018);for(let y of [-.026,.167])b(-.106,y,-.05,.098,.084,.086,ink,.019);let line=[];for(let i=0;i<80;i++)line.push([-.105-.17*Math.sin(pi*i/79)+.009*Math.sin(i*1.9),-.018+.081*i/79,.036+.01*Math.cos(i*1.9)]);paint(ink);g.tube(line,.005,4)})
 b(-.937,1.071,0,.233,.193,.247,ink,.014);b(-.937,1.261,0,.176,.01,.052,steel);b(-.937,1.262,0,.124,.076,.004,milk)
 at(1.166,1.071,.1,-.17,()=>{for(let i=0;i<5;i++)b(0,.012*i,0,.462,.012,.332,i%2?milk:wood);g.translate(0,.062,0);g.rotate(-pi/2,0,0);print(0,-.15,.001,.433,.3,2)})
 at(1.84,1.071,0,0,()=>plates(7,.143));at(2.317,1.071,0,0,()=>{lat(ink,[[.106,0],[.101,.033],[0,.033]]);lat(brass,[[.087,.033],[.084,.071],[.061,.099],[.01,.111],[.01,.128],[.025,.128],[.024,.144],[0,.144]])})
})}
