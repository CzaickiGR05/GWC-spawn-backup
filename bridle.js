// survey relative to the rock seal
const pts=[[-11,0],[0,0],[9,0],[15,-6],[14,-19],[1,-35],[-14,-46],[-19,-60],[-11,-73],[6,-77],[16,-87],[28,-88],[39,-88]]
export const trail=[]
for(let i=1;i<pts.length-2;i++)for(let j=0;j<(i===10?11:10);j++){
 let t=j/10;trail.push([0,1].map(k=>{let [a,b,c,d]=pts.slice(i-1,i+3).map(q=>q[k]);return b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*b-a-3*c+d))) }))}
export function backroad(g,{C,S}){
 let seed=379;function R(){return (seed=seed*16807%2147483647)/2147483647}
 let rows=trail.map(([x,z],i)=>{let a=trail[i-1]||[x,z],b=trail[i+1]||[x,z],q=Math.atan2(b[1]-a[1],b[0]-a[0]),w=3.35+R()*.6
 return [-w,-2.7,-1.48,-1.18,-.78,-.52,.52,.78,1.18,1.48,2.7,w].map((u,k)=>[x-u*Math.sin(q),([3,4,7,8].includes(k)?.055:k===0||k===11?.018:.104)+R()*.022,z+u*Math.cos(q)])})
 for(let i=1;i<rows.length;i++){let a=rows[i-1],b=rows[i];for(let k=0;k<11;k++){C(['#5c5039','#886140','#755033','#49332a','#795337','#756043','#795337','#483328','#775236','#896544','#574735'][k],'tarDC');g.quad(a[k],a[k+1],b[k+1],b[k])}
 for(let j=0;j<7;j++){let [x,y,z]=a[R()<.5?0:11];x+=R()*1.6-.8;z+=R()*1.6-.8;C(R()<.5?'#796344':'#51483d',S);g.sphere([x,.04,z],[.08+R()*.23,.08+R()*.14,.14],5);if(j%2)for(let n=0;n<4;n++)g.tri([x,.05,z],[x+.08,.05,z],[x+R()*.65-.25,.26+R()*.55,z+R()*.54-.27])}}
 // Continuous bedrock lintel keyed into both shoulders of the cutting
 C('#423e49',S);g.hull([-11,4.6].flatMap(x=>[-9,9].flatMap(z=>[[x,8.05,z],[x-1.4,11.4,z]])))
 for(let i=0;i<17;i++){let z=i*1.12-9;C(i%2?'#393845':'#454144',S);g.sphere([2+.82*Math.sin(i),10.8,z],[3.4,2.7+R()*.6,2.5],8)}
 // rock outcrop blocks the old straight sightline
 for(let i=0;i<23;i++){let z=11-R()*38,x=21.8+R()*1.5;C(i%2?'#46434a':'#373941',S);g.sphere([x,-1,z],[2.6+R(),4+R()*5,3+R()*3],7)}
 for(let s of [-1,1])for(let i=0;i<12;i++){C(i%2?'#393845':'#454144',S);g.sphere([-2+R()*4,-.6,s*(8.7+R()*3)],[3+R()*2,7+R()*6,3],7)}
}
