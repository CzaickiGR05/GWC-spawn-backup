const navy='#243655',ink='#151f30',gold='#d2a244',edge='#805920',steel='#b7a77d'
function box(at,size,tone,turn=[0,0,0],matter='metal',round=.003){return {shape:'box',at,size,tone,...(turn.some(Boolean)?{turn}:{}),...(matter==='metal'?{}:{matter}),...(round===.003?{}:{round})}}
let visor=[],chest=[],belt=[]
for(let s of [1]){
 for(let [x,z,l,a] of [[.034,.116,.036,5],[.084,.099,.024,37],[.105,.066,.021,76]]){
 for(let [d,h,col,mat] of [[0,.019,steel,'metal'],[.006,.015,ink,'metal'],[.01,.009,'#79061c','glass'],[.012,.0035,'#ff1033','glow']])visor.push(box([s*(x+d*Math.sin(a*.01745)),-.012,z-.013+d*Math.cos(a*.01745)],[l,h,.005],col,[0,a*s,0],mat))}
 visor.push(box([s*.103,-.012,.016],[.009,.019,.026],ink),box([s*.113,-.01,.027],[.005,.012,.015],gold))
 for(let [d,w,c] of [[0,.026,edge],[.005,.021,gold]]){
 chest.push(box([s*.075,.078,.092+d],[w,.096,.009],c,[-15,14*s,-48*s],'leather'),box([s*.141,.151+d,.008],[w,.011,.098],c,[4,0,0],'leather'),box([s*.073,.051,-.04-d],[w,.122,.009],c,[5,-11*s,-37*s],'leather'))}
 belt.push(box([s*.119,.042,.073],[.034,.041,.026],edge,[0,40*s,0],'leather',.008),box([s*.128,.054,.087],[.035,.025,.018],gold,[0,40*s,0],'leather'))
}
for(let set of [visor,chest,belt])for(let item of set)item.mirror=true
chest.push(box([0,-.11,.084],[.022,.128,.011],edge,[12,0,0],'leather'),box([0,-.11,.094],[.018,.125,.006],gold,[12,0,0],'leather'))
for(let y of [-.056,-.159])chest.push(box([0,y,.121+y*.21],[.024,.006,.005],steel))
for(let [set,y,z,r] of [[chest,.014,.119,.044],[belt,.04,.161,.034]]){
 for(let [d,col,k] of [[0,steel,1],[.009,ink,.84],[.013,'#b01a27',.7]])set.push({shape:'tube',at:[0,y,z+d-.011],to:[0,y,z+d],r:[r*k,r*k],tone:col,matter:'metal'})
 for(let s of [-1,1])set.push(box([0,y,z+.015],[r*.11,r*.77,.003],ink,[0,0,s*45]))}
export const leader={height:1.88,width:.61,person:JSON.stringify({name:'Scott Summers',move:{style:'masculine',jiggle:0},body:{head:.94,wide:1.06,bulk:.98,muscle:.7,waist:.51,legs:1.035,torso:1.03,arms:1.02},skin:{tone:'#c68c6c'},head:{wide:.96,long:1.05,jaw:.86,chin:.82,brow:.78,cheeks:.2,nose:.94,ears:.44},face:{kind:'man',age:36,eyes:{shape:'almond',size:.79,lid:.24},brows:{tone:'#382723',tilt:-.3},mouth:{curve:-.21,wide:.74,lips:.18}},hair:{like:'side part',tone:'#392821',long:.68,bangs:.38},wear:[
 {kind:'legs',tone:navy,matter:'knit',fit:.03,hem:'floor'},
 {kind:'top',tone:navy,sleeve:.57,matter:'knit',neck:'crew',collar:'stand',collarTone:ink,fit:.03,hem:.97,seams:'yoke',seamTone:ink},
 {kind:'band',on:'thigh',wide:.035,tone:gold,matter:'leather'},
 {kind:'shoes',like:'work boot',top:'calf',tone:ink,tone2:'#0f1320',trim:gold,matter:'leather',close:'buckles',closeTone:gold},
 {kind:'belt',at:.97,wide:.061,tone:ink,trim:gold,tie:'none',matter:'leather'},
 {kind:'gloves',tone:ink,top:'wrist',matter:'leather',edge:'rib',edgeTone:gold,edgeWide:3},
 {kind:'band',on:'wrist',wide:.063,tone:gold,matter:'leather'},
 {kind:'band',on:'neck',wide:.067,tone:ink,matter:'knit'}],also:[{name:'Ruby quartz',on:'head',matter:'metal',blend:0,shapes:visor},{name:'Field harness',on:'chest',matter:'metal',blend:0,shapes:chest.filter(q=>q.at[2]>=0)},{name:'Cross brace',on:'back',matter:'leather',blend:0,shapes:chest.filter(q=>q.at[2]<0)},{name:'Belt kit',on:'hips',matter:'metal',blend:0,shapes:belt}]},(k,v)=>typeof v==='number'?Math.round(v*10000)/10000:v)}
