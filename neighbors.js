import {smokedPanel} from './colliderUI'
import {news} from './townNews'
let edition=-1,visits=0
import {sound} from './heroMix'
const clips=["cdn/value.546f57fd4f280b78ce971d4589f3061e0945f23beef0836e0db36a1c9fac6ae1.mp3", "cdn/value.dcc23dae4337f399a867851cd4a1398efd2d57f7b8f0a7744e6e04ba6b5b9d6d.mp3", "cdn/value.138bf090c75d79ea306238abc103e604fc279609c9c39262dca3fc4a4af565fa.mp3", "cdn/value.e9397546df463410d369a190cfd5e81d6f510a7e93126ab323090ccc317761ba.mp3", "cdn/value.5fd55df68a4b56fdbc42372e7c345390b7a7781db2478fa49358a0f0e41a5258.mp3", "cdn/value.fa9b6561718768f0ea4dc842d5bac070d3885a45a937e4f5c0acf37bd54c9f70.mp3", "cdn/value.21286b7f68f65d82d1cc94d6e78c16d31be5e5a2e84c08032b5d2a06a274d7e1.mp3", "cdn/value.79f489f06c947b45b5a73aefe5b38fb7c67580b9104bbd290efa10ef0b212508.mp3", "cdn/value.584bf22acc39355c546001c49283649cfe5362f6ab42a71d3ae1d9a0117fe7db.mp3", "cdn/value.ed861b760b0be6d94b7a3e32c07d4a4249856805ecf8cde6d8030dba8c74ed80.mp3", "cdn/value.c485174eeb59267aa6d683fa14ff58322bdd487789a3febe5dcefcaf3bc95963.mp3", "cdn/value.ce6f99fea5abcbba21ea0d2305143985e634a4e487c26d12537ddd0c0a15a6aa.mp3", "cdn/value.996e514d4481561c82bef8606fed3d5e17e68e8093950adadb7721142732e453.mp3", "cdn/value.623899ac15ee5cbdd893de2a1c7f9d1d93bb14f3257b82fe779631ee60906eab.mp3"],words=["Morning, Chief. They opening the beach today?", "Chief Brody, you hear anything about that missing boat?", "Quint! You still owe me for that propeller.", "Hey, Quint. Taking the Orca out today?", "Get down! Somebody's shooting!", "Run! Get off the street!", "You're bleeding! Sit down a minute.", "Hey! Slow that thing down!", "They're charging a dollar for a cup of chowder now.", "I told him to take the early ferry.", "Tide's coming in. Better move the towels.", "That fog burned off quick this morning.", "Put that gun away!", "Get out of the water! Shark!"]
clips[14]='cdn/value.46b019af8f10060651d35b1a9fc890c6f823b6bbb914f75927e6fe42374e434c.mp3';clips[15]='cdn/value.f77f0e303540a3c3979bb051baa91bcc5552a0307d60379f38af5f5b435d1ba3.mp3'
words[14]='Quint! Watch where you point that harpoon!';words[15]='Get clear of the line!'
let previousClip,previousWords,talker,voice,label,next=0,stop=0,round=0,prior=0
const heard=[],toggle=[],second=[["Chief, is it safe to swim yet?", "cdn/value.8a142e1188f688c2bd88cca2c8494af3f3d7ec10e750ebb62a796dc51ba6626d.mp3"], ["Any news from the harbor, Chief?", "cdn/value.889e7450030bef30f05946525d96d02b339556556cf76a165820fa2e8ef42997.mp3"], ["Quint! That engine still knocking?", "cdn/value.5f8f603966237920e1774684128d197ff9ea25f057862655d77c639a2151bcd4.mp3"], ["Quint, how's the fishing been?", "cdn/value.264923ffbbbea0cf0f967305794e452eda6b83b80e3d8a170236a844a6d6a2c3.mp3"], ["Shots! Get behind the car!", "cdn/value.2be832cd1db5ba29304f05e0a56ab23362c800d52ecefb8414d36f2686337a79.mp3"], ["Somebody call the police!", "cdn/value.69aa22c0392d895a9f6935b08dbfb99205120e6883bce368a6092afea233723c.mp3"], ["You need a doctor, pal!", "cdn/value.e9986c5e232997028f73f0352e54ddf76f37bd176884ee4ecda43f9348b253ba.mp3"], ["Watch it! People live here!", "cdn/value.f9f7f7b2129adb1cc853c5bad3df39669829f9343818832e6fd3d74214638769.mp3"], ["You seen the price of lobster?", "cdn/value.5f9e9f5c09c9910d821fbe3b757223ccf0a441fc20980da0786783629dca9150.mp3"], ["He'll miss the last boat home.", "cdn/value.2dde73bc62b498a2b2a15e5f00467bf4ec4a3a206d9b5fbb1040f9627afaa0e1.mp3"], ["We'll be ankle deep here soon.", "cdn/value.7eee1d1cddcd3e99c0b4a41c71512c74ddf886e49891d5d9afaf151d20d57b37.mp3"], ["I can see the lighthouse again.", "cdn/value.940aaf54c541ec26d7dbcedb5b5d868d385d930ed581dae8d6314ad3fb4783a8.mp3"], ["Easy now! Lower that thing!", "cdn/value.79b810371a4adf93bd8797400d7c28f2c6d1fc6c0402fa18c94d592588d472f1.mp3"], ["Fins! Everybody out!", "cdn/value.0cd390934f261aa59e22053aee2306c1750d5785028e739fa46898084eae236b.mp3"], ["Keep that spear away from me!", "cdn/value.bb72e27483f66033954cf20fe3fab48193443e769729ebd0ba37fdcb83418e4d.mp3"], ["Don't get tangled in that rope!", "cdn/value.ea04d42283ba9a27da0533a141f41a4f3790045fd25000201e9e88ce43d1ca13.mp3"]]
function hush(){if(talker?.at)talker.listener=null;if(label)destroy(label);label=null;voice?.stop(.12);if(talker?.['avatar/mood']){let f=talker['avatar/mood'];f.on=0;f.n[0]=0;f.more[0]=0}talker=null;voice=null}
export function step(){let now=time.now
 for(let p of having('player','voyage'))if(p.player===me){let v=p.voyage;if(v.story||v.mode!==3||!v.inGame||v.hp<=0){if(talker)hush();return}
 const chapter=v.lastAmity||((v.cleared&2)?2:(v.cleared&1)?1:0)
 if(edition!==chapter){if(talker)hush();edition=chapter;next=now;visits=0;heard.length=0}
 if(talker){if(!talker.at||talker.motion?.limp||now>=stop)hush();else if(talker['avatar/mood']){let f=talker['avatar/mood'],a=Math.abs(Math.sin(16*now)*Math.cos(7*now))*.62;f.on=3;f.n[0]=a;f.more[0]=a*.45}}
 let ride=v.seat,origin=ride||p,shot=now-(p.shotAt??-10)<.65,urgent=shot||v.boss>0||ride?.pace>8
 if(now<next&&(!urgent||prior>now))return
 let nearOne=null,dist=urgent?17:7
 for(let t of near(origin,dist,'locals')){if(t.motion?.limp)continue;let d=Math.hypot(t.at.x-origin.at.x,t.at.z-origin.at.z);if(d<dist){dist=d;nearOne=t}}
 if(!nearOne)return
 let t=nearOne,female=t.size.y<1.63||Math.abs(t.size.y-1.684)<.01||Math.abs(t.size.y-1.758)<.01,idx=female?1:0
 let line=shot&&v.hero===1?14+idx:shot?4+idx:v.boss>0?13:ride?.pace>8?7:p.shoulder?12:t.afraid>now?4+idx:-1
 if(line<0){
 // Keep immediate danger and medical warnings; choose the least recently heard matching local next.
 if(visits&&v.hp<32&&now>(heard[6]??-100)+53)line=6
 else if(visits%4===3)line=8+idx
 else {
 let best=Infinity
 for(let i=0;i<news.length;i++){
 let [era,text,file]=news[i];if(Number(era)!==chapter||i%2!==idx||file===previousClip)continue
 let addressed=text.startsWith('Chief')?0:text.startsWith('Quint')?1:-1
 if(addressed>=0&&addressed!==v.hero)continue
 let score=(heard[16+i]??-1000)+(addressed<0?1:0)
 if(score<best){best=score;line=16+i}
 }
 if(line<0)line=8+idx
 }
 visits++
 }
 if(now<(heard[line]??-100)+14)return
 const takes=line>=16?[news[line-16].slice(1),news[line-16].slice(1)]:[[words[line],clips[line]],second[line]],pick=toggle[line]?1:0
 const different=([text,file])=>file!==previousClip&&text!==previousWords
 const index=different(takes[pick])?pick:1-pick
 if(!different(takes[index]))return
 hush();let [word,clip]=takes[index];previousClip=clip;previousWords=word;toggle[line]=index===0;heard[line]=now;next=now+(urgent?6:11+Math.random()*6);prior=now+3;stop=now+(line>=16?4.6:3.1);talker=t;t.listener=line<8||line>=12?p:null;t.addressUntil=stop;t.lastRemark=word;if(!t['avatar/mood'])t['avatar/mood']={on:3}
 if(clip)voice=sound(clip,t,{group:'voice',gain:1.38})
 if(!p.voyage.hideDialogue)label=spawn({style:'position:absolute;bottom:17%;left:50%;transform:translateX(-50%);max-width:84%;'+smokedPanel+'padding:6px 13px;color:#fff9df;font:600 15px Arial;text-align:center;border-radius:3px',text:word})
 }}
