import {leader} from './leader'
let a=JSON.parse(leader.person),blue='#30465b',brown='#522f23',red='#842b34',white='#d5ccbb',metal='#bcbfc2',dark='#271d1d'
a.name='Steve Rogers';a.body.wide=1.13;a.body.muscle=.97;a.head.jaw=.98;a.face.age=28;a.skin.tone='#dca480';a.hair=null;a.also=[]
let w=a.wear;for(let [i,k] of w.entries())Object.assign(k,{tone:[blue,blue,brown,brown,brown,brown,brown,blue][i],trim:dark,closeTone:dark,edgeTone:dark,collarTone:blue,seamTone:'#637688'})
w[3].close='laces';w[1].close='zip';w[1].closeTone=dark
function part(on,matter){let shapes=[];a.also.push({on,matter,blend:0,shapes});return (at,size,tone,turn=[0,0,0],mirror=false,shape='box')=>shapes.push({shape,at,...(shape==='box'?{size,round:.002}:{r:size}),tone,turn,mirror})}
let h=part('head','metal'),l=part('head','leather'),c=part('chest','leather'),b=part('hips','leather'),s=part('chest','metal')
// SSR pressed shell, eye welts and leather suspension. Dimensions in mm.
const ink='#121922',shell='#1f3044',welt='#2d4054',hide='#42261f',piping='#6a4433',paint='#d0cbc1'
const mm=p=>p.map(x=>x*.001)
function patch(at,r,col,mirror=true,turn=[0,0,0],matter='leather'){a.also[0].shapes.push({shape:'ball',at:mm(at),r:mm(r),tone:col,mirror,turn,matter})}
function cord(points,r,col,matter='leather',mirror=true){a.also[0].shapes.push({shape:'curve',points:points.map(([x,y,z])=>mm([x,y-65,z+4])),r:[r*.001,r*.001],tone:col,mirror,matter})}
patch([0,21,-12],[104,105,130],shell,false)
patch([0,4,-55],[99,84,83],shell,false)
patch([81,-7,-15],[18,57,81],shell)
patch([89,-72,-12],[13,45,39],hide)
cord([[57,42,88],[73,69,65],[76,99,8],[74,86,-88],[62,2,-100]],2,ink)
patch([0,15,73],[83,27,42],shell,false)
// eye opening stitched into the cheek guards
const eye=[[0,-18,112],[12,5,109],[41,13,103],[64,0,91],[74,-19,79],[53,-37,92],[20,-29,106],[0,-18,112]]
cord(eye,8,shell);cord(eye.map(([x,y,z])=>[x,y-6,z+5]),3,ink)
cord([[0,-17,119],[19,5,115],[40,7,112],[60,-2,102],[70,-17,90]],3,welt)
cord([[51,-35,91],[76,-31,70],[92,-21,44],[95,14,28]],10,shell)
patch([74,-52,49],[16,39,35],shell,true,[0,-28,0])
// helmet stencil
h([.01,.046,.118],[.0058,.024,.002],paint,[-12,4,22],true);h([0,.038,.121],[.014,.004,.002],paint);h([0,.066,.114],[.006,.004,.002],paint)
for(let i=0;i<3;i++)cord([[106,45-i*6,19-i*3],[106,69-i*9,12-i*2],[106,68-i*9,-8],[106,67-i*9,-29+i*7]],4-i*.65,paint,"cloth")
// double layer yoke and chin cup
cord([[95,-13,30],[89,-47,44],[74,-81,48],[51,-99,76],[24,-111,96],[0,-112,99]],9,hide)
cord([[96,-18,-23],[92,-55,12],[74,-81,48]],8,hide)
cord([[100,-18,34],[94,-47,48],[79,-78,52],[52,-95,82],[21,-106,101]],1.6,piping)
patch([0,-182,103],[35,15,13],hide,false)
for(let n of [-1,1])l([.061+n*.005,-.167+n*.003,.08-n*.005],[.002,.011,.008],'#948879',[0,46,-21],true)
patch([97,-90,23],[4,5,5],metal,true,[0,0,0],'metal')
for(let i=-2;i<=2;i++)c([i*.044,-.128,.084-i*i*.003],[.022,.14,.009],i%2?red:white,[11,i*8,0]);for(let i=0;i<5;i++){let q=i*1.256637;s([Math.sin(q)*.026,.073+Math.cos(q)*.026,.123],[.011,.03,.004],metal,[0,0,-72*i]);s([Math.sin(q)*.051,.073+Math.cos(q)*.051,.123],[.005,.013,.004],metal,[0,0,-72*i])}
c([.128,.131,.014],[.024,.016,.105],brown,[0,0,0],true);c([.118,.042,.069],[.022,.114,.01],brown,[-10,25,-6],true);c([0,-.008,.128],[.02,.212,.009],brown,[0,0,-38]);c([-.073,-.104,.14],[.024,.02,.004],metal,[0,0,-38]);c([-.073,-.104,.145],[.018,.013,.003],brown,[0,0,-38]);for(let i=0;i<2;i++){let x=.078+i*.064,z=.135-i*.04;b([x,.036,z],[.03,.045,.021],brown,[0,25+i*23,0],true);b([x,.05,z+.018],[.031,.019,.009],'#714433',[0,25+i*23,0],true);b([x,.04,z+.028],[.004,.004,.004],metal,[],true)}b([0,.04,.15],[.038,.028,.009],metal)
let crown=a.also[0];a.also.push({...crown,shapes:crown.shapes.splice(crown.shapes.findIndex(s=>s.tone===hide&&s.shape==="curve"))})
for(let k of w){delete k.seamTone;if(!k.close)delete k.closeTone;if(!k.collar)delete k.collarTone;if(k!==w[1])delete k.edgeTone}
for(let q of a.also){if(q===a.also[0])q.matter="leather";for(let s of q.shapes){if(!s.mirror)delete s.mirror;if(!s.turn?.some(Boolean))delete s.turn;if(s.matter===q.matter)delete s.matter;delete s.round}}
export const soldier={height:1.88,width:.64,person:JSON.stringify(a,(k,v)=>typeof v==='number'?Math.round(v*1000)/1000:v)}
