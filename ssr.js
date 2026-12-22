import {leader} from './leader'
let a=JSON.parse(leader.person),blue='#30465b',brown='#522f23',red='#842b34',white='#d5ccbb',metal='#bcbfc2',dark='#271d1d'
a.name='Steve Rogers';a.body.wide=1.13;a.body.muscle=.97;a.head.jaw=.98;a.face.age=28;a.skin.tone='#dca480';a.hair=null;a.also=[]
let w=a.wear;for(let [i,k] of w.entries())Object.assign(k,{tone:[blue,blue,brown,brown,brown,brown,brown,blue][i],trim:dark,closeTone:dark,edgeTone:dark,collarTone:blue,seamTone:'#637688'})
w[3].close='laces';w[1].close='zip';w[1].closeTone=dark
function part(on,matter){let shapes=[];a.also.push({on,matter,blend:0,shapes});return (at,size,tone,turn=[0,0,0],mirror=false,shape='box')=>shapes.push({shape,at,...(shape==='box'?{size,round:.002}:{r:size}),tone,turn,mirror})}
let h=part('head','metal'),l=part('head','leather'),c=part('chest','leather'),b=part('hips','leather'),s=part('chest','metal')
h([0,.055,-.008],[.111,.115,.127],blue,[],false,'ball');h([0,.034,.08],[.099,.022,.037],blue,[],false,'ball');h([.093,0,0],[.017,.059,.079],blue,[],true,'ball');h([.111,.009,0],[.004,.011,.043],metal,[29,0,0],true);h([.111,.025,-.013],[.003,.005,.028],white,[15,0,0],true)
h([.011,.074,.117],[.006,.028,.003],metal,[-12,0,22],true);h([0,.067,.119],[.012,.003,.003],metal);l([.078,-.049,.045],[.009,.061,.006],brown,[-30,3,9],true);l([.045,-.111,.072],[.05,.012,.009],brown,[0,19,15],true);l([.08,-.066,.065],[.013,.008,.012],metal,[],true)
for(let i=-2;i<=2;i++)c([i*.044,-.128,.096-i*i*.003],[.022,.14,.009],i%2?red:white,[11,i*8,0]);for(let i=0;i<5;i++){let q=i*1.256637;s([Math.sin(q)*.026,.073+Math.cos(q)*.026,.123],[.018,.037,.004],metal,[0,0,-72*i]);s([Math.sin(q)*.051,.073+Math.cos(q)*.051,.123],[.006,.019,.004],metal,[0,0,-72*i])}
c([.135,.131,.014],[.024,.016,.105],brown,[0,0,0],true);c([.128,.042,.083],[.022,.114,.01],brown,[-10,25,-6],true);c([0,-.008,.128],[.02,.212,.009],brown,[0,0,-38]);c([-.073,-.104,.14],[.024,.02,.004],metal,[0,0,-38]);c([-.073,-.104,.145],[.018,.013,.003],brown,[0,0,-38]);for(let i=0;i<2;i++){let x=.078+i*.064,z=.135-i*.04;b([x,.036,z],[.03,.045,.021],brown,[0,25+i*23,0],true);b([x,.05,z+.018],[.031,.019,.009],'#714433',[0,25+i*23,0],true);b([x,.04,z+.028],[.004,.004,.004],metal,[],true)}b([0,.04,.15],[.038,.028,.009],metal)
export const soldier={height:1.88,width:.64,person:JSON.stringify(a,(k,v)=>typeof v==='number'?Math.round(v*10000)/10000:v)}
