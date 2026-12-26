import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,bounds=12,pointerEvents='none',shader=material({}, {},0)
export function mesh(m,l,t){build(m,g=>{
 let k=t.huntBits
 if(k<2){g.color(k?'#382316':'#cbb284').roughness(.95).cylinder([0,0,0],[0,0,-1],k?.014:.01,k?.014:.01,7);return}
 if(k===2){for(let i=0;i<5;i++)g.color(i%2?'#946135':'#d1af76').tube(Array.from({length:23},(_,j)=>{let a=j*.285;return [.36*Math.sin(a+i*.51),.22+i*.17+.1*Math.sin(a*2+i),.42*Math.cos(a+i*.51)]}),.024,7,true);return}
 if(k===3){g.color('#f2e092').emissive('#ffc036',3).cylinder([0,0,0],[0,0,-1],.009,.005,6);return}
 if(k===4){g.color('#382f29').cylinder([0,0,0],[0,0,-1.5],.018,.02,10);g.color('#b5c4cb').metalness(.85).cylinder([0,0,-1.5],[0,0,-1.9],.04,.003,8);return}
 g.color(k%2?'#384341':'#997344').box([-.065,-.04,-.085],[.065,.04,.085],.006);g.color('#aaacaa').cylinder([0,0,0],[0,.12,.07],.008,.008,6)
})}
