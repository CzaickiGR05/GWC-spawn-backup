export function rail(g,k,body){
 const steel=(l,m=.32)=>{g.color(l,.012,258);g.emissive(l,.012,258,.135);g.metalness(m);g.roughness(.59)}
 function wheel(){steel(.19);g.box([-.091,-.176,-.176],[.091,.176,.176]);steel(.33);g.box([-.098,-.088,-.088],[.098,.088,.088])}
 if(k===41)return wheel()
 if(!body)for(let x of [-.64,.64])for(let z of [-.72,.72]){g.save();g.translate(x,.25,z);wheel();g.restore()}
 steel(.22);for(let z of [-.72,.72])g.box([-.64,.19,z-.07],[.64,.31,z+.07]);g.box([-.78,.25,-1.02],[.78,.403,1.02]);
 let seed=43;function noise(){seed=seed*16807%2147483647;return seed/2147483647}
 for(let a=0;a<4;a++){g.save();g.rotate(0,a*Math.PI*.5,0);let w=a%2?1.05:.84,d=a%2?.84:1.05,n=a%2?20:16
 steel(.45);g.box([-w,.31,-d],[w,1.245,-d+.105]);
 for(let i=0;i<n;i++){let x=i*.105-w,X=x+.105;steel(.64+noise()*.12);if(!a||a===2||i>0&&i<n-1)g.quad([x,1.246,-d],[X,1.246,-d],[X,1.246,-d+.105],[x,1.246,-d+.105]);for(let j=0;j<9;j++){
 let y=.3+j*.105,Y=y+.105;for(let b of [0,1]){let z=-d+(b?.106:-.001);steel((b?.225:j===8?.655:j===0?.38:.536)+.112*noise());g.quad([x,y,z],[X,y,z],[X,Y,z],[x,Y,z])}
 if((j===2||j===6)&&i%4===1){steel(.39);g.box([x+.014,y+.014,-d-.014],[X-.014,Y-.014,-d])}
 }}g.restore()}
}
