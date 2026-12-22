const black='#191d24',steel='#505663',edge='#78818b',mail='#373b43',plates=[]
for(const [x,y,z,r] of [[.113,.077,.123,.046],[.087,-.046,.114,.038],[.069,-.139,.105,.032]]){
 for(const [d,k,tone] of [[0,1,black],[.01,.94,edge],[.013,.88,mail],[.016,.73,steel]])plates.push({shape:'tube',mirror:true,at:[x,y,z+d-.034],to:[x,y,z+d],r:[r,r*k],tone})
}
for(let [x,y,z,w,h,l,a,tone] of [[.137,.14,.02,.07,.019,.11,4,'#801829'],[.136,.137,.042,.068,.018,.092,6,black],[.063,.046,.118,.069,.009,.008,28,steel],[.043,-.083,.109,.053,.007,.006,39,steel],[.014,.01,.119,.013,.087,.009,5,black]])plates.push({shape:'box',at:[x,y,z],size:[w,h,l],turn:[0,0,a],tone,round:.005,mirror:true})
export const heir={height:1.94,width:.66,person:JSON.stringify({name:'Thor Odinson',move:{style:'masculine',jiggle:0},body:{head:.96,wide:1.12,bulk:1.065,muscle:.95,waist:.49,legs:1.025,torso:1.03,arms:1.035,hands:1.06},skin:{tone:'#c58a6a'},head:{wide:.99,long:1.04,nose:.99,jaw:.94,chin:.88,cheeks:.23,brow:.9,ears:.48},face:{kind:'man',age:36,eyes:{shape:'almond',lid:.27,size:.8,iris:'#6998af',wide:1.05},brows:{tone:'#503528',high:-.37,tilt:-.39,thick:.81},mouth:{curve:-.15,lips:.17,wide:.77}},hair:{like:'tousled',long:.34,bangs:.15,tone:'#79533b'},beard:{like:'short beard',tone:'#70442e',length:.017,moustache:.84},wear:[
{kind:'legs',tone:'#18191f',matter:'denim',fit:.13,hem:'floor'},
{kind:'shoes',like:'work boot',top:'calf',tone:'#14151a',tone2:'#101117',trim:mail,close:'buckles',closeTone:steel,matter:'leather'},
{kind:'top',name:'Mail',neck:'crew',fit:.09,sleeve:1,matter:'metal',tone:mail,cuff:'band',tone2:black},
{kind:'top',name:'Asgardian cuirass',fit:.21,hem:'hip',neck:'crew',collar:'stand',collarTone:black,sleeve:0,tone:black,matter:'leather',seams:'yoke',seamTone:steel},
{kind:'belt',wide:.071,tie:'none',tone:black,trim:mail,matter:'leather'},
{kind:'band',on:'wrist',wide:.132,tone:black,matter:'leather'},
{kind:'band',on:'wrist',wide:.026,tone:steel,matter:'metal'}],also:[{name:'Six seals',on:'chest',matter:'metal',blend:0,shapes:plates}]})}
