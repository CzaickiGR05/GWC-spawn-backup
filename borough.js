export const detailRange=[.8,1]
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',shader=material(),bounds=21
export function mesh(m,l,t){build(m,g=>{let seed=t.borough+1;function rand(){seed=seed*16807%2147483647;return seed/2147483647}function crown(x,y,z,r,h){let last;for(let i=0;i<=6;i++){let a=i*Math.PI/6,row=[];for(let j=0;j<10;j++){let u=j*Math.PI/5,b=(.81+rand()*.31)*r*Math.sin(a);row.push([x+b*Math.cos(u),y+h*Math.cos(a),z+b*Math.sin(u)])}if(last)for(let j=0;j<10;j++)g.quad(last[j],last[(j+1)%10],row[(j+1)%10],row[j]);last=row}}
g.color(.32,.047,56);crown(0,2.44,0,.32,2.58);for(let j=0;j<13;j++){let a=2.4*j,d=j%4*.58;if(t.borough===6)g.color(.34+.046*(j%4),.13,9+rand()*15);else g.color(.411+.045*(j%4),.115,123+rand()*21);crown(d*Math.sin(a),5.45-d+rand()*1.6,d*Math.cos(a),1.55,1.9)}})}
