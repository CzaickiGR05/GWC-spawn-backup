import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,surfaces={steel:'cdn/texture-steel.png.pbr.json'},shader=material(surfaces,{},0,{recolor:['steel'],fragment:`s.emissive+=s.color*.42;`})
export function mesh(m,l,t){build(m,g=>{let b=(x,y,z,w,h,d)=>g.box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2],.008),c=(v,e=0)=>g.surface('steel',2).color(v).roughness(.42).metalness(.52).emissive(v,e);if(t.towerCab){c('#858e9d');b(0,0,0,1.495,3,.11);for(let i of [-1,1]){c('#ba975a');b(0,.23,i*.06,1.48,.045,.02);b(0,2.78,i*.06,1.48,.045,.02);c('#353841');b(.695,0,i*.06,.034,3,.02)}return}
 c('#292833');b(0,-.1,0,3,.1,3.21);b(0,2.91,0,3,.1,3.22);b(0,0,-1.55,3,3,.08);for(let s of [-1,1]){c('#6e5140');b(1.47*s,0,0,.07,3,3.2);c('#c69f60');b(1.37*s,.93,0,.08,.08,3.2);c('#fff2c7',1.8);b(s,2.86,0,.18,.06,2.96);b(1.4*s,0,1.32,.04,2.9,.036)}c('#1b2025');b(1.39,1.28,.85,.12,.62,.4);for(let y of [1.44,1.68]){c('#ffdb85',2);b(1.31,y,.85,.05,.09,.1)}},surfaces)}
