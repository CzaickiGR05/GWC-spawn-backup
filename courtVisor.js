// Both court costumes share the same closed polished casting. Sections are measured
// from the centreline of the reference, +depth out from the hood, in half-mm units.
export function courtVisor(g){
 const P=(x,y,d)=>[x*.00049,(365-y)*.00047,-d*.0005],S=[-1,1]
 const silver='#dce1e4',edge='#f2f4f5',returnLip='#89949e',gap='#07080b',seam='#34363c'
 function metal(c){let dark=c===gap||c===seam;g.color(c).metalness(dark?0:.9).roughness(dark?.83:.205).emissive('#000000',0)}
 g.save();metal(gap);g.sphere([0,.004,.005],[.111,.143,.115],32)
 // depth, half width, temple setback; rounded bottom return to the chin
 const bands=[[112,162,84,44],[145,225,145,67],[195,258,192,78],[250,279,210,88],[285,288,217,91],[305,293,220,92],[330,289,224,93],[355,287,226,92],[377,290,227,90],[399,294,227,91],[425,295,225,92],[448,294,221,95],[469,293,209,94],[491,297,206,92],[514,301,205,90],[532,303,204,89],[550,299,203,89],[578,295,201,90],[600,295,198,91],[613,299,195,91],[638,301,189,87],[649,298,184,84],[664,284,168,77],[676,258,143,66],[683,224,120,57],[685,168,103,45],[667,90,76,31]]
 function row(y,k){let i=1;while(i<bands.length-2&&bands[i][0]<y)i++;let a=bands[i-1],b=bands[i];return a[k]+(b[k]-a[k])*(y-a[0])/(b[0]-a[0])}
 const depth=(x,y)=>{let f=x/row(y,2);return row(y,1)-row(y,3)*(.51*f*f+.49*f**6)+9*Math.exp(-((y-408)**2/2050+(Math.abs(x)-114)**2/2800))+3.4*Math.exp(-Math.abs(x)/13)}
 const skin=(x,y,h=0)=>P(x,y,depth(x,y)+h)
 function bridge(a,b,c=silver){metal(c);for(let j=1;j<a.length;j++)g.quad(a[j-1],a[j],b[j],b[j-1])}
 function wire(c,path,r){metal(c);g.tube(path,r*.00049,8)}
 const X=[0,11,18,24,32,45,60,77,94,111,128,141,150,157,163,167,179,189,199,207,214,220]
 const upper=[315,315,316,318,315,312,310,309,309,310,312,314,317,322,331,338,337,335,333,331,329,327]
 const lower=[345,345,342,337,349,360,363,365,366,366,366,365,364,360,353,344,346,348,350,352,354,356]
 const map=(h,fn)=>X.map((x,j)=>fn(x*h,j))
 g.smooth(.68)
 // Top and bottom halves meet along the two real openings, not painted lenses.
 let prev=null
 for(let [y,d,w,b] of bands){if(y===330||y===355)continue
 let both=[]
 for(let s of S){let half=map(s,(x,j)=>{let xx=x*w/220
 if(y===305||y===377){let yy=(y===305?upper:lower)[j];return skin(x,yy, j>=3&&j<=15?(y===305?5:1):0)}
 if(y>=676)return P(xx,y,d-b*(xx/w)**2)
 return skin(xx,y)})
 if(s<0)both=half.reverse();else both.push(...half.slice(1))}
 if(prev){if(y!==377)bridge(prev,both);else for(let s of S){let top=[],bottom=[];for(let j=0;j<X.length;j++){let n=21+s*j;top.push(prev[n]);bottom.push(both[n]);if(j>0&&(j<=3||j>15)){metal(silver);g.quad(prev[n-s],prev[n],both[n],both[n-s])}}
 // Turn the bright edge inward into the blackened bevel.
 let loop=top.slice(3,16).concat(bottom.slice(3,16).reverse());loop.push(loop[0]);let last=loop
 for(let [scale,off,c] of [[.974,-.001,edge],[.927,.001,silver],[.88,.007,returnLip],[.87,.012,gap]]){let rim=loop.map(([x,y,z])=>[x*scale+s*.045*(1-scale),y*scale+.011*(1-scale),z+off]);bridge(last,rim,c);last=rim}
 metal(gap);for(let j=1;j<last.length;j++)g.tri(last[j-1],last[j],[s*.045,.012,-.11])
 }}prev=both
 }
 // Projecting bridge, flattened crest and turned-under tip with twin nostrils.
 g.smooth(.41)
 let old
 for(let [y,w,d,flat] of [[292,15,285,12],[308,27,298,16],[323,28,306,17],[338,33,322,18],[365,41,338,18],[398,53,357,19],[422,61,368,19],[430,61,366,19],[445,57,351,16],[454,48,340,12],[462,25,326,9],[471,11,305,5],[474,4,287,2]]){
 let a=[-1,-.88,-.62,-.31,0,.31,.62,.88,1].map(t=>{let f=Math.abs(t),x=Math.sign(t)*(f<=.31?flat*f/.31:flat+(w-flat)*(f-.31)/.69),z=depth(x,y)-7;return P(x,y,d-(d-z)*(f<.32?f*.16:f<.8?.38:f<1?.68:1))});if(old)bridge(old,a);old=a
 }
 for(let s of S){metal(gap);g.save();g.translate(s*.0114,-.0397,-.1705).rotate(-.55,0,0);g.sphere([0,0,0],[.0069,.0034,.0039],16);g.restore()
 // Coined brow and tapered central keyway.
 let path=(arr,add=0)=>arr.map(([x,y,h=0])=>skin(s*x,y,h+add))
 let brow=[[12,300],[38,296],[67,293],[95,293],[122,296],[143,300],[158,307],[166,317],[174,339],[175,356],[173,370]]
 bridge(path(brow,1),path(brow.map(([x,y],j)=>[x-(j>6?5:0),y+(j<7?9:3),7])),edge)
 wire(returnLip,path([[26,222],[24,250],[20,277],[15,300]],1),2.2)
 // Cheek cut returns into the jaw. The inlaid ridge sits proud of the fine dark join.
 let jaw=[[212,462],[197,452],[179,447],[161,448],[149,454],[142,465],[138,481],[135,508],[131,540],[127,571],[121,598],[116,608],[101,611],[85,608],[69,602],[48,594],[29,589],[15,587],[0,586]]
 wire(seam,path(jaw,1.1),2.1)
 let bevel=[[214,479],[196,466],[177,463],[160,469],[155,480],[153,503],[152,535],[151,566],[148,588],[142,598],[131,604],[117,608]]
 wire(returnLip,path(bevel,1),3.6);wire(edge,path(bevel.map(([x,y])=>[x+3,y+3]),3),1.7)
 let mouth=[[0,529],[17,530],[39,532],[58,534],[74,537],[82,540],[87,546],[92,550],[108,550],[129,551]]
 let lip=(dy,h)=>path(mouth.map(([x,y],j)=>[x,y+dy*(j<6?1:j<8?.66:.2),h*(1-j/10)]))
 bridge(lip(-14,-3),lip(-6,7));bridge(lip(-6,7),lip(-4,4),returnLip);bridge(lip(-4,4),lip(5,4),gap);bridge(lip(5,4),lip(8,6),edge);bridge(lip(8,6),lip(20,-2));wire(gap,lip(0,4),1.65)
 }
 g.restore()
}
