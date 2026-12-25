import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,shader=material({}, {},0,{})
export function mesh(m,l,t){build(m,g=>{let i=t.canopy,seed=i+31,r=()=> (seed=seed*16807%2147483647)/2147483647,h=5+i%5;g.color('#604338').cylinder([0,-1,0],[0,h,0],.43,.22,8);for(let j=0;j<9;j++){let a=j*2.4,x=Math.sin(a)*2,z=Math.cos(a)*2;g.color('#604338').cylinder([0,h*.52,0],[x,h,z],.19,.09,6);g.color(['#294c32','#547634','#366743','#658337'][i%4]).sphere([x,h+2*r(),z],[2+r(),2+r(),2+r()],9)}if(i>4){for(let j=0;j<19;j++){g.save().rotate(0,j*2.38,0);g.color(j%2?'#296743':'#578630').tube([[0,0,0],[1,1+r(),0],[3,1,0]],[.09,.48,.02],5);g.restore()}g.color('#474538').sphere([1,.2,2],[2,1.45,1.7],8)}})}
