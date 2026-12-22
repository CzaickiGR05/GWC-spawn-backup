const black='#141622',white='#e8ebed',gold='#c69637',silver='#858e9a',navy='#18345c',red='#bc172b',green='#14513a'
const box=(at,size,tone,z=0,mirror=false,matter='metal')=>({shape:'box',at,size,tone,turn:[0,0,z],mirror,matter}),ball=(at,r,tone,z=0,mirror=false,matter='metal')=>({shape:'ball',at,r,tone,turn:[0,0,z],mirror,matter})
let memo=new Map()
export function tailored(i,skin){if(memo.has(skin))return memo.get(skin)
let doom=i===5,k=skin.visualOverride?.cut||0,n=skin.name,w=[],also=[],marks=[],hair={like:'side part',long:.62,bangs:.41,tone:'#39251c'},face={kind:'man',age:doom?49:25,brows:{tilt:-.26},mouth:{curve:-.13}},hide=[]
function add(on,shapes){also.push({on,blend:0,shapes})}
function clothes(top,pants,glove,shoe,matter='knit',hem=.94){w.push({kind:'legs',fit:.02,hem:'floor',tone:pants,matter},{name:'Uniform',kind:'top',fit:.03,hem,sleeve:.57,tone:top,matter,neck:'crew',seams:'yoke',seamTone:top},{kind:'shoes',like:doom?'armored boot':'sneaker',top:'calf',tone:shoe,tone2:black,trim:shoe,matter:doom?'metal':'leather'});if(glove)w.push({kind:'gloves',top:'forearm',tone:glove,matter:doom?'metal':matter});w.push({kind:'band',on:'neck',wide:.084,tone:top})}
function mantle(tone,hood='up'){w.push({kind:'cape',tone,lining:black,hem:'calf',flare:.52,hood,front:.16})}
if(doom){let j=skin.visualOverride.mark,jj=j===140?0:j-149,c=[green,'#27934c','#383d28','#373437','#2246a5','#34452f','#ded7bf','#a71f2b','#117652','#142352','#81422a','#17603b','#21865a','#42422a','#192451',silver,'#2a614a','#176953','#326846','#ddaa26','#0f6945','#365043','#365043'][jj],metal=[14,16].includes(jj)?gold:jj===17?'#345460':jj===6?'#c6a853':jj===3?'#74634a':jj===20||jj===9?black:jj===10?'#486579':silver,open=[13,22].includes(jj),suit=jj>=21
if(suit){clothes(c,c,null,black,'cloth');w.push({kind:'top',tone:c,collar:'shirt',neck:'v',sleeve:.56,close:'buttons',pockets:['chest'],hem:'hip'})}else{
clothes([3,4,9,15,20].includes(jj)?metal:c,metal,jj===4?gold:metal,metal,'knit',jj===15?.95:.79)
w.push({kind:'belt',tone:'#392a20',at:.99,wide:.08,tie:'buckle',buckle:1.5,trim:gold},{kind:'plate',on:'arms',tone:metal,matter:'metal'})
if(![13,15].includes(jj))mantle(jj===8?black:c,[4,7,11,12,14,19].includes(jj)?'down':'up')
add('chest',[ball([.122,.112,.102],[.038,.038,.014],gold,0,true),ball([.122,.112,.114],[.026,.026,.006],jj===9?'#18defd':gold,0,true),...Array.from({length:9},(_,l)=>ball([.024*l-.096,.064+.002*(l-4)**2,.128],[.014,.009,.008],gold))]);if([4,12,19,20].includes(jj))also.push({like:'shoulder armor',tone:metal,tone2:gold});if([4,11,14].includes(jj))also.push({like:'crown',on:'crown',tone:gold});if(jj===12)also.push({like:'beanie',tone:c,on:'crown'})}
if(jj===22){face.glasses={shape:'aviator',tone:gold,lens:'#bf5926',clear:.25};aBeard()}
function aBeard(){hair.tone='#524139'}
if(suit){w.push({kind:'cape',tone:c,hem:'hip',hood:jj===21?'up':'down'});add('chest',Array.from({length:11},(_,i)=>ball([.019*(i-5),.036+.004*(i-5)**2,.125],[.014,.01,.007],gold)))}
if(jj===9)marks.push({on:'chest',size:.3,shapes:[{d:'M0 10L45 60L40 85L100 10',line:'#08d5ff',width:5,matter:'glow'}]})
if(jj===13)marks.push({on:'chest',size:.12,text:'D',tone:gold})
if(!open){hair=null;face=null;let eye=jj===9?'#ff15c8':[4,5,19].includes(jj)?red:'#83ffab';add('head',[ball([0,0,0],[.104,.127,.11],metal),box([0,-.051,.08],[.076,.06,.027],metal),box([.043,-.011,.105],[.041,.017,.009],black,11,true),box([.041,-.011,.115],[.025,.004,.003],eye,11,true,'glow'),box([.042,.011,.107],[.047,.009,.011],metal,13,true),box([0,-.02,.119],[.013,.038,.014],metal),box([.053,-.045,.101],[.028,.021,.009],metal,31,true),box([0,-.072,.104],[.04,.016,.007],black),...Array.from({length:6},(_,l)=>box([l*.012-.03,-.072,.113],[.003,.015,.003],metal)),...[-.07,.02,.065].map(y=>ball([.066,y,.095],[.005,.005,.005],gold,0,true))])}

}else{
let is=(...a)=>a.includes(k),plain=is(4,5,10,20,22,36),dark=is(2,5,11,13,25,31,40,42,45,52,68,72),pale=is(26,46,62),r=k===67?'#851226':k===68?'#632484':k===43?'#304b66':dark?black:pale?white:is(32,55,57,59,74)?navy:k===68?'#732db0':is(1,8,16,29,49,63)?'#e72834':red,blue=k===24?'#16757b':is(67,68,74)?black:dark?black:pale?white:is(12,14,17,32,43,47,67,70,71)?black:is(9,54,56)?r:is(35,36)?'#787d89':navy,logo=k===74?'#ff8118':k===68?'#42efa5':k===42?'#ffdf12':is(9,13,14,54,56)?gold:is(38,44,43,45,31,52,32,40,68,72)||dark?white:black
if(k===22||k===36){clothes(red,navy,red,red);mantle(k===36?'#b4506b':red,'down');marks.push({on:'chest',size:.19,shapes:[{d:'M46 12H54L62 66L50 90L38 66Z',fill:black}]})}
else if(plain){clothes(({4:'#186963',5:black,7:'#e4bc36',10:'#8a9699',20:'#525546',39:navy})[k],blue,null,black);w.push({kind:'top',tone:k===4?'#234339':k===5?black:k===7?'#cfaa32':k===39?navy:'#585860',sleeve:.55,neck:'v',collar:'shirt',open:.7,fit:.28,hem:'hip'});if(k===20){also.push({like:'beanie',on:'crown',tone:'#24252b'});face.glasses={shape:'square',clear:0}}}
else{if(k===39||k===7||k===21)r=red
let bag=is(48,57),big=is(18,50,51,66,73),rim=k===2?silver:k===54?gold:black,lens=k===19?gold:k===42?'#ffd330':k===68?'#51ffbc':white
hair=null;face=null;let head=bag?[box([0,0,0],[.115,.148,.118],'#b38a53',0,false,'paper'),box([.048,-.012,.12],[.021,.011,.003],black,0,true)]:[ball([0,.012,0],[.104,.121,.113],r,0,false,'knit'),ball([0,-.048,.023],[.083,.079,.084],r,0,false,'knit')]
if(!bag){let l=big?.052:.044;for(let [z,d,c] of [[.1,l,rim],[.109,l-.008,lens]])head.push(ball([.047,-.013,z],[d,d*.56,.012],c,28,true,'glass'));if(!dark&&!pale&&!is(1,8,24,53,72))for(let y of [.027,.055,.081,-.05,-.076])head.push(box([0,y,.114-y*y*4],[.058,.002,.002],k===0?silver:black));if(k===72)head.push(ball([0,.106,0],[.07,.109,.074],'#37bcff',0,false,'glow'))}
if(is(37,60,73))head.push(ball([0,.103,0],[.109,.057,.117],'#412721',-12,false,'hair'))
if(is(3,75))head.push(ball([-.041,-.051,.096],[.047,.039,.013],'#ac7253',30,false,'skin'))
add('head',head);clothes(k===53?'#3278a4':k===41?'#c48866':r,blue,k===58?silver:r,r,is(9,54,62)?'metal':'knit')
if(is(7,21,39)){w.push({kind:'top',tone:k===7?'#e1ac23':k===21?'#cb632e':'#7f8490',sleeve:k===7?.56:.16,fit:.24,hem:'hip'});if(k===21)also.push({like:'beanie',on:'crown',tone:'#287678'})}
if(k===25)mantle('#444451','down')
if(is(1,8,24,35,53,60))w.push({kind:'top',hood:'down',tone:k===53?'#3388ba':k===35?'#9599a0':r,fit:.25,sleeve:k===53?.03:.5,hem:'hip'})
if(is(22,32,36,56,61))mantle(k===36?'#83333a':is(22,56)?red:blue,'down');if(is(11,17,28,37,48,58,61,71))also.push({like:'tool belt',tone:black,tone2:silver});if(k===21)w.push({kind:'scarf',tone:white});if(k===58)also.push({like:'shoulder armor',tone:silver});if(k===72)also.push({on:'crown',fx:'wisps',tone:'#29caff',size:.25})
let web='M50 0V100 M0 50H100 M0 0L100 100 M0 100L100 0 M25 0V100 M75 0V100 M0 25Q25 35 50 25Q75 35 100 25 M0 75Q25 65 50 75Q75 65 100 75'
let emblem='M47 33L50 27L53 33L54 42L61 57L57 72L50 80L43 72L39 57L46 42Z',legs='M50 42L30 24L26 3 M50 46L17 30L6 8 M50 50L18 54L5 88 M50 55L30 66L23 98 M50 42L70 24L74 3 M50 46L83 30L94 8 M50 50L82 54L95 88 M50 55L70 66L77 98'
if(k===39)marks.push({on:'chest',size:.21,text:'ESU',tone:navy});else if(k===69)marks.push({on:'chest',size:.33,shapes:[{d:'M0 0L100 100M0 100L100 0M50 0V100M0 50H100',line:white,width:13},{d:'M50 0V100M0 50H100',line:red,width:7}]});else for(let back of [false,true])marks.push({on:'chest',side:back?'back':'front',at:[0,.14],size:back?.238:is(38,44,45,52,31,46,14,50,54)?.29:.205,shapes:[...(!dark&&!pale?[{d:web,line:k===0?silver:'#4a1826',width:.9}]:[]),{d:emblem,fill:back?white:logo},{d:legs,line:back?white:logo,width:2+k%4}]})
if(is(3,75))marks.push({on:'chest',at:[-.5,-.36],size:.14,shapes:[{d:'M0 3L90 68L13 24L83 94L2 34Z',fill:'#4b2721'}]})
}}
if(!face&&!doom)hide=['head'];let person=JSON.stringify({name:n,body:doom?{wide:1.12,muscle:.79,bulk:1.1,waist:.72,head:.96}:{wide:.96,muscle:.66,waist:.44,head:k===73?1.2:.94,legs:1.04},skin:{tone:face?'#bc8164':doom?'#494d51':'#141622'},head:hide.length?undefined:{jaw:doom?.88:.57,chin:.72},hair,face,hide,wear:w,also,marks,move:{style:doom?'masculine':'neutral',jiggle:0}},(k,v)=>typeof v==='number'?Math.round(v*10000)/10000:v);memo.set(skin,person);return person}
