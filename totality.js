import {heir} from './heir'
import {vanaheimHair} from './nineRealms'
const steel='#bbc8d5',sun='#ffaa29',gold='#d19548',ink='#11121c',frost='#b7faff',red='#9d1731',hair='#f7e6bf'
function cut(i){
 let a=JSON.parse(heir.person),[leg,boot,mail,top,belt,cuff,rim]=a.wear,d=i===0,b=i===1,t=i===2,r=i===3,h=i===4,w=i===5,base=d?steel:b||w?ink:t?'#333641':r?'#344361':'#282861',trim=d?'#ffdf16':h?'#91bbeb':t?steel:gold
 a.also=[];a.hair=h?vanaheimHair:{};a.beard=r?{like:'full beard',length:.061,tone:hair}:w?a.beard:null
 Object.assign(a.body,{wide:t?1.13:1.26,bulk:t?1.08:1.19,muscle:1});a.face.age=t?29:35
 const add=(on,shapes,matter='metal')=>a.also.push({name:on+' guard',on,shapes,matter,blend:0}),ball=(tone,at,R,mirror=true)=>({shape:'ball',tone,at,r:R,mirror}),box=(tone,at,size,z=0,mirror=true)=>({shape:'box',tone,at,size,turn:[0,0,z],mirror}),ring=(tone,at,R,thick)=>({shape:'ring',at,tone,r:R,thick,turn:[90,0,0]}),spike=(at,to,tone=ink)=>({shape:'tube',at,to,tone,r:[.031,.002],mirror:true})
 let hat=[box(h?'#5482b6':t?steel:base,[0,-.068,.108],[.105,.019,.023],0,false),box(w?sun:steel,[.041,-.063,.13],[.046,.008,.008],18)]
 if(!h)hat.push(ball(r?steel:base,[0,-.035,-.012],[.127,.102,.137],false),box(base,[.099,-.131,.062],[.017,.08,.048],-9))
 if(!h&&!t)for(let j=0;j<3;j++)hat.push({shape:'slab',tone:b?j===0?'#ccc474':ink:w?j===1?gold:ink:j===1?'#748497':steel,at:[.144+.014*j,-.004-.031*j,0],size:[r?.16:.112,r?.175:.256-j*.025],turn:[-16,25,r?-45:-16],mirror:true,d:b?'M2 100Q20 50 0 0L99 49Q45 36 88 76Q45 58 68 100Z':'M0 100Q20 40 94 0Q75 96 0 100Z',thick:.018})
 if(d)hat.push(box(steel,[0,-.153,.083],[.103,.097,.081],0,false),box(ink,[0,-.118,.167],[.087,.015,.006],0,false),{...box(ink,[.039,-.157,.169],[.029,.006,.006]),repeat:{n:4,step:[0,-.021,0]}})
 if(t)hat.push(box(steel,[0,-.012,.126],[.018,.059,.009],0,false),{...ball(ink,[.019,-.065,.133],.006),repeat:{n:4,step:[.023,0,0]}})
 if(b){a.skin.tone='#b0baa9';a.grown=[{kind:'fangs'}];a.face.paint={look:'skull',tone:'#535651'};a.face.mouth.curve=-.87;hat.push(spike([.02,-.047,.105],[.033,.123,.125]))}
 add('crown',hat)
 if(!d&&!w){let c=t?'#bd924f':hair;add('head',h?[{shape:'coil',at:[.083,-.32,.135],up:.22,out:.012,r:.012,turns:5,tone:hair,mirror:true},box(red,[.084,-.277,.134],[.026,.011,.025])]:[ball(c,[0,-.113,-.086],[.123,.176,.076],false),{shape:'curve',points:[[.098,-.06,-.045],[.128,-.16,.04],[.112,-.25,.11],[.151,-.282,.136]],r:[.043,.023],tone:c,mirror:true}],'hair')}
 Object.assign(top,{tone:base,matter:'metal',seamTone:trim,collarTone:base,sleeve:'none'});leg.tone=d?steel:ink;boot.tone=base;boot.trim=trim;belt.tone=h?red:trim;rim.tone=trim;cuff.tone=r?steel:base
 a.wear=[leg,boot,top,belt,cuff,rim];let chest=[]
 if(!b&&!t){a.wear.splice(2,0,{...mail,tone:r?red:base});a.wear.push({kind:'gloves',tone:r?steel:base},{kind:'plate',on:'shins',tone:base,trim})}
 if(d||r){let stripes={kind:'stripes',size:.047,tone:'#42485a'};a.wear[2].print=stripes;if(d){leg.print=stripes;top.print=stripes;chest.push(box(trim,[.048,-.164,.161],[.05,.017,.017],17))}else leg.print={kind:'scales',tone:'#41475a',size:.037}}
 if(r||h)a.wear.push({kind:'skirt',shape:'strips',hem:'thigh',tone:base,tone2:red,trim,flare:.25})
 for(let side of ['left','right']){
 let fur=t?'#f3e6cc':'#211e23';if(t||r)add(side+'Arm',[{...ball(fur,[0,-.014,0],[.144,.122,.154],false),ridges:{n:20,rows:8,deep:.016}}],'fur')
 if(b||r||h||w)add(side+'Arm',[ball(base,[0,r?.067:.006,0],[.14,.102,.157],false),box(trim,[0,.025,.139],[.08,.008,.008],0,false),...(b?[spike([.06,.074,0],[.109,.189,.033])]:[])])
 if(r||h||w)add(side+'Forearm',[{shape:'tube',tone:r?steel:base,at:[0,-.03,0],to:[0,-.247,0],r:[.103,.063],ridges:{rows:7,deep:.011}}]);if(h)add(side+'Shin',[ring(frost,[0,-.018,.101],.052,.008)],'glow')}
 if(!w&&!t)for(let [x,y,z] of [[.122,.08,.18],[.096,-.03,.176],[.079,-.133,.158]].slice(0,d||h?1:3))chest.push(ball(trim,[x,y,z],[.055,.055,.02]),b?{...spike([x,y,z],[x,y,z+.087],'#fff6a1'),matter:'glow'}:{...ball(h||d?frost:steel,[x,y,z+.013],[.045,.045,.02]),matter:h?'glow':'metal'})
 if(h)chest.push(box(trim,[.062,.001,.155],[.023,.109,.011],-32),box(trim,[0,-.132,.151],[.029,.064,.012],0,false))
 if(w){chest.push(ball(ink,[0,.009,.177],[.107,.107,.023],false),ring(gold,[0,.009,.196],.105,.01),{...ring(sun,[0,.009,.201],.083,.008),matter:'glow'},box(gold,[.121,.083,.143],[.009,.093,.018],-40));a.marks=['leftShin','rightShin','leftForearm','rightForearm'].map(on=>({on,at:[0,-.155],side:'front',size:.11,shapes:[{d:'M50 0V100M15 6L85 48L50 70L13 50L83 7M30 90L50 72L70 90',line:sun,width:7,matter:'glow'}]}))}
 if(chest.length)add('chest',chest);return JSON.stringify(a)
}
export const hook={hours:5,eligible:p=>p.voyage.thorHours>=5}
export const last=['Destroyer Armor','Dormammuverse','1977 Hulk','Default','Herald of Thunder','Eclipse Warden'].map((name,i)=>{let category=['Comics','Standalone','Standalone','Rivals','Rivals','GWCOG'][i],original=i===5,shaderProfile=i===2||original?'pbr_realistic':'cel_comic';return {name,category,categoryId:category,id:'thor_'+category.toLowerCase()+'_'+name.toLowerCase().replaceAll(' ','_'),slot:22+i,isDefault:false,isUnlocked:true,isGwcogOriginal:original,eligible:original?hook.eligible:null,unlockCondition:original?'5 hours as Thor':null,gannoidsValue:0,weaponLoadout:original?'stormbreaker':'mjolnir',shaderProfile,visualOverride:{shaderProfile,thorCut:21+i,modelRef:cut(i)},description:['Living Uru','Dark Dimension','Viking warrior','Asgardian warrior','Cosmic king','Solar eclipse'][i]+' • '+(original?'Stormbreaker':'Mjolnir'),firstAppearance:['Comics','Dark Dimension','1988','2024','2024','GWC'][i]}})
