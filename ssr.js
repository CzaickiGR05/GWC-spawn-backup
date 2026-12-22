import {leader} from './leader'
let a=JSON.parse(leader.person),blue='#30465b',brown='#522f23',red='#842b34',white='#d5ccbb',metal='#bcbfc2',dark='#271d1d'
a.name='Steve Rogers';a.body.wide=1.13;a.body.muscle=.97;a.head.jaw=.98;a.face.age=28;a.skin.tone='#dca480';a.hair=null;a.also=[]
let w=a.wear;for(let [i,k] of w.entries())Object.assign(k,{tone:[blue,blue,brown,brown,brown,brown,brown,blue][i],trim:dark,closeTone:dark,edgeTone:dark,collarTone:blue,seamTone:'#637688'})
w[3].close='laces';delete w[1].close;w[1].closeTone=dark
function part(on,matter){let shapes=[];a.also.push({on,matter,blend:0,shapes});return (at,size,tone,turn=[0,0,0],mirror=false,shape='box')=>shapes.push({shape,at,...(shape==='box'?{size,round:.002}:{r:size}),tone,turn,mirror})}
let h=part('head','metal'),l=part('head','leather'),b=part('hips','leather')
// SSR pressed shell, eye welts and leather suspension. Dimensions in mm.
const ink='#121922',shell='#1f3044',welt='#2d4054',hide='#42261f',piping='#6a4433',paint='#d0cbc1'
const mm=p=>p.map(x=>x*.001)
function patch(at,r,col,mirror=true,turn=[0,0,0],matter='leather'){a.also[0].shapes.push({shape:'ball',at:mm(at),r:mm(r),tone:col,mirror,turn,matter})}
function cord(points,r,col,matter='leather',mirror=true){a.also[0].shapes.push({shape:'curve',points:points.map(([x,y,z])=>mm([x,y-55-(y < -80?6:0),z-1])),r:[r*.001,r*.001],tone:col,mirror,matter})}
patch([0,41,-12],[104,101,130],shell,false)
patch([0,4,-55],[99,84,83],shell,false)
patch([86,7,-15],[13,52,61],shell)
patch([89,-50,-12],[13,45,39],hide)
patch([0,0,73],[83,37,42],shell,false)
// eye opening stitched into the cheek guards
const eye=[[0,-10,112],[12,5,109],[41,17,103],[64,0,91],[74,-19,79],[53,-37,92],[20,-29,106],[0,-10,112]]
cord(eye,8,shell);cord(eye.map(([x,y,z])=>[x,y-6,z+5]),3,ink)
cord([[0,-17,119],[19,5,115],[40,7,112],[60,-2,102],[70,-17,90]],3,welt)
cord([[51,-35,91],[76,-31,70],[92,-21,44],[95,14,28]],10,shell)
patch([74,-32,49],[16,39,35],shell,true,[0,-28,0])
// helmet stencil
h([.01,.059,.118],[.0058,.024,.002],paint,[-12,4,22],true);h([0,.051,.121],[.014,.004,.002],paint);h([0,.079,.114],[.006,.004,.002],paint)
for(let i=0;i<3;i++)h([.102,.01-i*.009,-.013],[.006,.0036,.025-i*.005],paint,[6,0,0],true);h([.102,-.004,.011],[.006,.017,.004],paint,[-34,0,0],true)
// double layer yoke and chin cup
cord([[95,-13,30],[89,-47,44],[74,-81,48],[51,-99,76],[24,-111,92],[0,-112,94]],9,hide)
cord([[96,-18,-23],[92,-55,12],[74,-81,48]],8,hide)
cord([[100,-18,34],[94,-47,48],[79,-78,52],[52,-95,82],[21,-106,97]],1.6,piping)
patch([0,-181,89],[35,15,13],hide,false)
for(let n of [-1,1])l([.061+n*.005,-.164+n*.003,.08-n*.005],[.002,.011,.008],'#948879',[0,46,-21],true)
patch([97,-62,23],[4,5,5],metal,true,[0,0,0],'metal')
// Sew the entire bib onto the deforming field coat, rather than hanging rigid bars off the chest.
function fieldCoat(){let bib=[]
function panel(d,fill,matter='leather'){bib.push({d,fill,matter})}
function tape(d,line,width){bib.push({d,line,width,matter:'leather'})}
panel('M20 48L50 52L80 48L75 100H25Z','#b8ac98','knit')
panel('M23 50L49 54V99H27ZM51 54L77 50L73 99H51Z',white,'knit')
for(let d of ['M26 5L31 49L35 99','M74 5L69 49L65 99']){tape(d,dark,10);tape(d,'#574338',8);tape(d,'#816c57',.65)}
for(let d of ['M30 45L35 98','M70 45L65 98']){tape(d,'#511e26',10);tape(d,red,8);tape(d,'#ad5156',.55)}
tape('M25 47L35 46M65 46L75 47M26 53L36 52M64 52L74 53',metal,1.4)
panel('M50 19L54 30L66 30L56 37L60 49L50 42L40 49L44 37L34 30L46 30Z','#ededde','metal')
panel('M50 34V19L54 30ZM50 34L66 30L56 37ZM50 34L60 49L50 42ZM50 34L40 49L44 37ZM50 34L34 30L46 30Z','#94989c','metal')
for(let [c,r] of [[dark,8],[hide,7],[piping,.6]])tape('M69 6L22 79',c,r)
tape('M27 62L34 67M23 69L30 74',metal,1.6)
return [{on:'chest',size:.49,at:[0,-.45],shapes:bib},{on:'back',size:.46,shapes:[{d:'M24 5L50 49L76 5M50 49V99',line:brown,width:8,matter:'leather'}]}]
}
a.marks=fieldCoat()
for(let i=0;i<2;i++){let x=.078+i*.064,z=.135-i*.04;b([x,.036,z],[.03,.045,.021],brown,[0,25+i*23,0],true);b([x,.05,z+.018],[.031,.019,.009],'#714433',[0,25+i*23,0],true);b([x,.04,z+.028],[.004,.004,.004],metal,[],true)}b([0,.04,.15],[.038,.028,.009],metal)
let crown=a.also[0];let mask=crown.shapes.splice(5);a.also.push({on:"head",matter:"leather",blend:0,shapes:mask})
for(let k of w){delete k.seamTone;if(!k.close)delete k.closeTone;if(!k.collar)delete k.collarTone;if(k!==w[1])delete k.edgeTone}
for(let q of a.also){if(q===a.also[0])q.matter="leather";for(let s of q.shapes){if(!s.mirror)delete s.mirror;if(!s.turn?.some(Boolean))delete s.turn;if(s.matter===q.matter)delete s.matter;delete s.round}}
export const soldier={height:1.88,width:.64,person:JSON.stringify(a,(k,v)=>typeof v==='number'?Math.round(v*1000)/1000:v)}
