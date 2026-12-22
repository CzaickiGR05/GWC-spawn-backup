import {heir} from './heir'
const iron='#353943',silver='#c4cbd2',ink='#15161a',red='#a11325',hide='#533728',teal='#377084',cream='#e4e2de'
export const vanaheimHair={like:'parted waves',long:1,bangs:.5,tone:'#a67b4e',tone2:'#d3ae7a'}
function tailor(k){
 const a=JSON.parse(heir.person),[pants,boot,mail,top,belt,cuff,rim]=a.wear,heavy=k>=9,arena=k===7||k===8,bronze=k===4,trim=bronze?'#ac8858':silver
 const ball=(tone,at,r,mirror=false)=>({shape:'ball',tone,at,r,mirror}),box=(tone,at,size,z=0,mirror=false)=>({shape:'box',tone,at,size,turn:[0,0,z],mirror}),line=(tone,points,r,mirror=false)=>({shape:'curve',tone,points,r:[r,r],mirror}),add=(name,on,shapes,matter='metal')=>a.also.push({name,on,shapes,matter,blend:0})
 if([2,3,4,6,9,10].includes(k))a.hair=vanaheimHair
 if(k===1||k===7||k===5)a.hair={}
 if(k===2||k===3)a.beard={like:'stubble',length:.009,tone:'#926a45'}
 if(heavy||bronze||k===6)a.beard={like:heavy?'long beard':'full beard',length:heavy?.175:.037,wide:.85,moustache:.93,tone:heavy?'#694628':'#835633'}
 if(heavy)Object.assign(a.body,{bulk:1.21,wide:1.18,belly:k===9?.96:.55,waist:.12,muscle:.59})
 let {shapes}=a.also[0];a.also=[]
 if([1,3,4,6,7,8].includes(k)){
 let arm=k>4,base=k===3?'#202e4a':bronze?'#393432':'#23262b';top.tone=base;top.matter=arm?'leather':'metal';top.seamTone=trim;boot.trim=trim;rim.tone=arm?hide:k===3||k===1?red:trim;cuff.tone=arm?hide:ink
 mail.print={kind:'scales',size:.024,tone:bronze?'#65605c':'#d3dae3'};mail.tone=bronze?iron:'#717781'
 a.wear=[pants,boot,...(arm?[]:[mail]),top,belt,cuff,rim];pants.tone=base
 if(k===3){pants.seams='knees';pants.seamTone=red;add('Piping','leftLeg',[box(red,[.097,-.19,0],[.006,.186,.012])]);add('Piping','rightLeg',[box(red,[-.097,-.19,0],[.006,.186,.012])])}
 let plates=shapes.slice(0,arm?4:12).map((o,i)=>({...o,tone:[ink,trim,bronze?'#775632':'#646f7d',trim][i%4]}))
 if(!arm)plates.push(...shapes.slice(12),line(trim,[[.125,.129,.11],[.055,.08,.15],[.014,.013,.14],[.009,-.116,.11]],k===3?.012:.006,true),box(trim,[0,-.14,.107],[.054,.017,.012]))
 else {top.strapTone=hide;top.strapWide=.06;plates.push(line(hide,[[.16,.14,.077],[.085,.051,.169],[0,-.017,.148],[-.123,-.161,.096]],.027),box('#b29362',[.046,.023,.169],[.035,.024,.009],42));a.wear.push({kind:'band',on:'arm',tone:hide,wide:.041,matter:'leather'})}
 if(bronze||arm)a.wear.push({kind:'skirt',shape:'strips',hem:'thigh',flare:.14,tone:bronze?'#383235':ink,tone2:'#342c29',trim:bronze?trim:hide,matter:'leather'})
 if(arena){add('Sakaar guard','leftArm',[ball(iron,[0,-.028,0],[.123,.11,.129]),ball(teal,[0,-.002,0],[.126,.106,.131]),box('#7198a2',[0,.033,.102],[.084,.008,.012],-13),box(red,[.043,.005,.121],[.012,.052,.009],-19)])
 if(k===7){a.face.paint={look:'war',tone:red,tone2:'#78111a',tone3:red,on:'right'};plates.push(box(red,[-.075,.014,.157],[.015,.104,.008],-25),box(red,[-.046,.026,.16],[.005,.089,.006],-25))}else a.face.paint={look:'bruised',on:'right',tone:'#24181f',tone2:'#39191f'}}
 add('Forged cuirass','chest',plates)
 }
 if(k===1||k===7){let ceremonial=k===1,cap=ceremonial?'#818794':'#334653';let helm=[ball(cap,[0,-.046,-.012],[.126,.099,.136]),box(iron,[0,-.073,.111],[.096,.016,.017]),box(silver,[0,-.042,.119],[.009,.045,.008]),box(cap,[.104,-.122,.049],[.018,.084,.049],10,true),line(silver,[[0,-.092,.133],[.059,-.067,.117],[.107,-.084,.071]],.007,true)]
 for(let i=0;i<4;i++)helm.push({shape:'slab',mirror:true,at:[.129+i*.014,-.011-i*.026,-i*.02],size:[ceremonial?.106:.075,ceremonial?.24-i*.029:.216-i*.033],tone:i%2?cap:silver,turn:[-15,30,-18],d:ceremonial?'M5 100 Q0 27 91 0 Q65 45 60 86 L21 100 Z':'M3 100 L68 0 L99 4 L54 87 Z',thick:.014})
 add('Winged crown','crown',helm)
 if(ceremonial)add('Locks','head',[line('#b18b5c',[[.084,0,-.047],[.113,-.135,-.054],[.102,-.206,-.003],[.133,-.255,.04]],.031,true),ball('#967043',[0,-.116,-.084],[.116,.153,.057])],'hair')}
 if(k===2||k===5||k===9){let casual=k===2; a.wear=[pants,casual?{...boot,top:'ankle',tone:hide,trim:'#744e35'}:{kind:'shoes',tone:'#363636',trim:'#aaa497'}, {kind:'top',fit:casual?.1:.32,neck:'crew',sleeve:'short',tone:heavy?'#e6d2ad':casual?'#132849':red}];if(casual){pants.tone='#202735';belt.tone=hide;a.wear.push(belt)}}
 if(k===5){let tomato='#cf2430';for(let [on,y,h,w] of [['chest',.006,.209,.068],['hips',.014,.236,.077]]){
 let foam=[ball(tomato,[0,y,.034],[.15,h,.16]),ball('#edb162',[.119,y,-.033],[w,h,.159],true),ball('#ffcf87',[.12,y,.06],[w*.91,h,.106],true)]
 for(let i=0;i<5;i++)foam.push(ball(i%2?'#69952d':'#aac843',[.105+.01*Math.sin(i),y+.13-i*.065,.152-.005*(i-2)**2],[.029,.049,.033],true))
 foam.push(line('#ffcb16',Array.from({length:19},(_,i)=>[.053*Math.sin(i*Math.PI/6),y+.158-i*.0176,.199-.00074*(i-9)**2]),.019))
 add('Bun '+on,on,foam,'plastic')}
 add('Soft waist','belly',[ball(tomato,[0,0,-.061],[.146,.148,.135]),ball('#efb669',[.116,0,-.105],[.063,.151,.147],true)],'plastic');add('Frank hood','head',[ball(tomato,[0,.023,-.069],[.134,.186,.105]),ball(tomato,[.111,-.042,.019],[.034,.16,.098],true),ball(tomato,[0,.108,0],[.128,.067,.113])],'plastic')}
 if(k===9){pants.fit=.69;pants.tone='#3b403d';pants.print={kind:'tartan',size:.107,tone:'#998565'};a.face.glasses={shape:'square',tone:ink,lens:'#121019',clear:0,size:1.22};a.wear.push({kind:'top',open:1.45,fit:.71,sleeve:'long',neck:'v',tone:ink,trim:cream,matter:'knit',print:{kind:'argyle',tone:cream,size:.055}},{kind:'gloves',fingerless:true,tone:'#2a292b',matter:'knit'})}
 if(k===10){a.wear=[pants,{...boot,tone:cream,trim:red},{...mail,tone:ink},{...top,tone:cream,hem:'ribs',seamTone:red,collarTone:ink},{kind:'gloves',tone:ink},{kind:'plate',on:'forearms',tone:cream,trim:red},{kind:'plate',on:'arms',tone:cream,trim:iron},{kind:'plate',on:'shins',tone:cream,trim:ink},{kind:'belt',tone:cream,trim:red,wide:.08}];add('Mission patch','chest',[ball(cream,[.107,.038,.177],[.065,.068,.014]),{shape:'ring',at:[.107,.038,.194],turn:[90,0,0],tone:ink,r:.048,thick:.005},...[[.092,.035, .008,.066,-25],[.128,.048,.007,.049,0],[.111,.028,.027,.006,0]].map(([x,y,w,h,r])=>box(ink,[x,y,.198],[w,h,.006],r)),box(red,[.134,-.031,.145],[.012,.051,.013],-35,true)]);add('Quantum dial','leftForearm',[box(iron,[0,-.21,.071],[.052,.043,.014]),ball('#75e6ff',[0,-.21,.087],[.031,.031,.01])]);add('Side lights','hips',[box(red,[.129,.057,.052],[.027,.009,.033],17,true)],'glow')}
 return JSON.stringify(a)
}
export const realms=['Asgardian Ceremony','Midgard Banishment','First Assembly','Vanaheim Battle','Hot Dog Costume','Surtur Vanquishment','Gladiator','Ragnarok','The Dude','Time Heist'].map((name,i)=>{let cut=i+1,weaponLoadout=cut<9?'mjolnir':'stormbreaker',shaderProfile='pbr_realistic';return {id:'thor_mcu_'+name.toLowerCase().replaceAll(' ','_'),name,category:'MCU',categoryId:'MCU',slot:i+2,isDefault:false,isUnlocked:true,weaponLoadout,shaderProfile,visualOverride:{shaderProfile,thorCut:cut,modelRef:tailor(cut)},firstAppearance:String([2011,2011,2012,2013,2016,2017,2017,2017,2019,2019][i]),description:['Coronation silver','Mortal exile','Battle of New York','Weathered bronze','Team Thor','Fire demon hunter','Champion of Sakaar','Awakened thunder','New Asgard','Quantum Realm'][i]+' • '+(cut<9?'Mjolnir':'Stormbreaker')}})
