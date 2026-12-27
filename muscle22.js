// Slab-sided pursuit coupe; driver skin and its inner frame lift away together.
export function sculpt(g,part){
 const paint=(c='#232630',r=.382,m=.51,s='batLacquer')=>g.surface(s,.8).color(c).metalness(m).roughness(r).emissive(null),
 metal=(c='#757980')=>paint(c,.32,.79,'batAlloy'),black=()=>paint('#090a0e',.48,.22,null),
 box=(x,y,z,a,b,c,r=.005)=>g.box([x-a,y-b,z-c],[x+a,y+b,z+c],r),
 span=(a,b)=>{for(let i=1;i<a.length;i++)g.quad(a[i-1],a[i],b[i],b[i-1])},
 pipe=(p,r=.015,n=9)=>g.tube(p,r,n),
 cyl=(x,y,z,d,r)=>g.cylinder([x,y,z],[x,y,z+d],r,r,16)
 if(part===3){paint('#fffbec').emissive('#fff7df',6);for(let s of [-1,1])for(let i=0;i<5;i++)box(s*(.755+.052*i),.883,-2.655,.022,.024,.009);return}
 if(part>1)return
 for(let s of [-1,1]){
 if(part&&s>0)continue
 g.save().scale(s,1,1)
 if(part===1||s>0){
 const seam=z=>[[.775,.244,z],[.913,.29,z],[.993,.89,z],[.99,.965,z],[.87,.973,z],[.789,.917,z],[.761,.353,z],[.775,.244,z]]
 let a=seam(-.523),b=seam(.777);paint();span(a,b);black();for(let p of [a,b])for(let i=1;i<p.length;i++)g.tri([.857,.566,p[0][2]],p[i],p[i-1]);pipe(a.slice(0,6),.006);pipe(b.slice(0,6),.006);metal('#474955');pipe([[.901,.975,-.512],[.891,.98,.767]],.013);black();box(.995,.872,.622,.011,.019,.084);metal();box(1.008,.878,.622,.009,.008,.066);paint('#16171b',.61,.1,'batSeat');box(.766,.623,.234,.049,.039,.258,.019)
 }
 if(part){g.restore();continue}
 // shoulder crease, arch rolled lip and rear spear
 for(let k of [-1,1]){
 let prev,lip=[],crease=[]
 for(let i=0;i<=80;i++){
 let rear=k===1,t=i/80,z=k*((rear?.777:.523)*(1-t)+(rear?2.68:2.604)*t),d=Math.abs(Math.abs(z)-1.648),r=rear?.521:.488,b=d<r?.422+Math.sqrt(r*r-d*d):.244,
 w=.995+.146*Math.sin(Math.PI*t)**.8,h=.977+.114*Math.sin(Math.PI*t)+ (rear?.206*t**4:-.011*t),q=rear?.728:.534,
 p=[[.72,b,z],[w-.084,b,z],[w,b+.009,z],[w+.008,b+.029,z],[w-.004,b+.048,z],[w-.014,h-.065,z],[w-.038,h-.019,z],[w-.079,h,z],[q+.037,.964+.034*Math.sin(Math.PI*t),z],[q,.955,z],[q,.243,z]]
 paint();if(prev)span(prev,p);else for(let j=1;j<p.length;j++)g.tri([.78,.612,z],p[j],p[j-1]);prev=p;crease.push(p[8]);lip.push(p[3]);
 }
 metal('#30333b');pipe(lip,.009,6);black();pipe(crease,.005,5)
 let z=prev[0][2];paint();for(let j=1;j<prev.length;j++)g.tri([.806,.646,z],prev[j],prev[j-1]);
 }
 // welded sill pipes and twin flared dumps
 for(let i=0;i<2;i++){let x=.84+.099*i;metal(i?'#909197':'#55565a');pipe([[x,.503,-.802],[x,.246,-.61],[x,.183,-.426],[x,.183,.555],[x+.028,.198,.665],[1.054,.229,.809-i*.147]],.046,12);metal();for(let z of [-.4,.27,.491])cyl(x,.183,z,.025,.051);black();g.cylinder([1.051,.229,.809-i*.147],[1.061,.229,.818-i*.147],.039,.039,12)}
 // A and C pillars, floating quarter intake
 paint();pipe([[.875,.963,-.538],[.757,1.396,-.094],[.726,1.434,.026],[.721,1.416,.762],[.824,1.219,1.109],[.911,1.04,1.455]],.041,10)
 g.quad([.721,1.428,.733],[.739,1.37,.906],[.953,1.047,1.61],[.892,.998,1.19]);g.tri([.739,1.37,.906],[.714,1.413,.74],[.632,1.116,1.395]);black();pipe([[.873,.955,-.522],[.76,1.388,-.048],[.757,1.388,.612],[.889,.969,1.17]],.015)
 metal('#373a42');pipe([[.708,.271,.843],[.692,1.338,.719],[.597,1.399,.689],[0,1.399,.689]],.031);pipe([[.688,1.33,.746],[.55,.929,1.724]],.034)
 // bucket and padded head wings
 paint('#17171b',.63,.1,'batSeat');box(.37,.327,.307,.277,.052,.282,.04);g.save().translate(.37,.718,.646).rotate(.156,0,0);box(0,0,0,.26,.358,.063,.052);box(0,.383,0,.151,.103,.079,.049);for(let a of [-1,1]){box(.24*a,-.04,-.05,.035,.264,.056,.028);black();box(.105*a,.224,-.064,.065,.031,.006)}g.restore()
 // lamp recess and crash rails
 black();box(.862,.881,-2.616,.15,.062,.025,.015);metal();for(let j=0;j<5;j++)cyl(.755+j*.052,.883,-2.648,.01,.021)
 paint('#202229');g.save().translate(0,0,-2.674).extrude([[0,.294],[.859,.264],[.966,.349],[.933,.66],[0,.69]],.171,.011).restore();metal('#484a51');g.save().translate(.449,.454,-2.682).rotate(-.169,0,0);box(0,0,0,.069,.238,.026,.008);metal();for(let y of [-.186,-.13,.114,.179])cyl(0,y,-.036,.011,.014);g.restore();black();for(let j=0;j<5;j++)box(.966,.366+j*.063,-2.617,.058,.019,.035)
 // V8 banks and hot headers
 metal('#383b41');box(.351,.815,1.77,.168,.192,.579,.027);metal();box(.351,1.01,1.77,.115,.019,.513,.013)
 for(let j=0;j<4;j++){let z=1.393+j*.227;metal('#93887d');pipe([[.42,.917,z],[.555,1.025,z],[.631,1.025,z+.062],[.652,.95,z+.163],[.571,.722,2.469],[.262,.635,2.589]],.051,14);metal('#3a393d');cyl(.338,1.06,z,.178,.066);metal();cyl(.338,1.06,z,.019,.073);black();pipe([[.29,1.08,z],[.162,1.167,z-.042],[.104,.973,z-.097]],.012)}
 black();box(.88,.808,2.687,.139,.093,.022);paint('#c01312').emissive('#ff130a',2);for(let j=0;j<3;j++)box(.88,.756+j*.052,2.714,.122,.012,.008)
 g.restore()}
 if(part)return
 black();box(0,.215,0,.706,.048,2.513);box(0,.646,-.476,.755,.216,.129,.033);box(0,.564,1.06,.717,.312,.125);box(0,.649,-1.519,.541,.293,1.049)
 for(let i=-4;i<=4;i++){let x=.138*i;metal();cyl(x,.746,-.362,.034,.064);black();cyl(x,.746,-.332,.011,.053);paint('#ee8e4a').emissive('#ff7832',2);pipe([[x,.746,-.318],[x-.021,.786,-.318]],.004,5)}
 paint();g.parametric((u,v)=>[(u-.5)*1.5,1.468-.033*(2*u-1)**4-.029*(2*v-1)**4,-.098+.936*v],18,14);pipe([[-.747,1.411,-.097],[0,1.432,-.11],[.747,1.411,-.097]],.03)
 paint('#476179',.09,.76,null);for(let side of [-1,1]){let edge=(u,v)=>[side*(.854-.12*v)*u,.97+.45*v,-.514+.421*v];g.parametric((u,v)=>edge(.934+.066*u,v),2,12);g.parametric((u,v)=>edge(u,.085*v),10,2);g.parametric((u,v)=>edge(u,.915+.085*v),10,2);pipe([edge(.707,.097),edge(.812,.889)],.0025,5)}paint();box(0,.951,-1.565,.545,.016,1.068,.009);black();box(0,.97,-1.384,.419,.023,.726,.013);metal('#40414a');for(let j=0;j<6;j++)box(0,1.021,-1.963+.226*j,.334,.038,.107,.018);paint();for(let x of [-.372,.372])pipe([[x,.964,-2.2],[x,1.083,-1.931],[x,1.094,-.827],[x,.97,-.604]],.056,8)
 black();box(0,.805,-2.568,.703,.142,.026);metal('#37383f');for(let i=-8;i<=8;i++)pipe([[.081*i,.669,-2.663],[.081*i,.931,-2.599]],.013,6)
 metal('#34353a');cyl(0,.65,1.118,1.513,.326);for(let j=0;j<8;j++){metal();cyl(0,.65,1.29+j*.181,.029,.348)}black();cyl(0,.65,2.614,.068,.287);for(let j=0;j<32;j++){let t=j*Math.PI/16;metal('#696870');pipe([[.322*Math.cos(t),.65+.322*Math.sin(t),2.4],[.269*Math.cos(t),.65+.269*Math.sin(t),2.713]],.024,7)}paint('#49cdff').emissive('#199bff',4);g.torus([0,.65,2.687],[0,0,1],.221,.019,32);paint('#ffa036').emissive('#ff700e',4);cyl(0,.65,2.682,.008,.093)
}
