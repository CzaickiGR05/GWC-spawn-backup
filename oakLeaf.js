import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,shader=material(),bounds=3
export function mesh(m,l,t){build(m,g=>{
 let spruce=t.oakLeaf>2,left=t.oakLeaf%2===1
 const panel=(x,y,w,h,d,c)=>{g.color(c);g.box([x-w/2,y,-d/2],[x+w/2,y+h,d/2])}
 let trim=spruce?'#472918':'#815127',wood=spruce?'#724424':'#b98545'
 panel(0,0,.99,1.07,.115,wood)
 for(let r of [-1,1]){panel(.417*r,0,.156,2,.17,trim);panel(.204*r,.21,.273,.64,.141,spruce?'#593119':'#9c692e');for(let h of [.31,1.72])panel(.414*(left?-1:1),h,.176,.13,.184,'#393435')}
 for(let h of [0,.88,1.83])panel(0,h,.83,.17,.164,trim)
 panel(0,.1,.105,1.77,.155,trim);panel(0,1.38,.7,.094,.16,trim);panel(left?.35:-.35,.92,.125,.13,.258,'#362d26')
})}
