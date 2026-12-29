export const schema='bool',local=true,pointerEvents='none'
export {pipeline,shader} from './dbGlass'
export function mesh(m){function pt(i,j){let a=i*Math.PI/32,b=j*.09;return [.855*Math.cos(a)*Math.cos(b),1+1.28*Math.sin(b),.88-1.46*Math.sin(a)*Math.cos(b)]}for(let i=0;i<32;i++)for(let j=0;j<18;j++)for(let p of [pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j),pt(i+1,j+1),pt(i,j+1)])m.vertex(...p)}
