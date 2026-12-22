import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',bounds=390,shader=material()
export function mesh(m){build(m,g=>{let metal=[.41,.035,230],ivory=[.75,.025,69],glass=[.29,.072,251],dark=[.23,.03,245],lamp=[.97,.051,77]
function drum(x,z,r,h,H,c,n=96){g.color(...c);g.metalness(.39);g.emissive(...lamp,c===lamp?.6:0);let p=(i,y)=>[x+r*Math.sin(i*6.2831853/n),y,z+r*Math.cos(i*6.2831853/n)];for(let i=0;i<n;i++){g.quad(p(i,h),p(i+1,h),p(i+1,H),p(i,H));g.tri([x,H,z],p(i,H),p(i+1,H))}}
drum(0,0,132,0,9,dark);for(let j=0;j<8;j++){let a=j*Math.PI/4,x=98*Math.sin(a),z=98*Math.cos(a);drum(x,z,29,8,26,metal);drum(x,z,30,23,24,lamp);drum(x,z,27,26,28,ivory);drum(x,z,2,28,55,metal);drum(x,z,2.2,55,58,lamp)}for(let j=0;j<10;j++){let r=90-12*Math.floor(j/3),h=9+j*5;drum(0,0,r,h,h+4,glass);drum(0,0,r+.5,h+4,h+5,ivory);drum(0,0,r+.6,h+3,h+3.45,lamp)}drum(0,0,36,59,64,metal);drum(0,0,2,64,87,dark);drum(0,0,3,87,89,lamp)
})}
