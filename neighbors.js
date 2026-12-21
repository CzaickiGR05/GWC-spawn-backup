import {sound} from 'lib/sound'
const clips=["cdn/value.546f57fd4f280b78ce971d4589f3061e0945f23beef0836e0db36a1c9fac6ae1.mp3", "cdn/value.dcc23dae4337f399a867851cd4a1398efd2d57f7b8f0a7744e6e04ba6b5b9d6d.mp3", "cdn/value.138bf090c75d79ea306238abc103e604fc279609c9c39262dca3fc4a4af565fa.mp3", "cdn/value.e9397546df463410d369a190cfd5e81d6f510a7e93126ab323090ccc317761ba.mp3", "cdn/value.5fd55df68a4b56fdbc42372e7c345390b7a7781db2478fa49358a0f0e41a5258.mp3", "cdn/value.fa9b6561718768f0ea4dc842d5bac070d3885a45a937e4f5c0acf37bd54c9f70.mp3", "cdn/value.21286b7f68f65d82d1cc94d6e78c16d31be5e5a2e84c08032b5d2a06a274d7e1.mp3", "cdn/value.79f489f06c947b45b5a73aefe5b38fb7c67580b9104bbd290efa10ef0b212508.mp3", "cdn/value.584bf22acc39355c546001c49283649cfe5362f6ab42a71d3ae1d9a0117fe7db.mp3", "cdn/value.ed861b760b0be6d94b7a3e32c07d4a4249856805ecf8cde6d8030dba8c74ed80.mp3", "cdn/value.c485174eeb59267aa6d683fa14ff58322bdd487789a3febe5dcefcaf3bc95963.mp3", "cdn/value.ce6f99fea5abcbba21ea0d2305143985e634a4e487c26d12537ddd0c0a15a6aa.mp3", "cdn/value.996e514d4481561c82bef8606fed3d5e17e68e8093950adadb7721142732e453.mp3", "cdn/value.623899ac15ee5cbdd893de2a1c7f9d1d93bb14f3257b82fe779631ee60906eab.mp3"],words=["Morning, Chief. They opening the beach today?", "Chief Brody, you hear anything about that missing boat?", "Quint! You still owe me for that propeller.", "Hey, Quint. Taking the Orca out today?", "Get down! Somebody's shooting!", "Run! Get off the street!", "You're bleeding! Sit down a minute.", "Hey! Slow that thing down!", "They're charging a dollar for a cup of chowder now.", "I told him to take the early ferry.", "Tide's coming in. Better move the towels.", "That fog burned off quick this morning.", "Put that gun away!", "Get out of the water! Shark!"]
clips[14]='cdn/value.46b019af8f10060651d35b1a9fc890c6f823b6bbb914f75927e6fe42374e434c.mp3';clips[15]='cdn/value.f77f0e303540a3c3979bb051baa91bcc5552a0307d60379f38af5f5b435d1ba3.mp3'
words[14]='Quint! Watch where you point that harpoon!';words[15]='Get clear of the line!'
let talker,voice,label,next=0,stop=0,round=0,prior=0
const heard=[]
function hush(){if(talker)talker.listener=null;if(label)destroy(label);label=null;voice?.stop(.12);if(talker?.['avatar/mood']){let f=talker['avatar/mood'];f.on=0;f.n[0]=0;f.more[0]=0}talker=null;voice=null}
export function step(){let now=time.now
 for(let p of having('player','voyage'))if(p.player===me){let v=p.voyage;if(v.mode!==3||!v.inGame||v.hp<=0){if(talker)hush();return}
 if(talker){if(!talker.at||talker.motion?.limp||now>=stop)hush();else if(talker['avatar/mood']){let f=talker['avatar/mood'],a=Math.abs(Math.sin(16*now)*Math.cos(7*now))*.62;f.on=3;f.n[0]=a;f.more[0]=a*.45}}
 let ride=v.seat,origin=ride||p,shot=now-(p.shotAt??-10)<.65,urgent=shot||v.boss>0||ride?.pace>8
 if(now<next&&(!urgent||prior>now))return
 let nearOne=null,dist=urgent?17:7
 for(let t of near(origin,dist,'locals')){if(t.motion?.limp)continue;let d=Math.hypot(t.at.x-origin.at.x,t.at.z-origin.at.z);if(d<dist){dist=d;nearOne=t}}
 if(!nearOne)return
 let t=nearOne,female=t.size.y<1.63||Math.abs(t.size.y-1.684)<.01||Math.abs(t.size.y-1.758)<.01,idx=female?1:0
 let line=shot&&v.hero?14+idx:shot?4+idx:v.boss>0?13:ride?.pace>8?7:p.shoulder?12:t.afraid>now?4+idx:-1
 if(line<0){let intro=(v.hero?2:0)+idx;line=now>(heard[intro]??-100)+65?intro:v.hp<32&&now>(heard[6]??-100)+53?6:8+idx+2*(round++%2)}
 if(now<(heard[line]??-100)+14)return
 hush();heard[line]=now;next=now+(urgent?6:11+Math.random()*6);prior=now+3;stop=now+3.1;talker=t;t.listener=line<8||line>=12?p:null;t.addressUntil=stop;t.lastRemark=words[line];if(!t['avatar/mood'])t['avatar/mood']={on:3}
 if(clips[line])voice=sound(clips[line],t,{group:'voice',gain:1.38})
 label=spawn({style:'position:absolute;bottom:17%;left:50%;transform:translateX(-50%);max-width:84%;background:#07151ed9;padding:6px 13px;color:#fff9df;font:600 15px Arial;text-align:center;border-radius:3px',text:words[line]})
 }}
