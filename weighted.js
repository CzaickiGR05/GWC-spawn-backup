export function weighted(g){
 const paint=(c,m=.08,r=.44)=>g.color(c).roughness(r).metalness(m).emissive(c,0)
 const ivory='#e6e5df',steel='#80888c',shadow='#464950',rose='#efa2c2'
 paint(steel,.33);g.box([-.419,-.419,-.419],[.419,.419,.419],.063)
 // Eight wraparound shock shoes, inset rubber isolators and chamfered outer corners
 for(let x of [-1,1])for(let y of [-1,1])for(let z of [-1,1]){
  g.save().scale(x,y,z);paint(shadow);g.box([.109,.109,.109],[.474,.474,.474],.047)
  paint(ivory);g.box([.124,.124,.124],[.5,.5,.5],.047);g.restore()
 }
 const heart=[];for(let i=0;i<64;i++){let u=i*Math.PI/32;heart.push([.107*Math.sin(u)**3,.012+.00645*(13*Math.cos(u)-5*Math.cos(2*u)-2*Math.cos(3*u)-Math.cos(4*u))])}
 for(let i=0;i<6;i++){
  g.save().rotate(i<4?0:i===4?1.571:-1.571,i<4?i*Math.PI/2:0,0)
  function disk(r,z,h,c,m){paint(c,m);g.cylinder([0,0,z],[0,0,z+h],r,r,72)}
  disk(.318,.417,.077,'#a9b4b5',.23);disk(.282,.494,.008,steel,.28)
  for(let k=0;k<4;k++){
   g.save().rotate(0,0,k*Math.PI/2);paint(shadow);g.box([-.014,.164,.502],[.014,.31,.504],.001)
   paint(rose);g.emissive(rose,.28).box([-.005,.17,.504],[.005,.307,.505],.0004)
   paint(shadow);g.box([-.1,.306,.419],[.1,.444,.468],.013);paint(ivory);g.box([-.086,.318,.439],[.086,.449,.49],.013);g.restore()
  }
  disk(.179,.502,.003,shadow,.36);disk(.165,.505,.004,ivory);paint('#d5d6d3');g.torus([0,0,.506],[0,0,1],.16,.006,48)
  paint(rose);g.translate(0,0,.511).extrude(heart,.002);g.restore()
 }
}
