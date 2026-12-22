import {fittings,surfaces,shader,textures} from './pressRoom'
import {build} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export {surfaces,shader,textures}
export const schema='u8',bounds=5
export function mesh(m,l,t){build(m,g=>{let {b,cyl,turn}=fittings(g),k=t.copyDesk,W=k===4?2.7:2.12,metal=[.38,.014,228],black=[.21,.015,231],paper=[.91,.017,76],manila=[.78,.078,78],gold=[.73,.136,68],oak='pressOak'
b(oak,0,.75,0,W,.08,1);b(oak,0,.13,.39,W-.04,.63,.08);for(let s of [-1,1]){let x=s*(W/2-.29);b(oak,x,0,0,.49,.75,.89);for(let i=0;i<3;i++){b(oak,x,.08+.22*i,-.47,.46,.2,.07);b(gold,x,.19+.22*i,-.52,.16,.026,.04)}}
turn(-.27,0,-.27,()=>{b(metal,0,.83,0,.41,.09,.31);b(black,0,.89,0,.14,.26,.14);b(black,0,1,.12,.58,.43,.21);g.save();g.emissive(.66,.043,225,.48);b([.54,.057,224],0,1.035,.005,.5,.35,.026);g.restore();for(let j=0;j<12;j++)b(paper,-.056,1.07+j*.024,-.01,.23+j%4*.036,.009,.009);b(metal,0,.84,-.279,.49,.032,.174);for(let j=0;j<5;j++)b(black,0,.87,-.34+j*.031,.45,.012,.019)})
for(let j=0;j<3;j++){let x=j===0?-.8:.71;for(let i=0;i<5+(k+j)%4*3;i++)turn(x+.019*Math.sin(i*4),j===2?-.23:.209,.14*Math.cos(i*2+k),()=>b(i%5?paper:manila,0,.831+i*.019,0,.38,.018,.29))}
cyl(black,.248,.83,.33,.105,.21);for(let i=0;i<6;i++)cyl(i%2?gold:metal,.248+.069*Math.cos(i),.92,.33+.07*Math.sin(i),.009,.24+.04*Math.sin(i));cyl(metal,-.82,.84,-.24,.119,.04);cyl(metal,-.82,.87,-.24,.019,.68);b(metal,-.68,1.55,-.24,.32,.034,.04);cyl(black,-.524,1.42,-.24,.124,.14,.046);g.save();g.emissive(.96,.038,72,2);cyl(paper,-.524,1.4,-.24,.1,.023);g.restore()
turn(.1,-1,.17*(k-2),()=>{cyl(metal,0,.08,0,.056,.4);b(black,0,.44,0,.55,.11,.55);b(black,0,.51,-.246,.55,k===4?.88:.57,.105);for(let i=0;i<5;i++)turn(0,0,i*1.257,()=>{b(metal,0,.08,.17,.049,.042,.33);cyl(black,0,0,.3,.05,.088)})})
},surfaces,textures)}
