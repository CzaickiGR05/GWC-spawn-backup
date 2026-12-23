import {hiker} from './summitRig'
import {playerCube} from "./blockMan"
import {forgeOne,forgeBody} from "./heroForge"
import {capKey,hint,heading} from './chrome'
import {killer} from "./friday"
import {beast} from './eddie'
import {regalia} from './thunder'
import {green} from './gamma'
import {forge} from './monger'
import {quarterback} from './gridRig'
import {statue} from './moonRig'
import {mannequin} from "./mercRig"
import {wings} from "./feathers"
import {strap} from "./strap"
import {edition} from './printRun'
import {suit} from './iron'
import {spawnSpider} from './spiderBody'
// A long lens keeps the head-on turntable and the small off-axis portrait camera aligned.
// The latter is a separate rig behind the opaque collection panel, photographed without the HUD.
import {rigs} from './actors'
import {loftOf} from './loft'
import {animate} from './wings'
import {costume} from './outfits'
import {pose} from 'lib/motion'
export const schema='bool',local=true
const lehighReframe=new Map()
const amityPortraits=new Map()
const cache=new Map(),forgedBust=new Map(),pending=new Set()
const stock=['cdn/value.fedda4375c94c03efda084e567954b6acdba051b7a444132f547b4605793ce01.webp','cdn/value.5140b201d7dc5bf455ff32b56f536396de7b9b62d45ffcf7e708ba417da850f4.webp','cdn/value.251decf6eaae9cbcca050d53e9cce2d6f2ad66506a2844951e4044fd9259eace.webp']
// Same turntable lens, .94 inspection and 3/4 yaw, cropped 448 × 384 from the 3D stage.
// Quint: 584 x 511 crops from close inspection with the full rig, never the distant background double.
const proofs={
 "spiderman_comics_spiderverse_aracnido":"cdn/value.f52328bb2d647cf8718966a6c0abe31daa67f71099c8e0bcfad85d187f542381.webp",
 "spiderman_comics_spiderverse_ghost_spider":"cdn/value.e5a695dc8c00aeff2afa5e34f8cbd3c30cd19e6f7e9b38e3ce3935f7c15280eb.webp",
 "spiderman_comics_spiderverse_spider_mite":"cdn/value.eaa1101279653faa124fab2a8e86b4f848a3927b32e82e2dd139f824bd2b10d4.webp",
 "spiderman_comics_spiderverse_star_spider":"cdn/value.1911c88da24b231cb5c0fafd1d6d488ef0fa558c778a654efbc94642e7a2aaad.webp",
 "spiderman_fanfilms_goblins_last_stand":"cdn/value.691585d88ae7355cd7f071839fa11f3d6ba725b13bc044f8e4ec22ad864612a1.webp",
 "spiderman_fanfilms_lotus":"cdn/value.d195f2095b5d60b685e1041ec5eb9a8c9f542b15b4030a89b4dc3de7f3b605c3.webp",
 "spiderman_fanfilms_1969":"cdn/value.9f16ed17093b07188216b6492a2bcf534c26db898d8c409f2dcc1286604a5840.webp",
 "spiderman_1602":"cdn/value.c34777e84845a20adee9be2ebfdacd17db632a03b40d47a245ff02bfb56a4c42.webp",
 "spiderman_poison":"cdn/value.42ea31bf81b48ceb85bbfa64a8268c707aabc551bb2ec23a1621876e1505d57a.webp",
 "spiderman_super_stories":"cdn/value.e6ba65260ad02ccb9cf6868390665eb5bf453a111db0df8a6799b0dad9579a7b.webp",
 "spiderman_personalized_dvd":"cdn/value.99e6c89eeb5faaa95393ee89242ab5268b3e4be8b5443652b042897b5cc2ccf5.webp",
 "spiderman_marvel_tokon":"cdn/value.8cec6c118d86ba44ba063d553f7cc0f7f1038beb6a2f3d5d22001c5a09d944d9.webp",
 "spiderman_reilly_classic":"cdn/value.06d198f721ef93df94dba1b470dc1d8f944504a35e02e6c896a5c511374c4e7a.webp",
 "spiderman_reilly_carnage":"cdn/value.9e30ccc487e860c347cf5e0e19e7ed077866415f2e65f1daf5e391707e2a3856.webp",
 "spiderman_reilly_chasm":"cdn/value.8a348bf656d7e05559cac34aaa8758b4e7f5cd460e24ab12c114fbfbf8ee2d6e.webp",
 "spiderman_comics_spiderverse_uk":"cdn/value.7b3e477a3d00e445a20bd5f4fe8769b8d04714da7b794506056fec7a08361e4d.webp",
 "spiderman_comics_spiderverse_spiders_man":"cdn/value.0a221d1e6175d5ac3f5887718bf4f45f65be81736c2ac9e14c392388a768a5b4.webp",

 "spiderman_comics_bagley":"cdn/value.c39e7b929a1941719f9029f9614f9e2f319ddf45304fc45403082e153b43b9f7.webp",
 "spiderman_comics_black_suit":"cdn/value.59affefb0371d4e8dd6d6f1df4bf3b5a25f585b288062d35db145b74d91338b3.webp",
 "spiderman_comics_scarlet":"cdn/value.0d3400bf47f1f42a5571806582fefdf93acb626ccf9ba8fbb78ea7aae8fe5db3.webp",
 "spiderman_comics_iron_spider":"cdn/value.94de2a3a674eeb14a6f44262d1a4d28765bdcda11afef1a5895434ee2a59bb11.webp",
 "spiderman_comics_fantastic_four":"cdn/value.1d9554d34f442cbff91a814ce842d2836042ec96ceac7f9cf18c283918967f7e.webp",
 "spiderman_comics_arcane":"cdn/value.6328d5c909825c11e80b1bc9c2aac37191bb35a9cd21b9abefbe9672302ed068.webp",
 "spiderman_comics_bombastic_bagman":"cdn/value.820de27fe44cc603c26abbe3d3dbd19155777e655546cdb1530e32ed4e88d690.webp",
 "spiderman_comics_cyborg":"cdn/value.5f9b765e7291624a1ed9e94d6a5f778f8056f35c639bf87224391db8829dc05b.webp",
 "spiderman_comics_cosmic":"cdn/value.3eda5eeb9dcb767f6bc318f3c33132142d1443cf625d289091485a93df75f990.webp",
 "spiderman_spider_kid":"cdn/value.1c9c41fc7f376f65dd069c981fcf1d73f5a2aa3b9a2c598617c803588704c382.webp",
 "spiderman_insomniac_undies":"cdn/value.1543caba1e2189a9db195aeb4f3743d881afcb014b3dc775c0b5f57042d54f5e.webp",
 "spiderman_insomniac_anti_ock":"cdn/value.cde498cdb088e4de21c55d67d45c393c070a85fa1954b63b8e118501cdca93f0.webp",
 "spiderman_insomniac_velocity":"cdn/value.88c766e8d35f6f1e1d337302509817b720aba3a70af2fe5f0a52c6ed0af1b1d8.webp",
 "spiderman_insomniac_2_0":"cdn/value.52861fbc586e4c5fec2ca25cc68b075f331c6b90b796dff161867b2805e061db.webp",
 "spiderman_insomniac_symbiote":"cdn/value.24bc18aac316d9c782491acf97e917f256346a11928e9f7cdc231ba1332ad8a2.webp",
 "spiderman_insomniac_anti_venom":"cdn/value.32426764477f6875300b481d6d571750784ebaee5752b2538f604d2b57e678dc.webp",
 "spiderman_rivals_default":"cdn/value.4e1dfe0927ecae48f93a463be715ad8636ef76b7a849c4546507ed01a9d5cfe9.webp",
 "spiderman_rivals_bag_man_beyond":"cdn/value.d12360b256e5868e1f53a35f4d5c428638b1b1f947adac45961893ef4667d4ff.webp",
 "spiderman_comics_ditko":"cdn/value.d8cd59c9906163545c4303b8bb10da26a1eee644c8e1055b501279707096d75c.webp",
 "spiderman_comics_mcfarlane":"cdn/value.fd1f32a347cfe89b174490beea4b904c244363255dc084de83b13efb1e23338d.webp",

 "spiderman_spectacular_black_suit":"cdn/value.6f7811cb70c2b283d9e0374ef935f781890cbcac3d3a0aef109641fdc4faf1f6.webp",
 "spiderman_unlimited":"cdn/value.5f39bb0ef95d997ca49448a88559719675a1491ca70f2ee3afa9ed5541c55e37.webp",
 "spiderman_spiderverse_robed":"cdn/value.a919475c4acbd54715fc911c10141f9e3d46a6143a5c5581cf36e185169edf88.webp",
 "spiderman_spiderverse_india":"cdn/value.74930ec8ef17048a1dbf4a02a6f1228b14d31f8c16e0989197a83c9988ecce6a.webp",
 "spiderman_insomniac_esu":"cdn/value.0ffaf92994b1ffd48f2ccb9e22feddd626c0c948ad62dcf9463337f7aae28a89.webp",
 "spiderman_insomniac_dark":"cdn/value.00824454fbe130e8a25348407c14fa2741c8e968e3932b3ad59c1f7de51e5f96.webp",
 "spiderman_tasm_winter":"cdn/value.6f7402dab75492bdea2931cc4234e70719138126bf21ba96c1ab060a3067e816.webp",
 "spiderman_what_if_cloaked":"cdn/value.7b91fa0467f2f7179147f32ca24a34615006c78632146c80bd57df1c3f01af05.webp",
 "spiderman_yfn_iconic":"cdn/value.1f92199ecab8175fe803891e4292d8ee12ff825dbb26b2de44b29ff4d3d30e7c.webp",
 "spiderman_yfn_prototype":"cdn/value.bf2fa9c3b671b5b933fe860cc61ee4936a7616ab0878dc33cf9a94df069ceaa7.webp",
 "spiderman_yfn_dusk":"cdn/value.49ba646f0a2450af8600145902ebc35d219d8b503a1a99ac759257bed2ef7241.webp",
 "spiderman_yfn_future_foundation":"cdn/value.cae0d4c0067acae52df4402cdfb0a8a8885503b630bc6488ee83ec6e057973fd.webp",
 "spiderman_turn_off_the_dark":"cdn/value.848495c4ef1505a85f74ba0f6f7732d11f662236997e8cca3eebfa9ec4b82841.webp",
 "spiderman_1977":"cdn/value.0ddb71c1d21b922c1ccf4c7644c95882f6feb2074ae00c4504e22388d5168a43.webp",
 "spiderman_1967_show":"cdn/value.4a4fd3b3cc0cb8542784b0ff98bf0d6acc20abfaa11ebab4a9a34cec03c40a9e.webp",
 "spiderman_spectacular_classic":"cdn/value.ddc3e34279b3e44ccf916b5f70e457482a3002197871815fa34041b92f64b58d.webp",

 "spiderman_mcu_night_monkey":"cdn/value.0fe01ec2202abf43e17ebe0210eb9d973d29e06091757505f67957c4fd58d45a.webp",
 "spiderman_mcu_upgraded":"cdn/value.2cd1b976e54dfef2bd470a08a6ecd78ede5d0e925cb48ebbb5d3bf876360d0a2.webp",
 "spiderman_mcu_inside_out":"cdn/value.941185393d360787e86763ac2c9d2b59ae3bbe4f8bf099996dfbc3b03143a372.webp",
 "spiderman_mcu_integrated":"cdn/value.60626e955d6a13d709c6dc0d32199afe7a554d9ae271dd5380984a602d0ab5ba.webp",
 "spiderman_mcu_parker_unknown":"cdn/value.c965d9eaea12f7e42377da8cfe8e0ec12a0651f4528770f3d309a7e39dcf0faa.webp",
 "spiderman_mcu_fresh_start":"cdn/value.31648c1ff5b9256ac3dec02ccddc4a013d31dadd3228cc9ac9482662befdec11.webp",
 "spiderman_mcu_civil_war_bts":"cdn/value.323c08fd4e41efeb24ac0677a4158ac398074b5e4e4f29178736e7fbf6a763cd.webp",
 "spiderman_tasm_tasm2":"cdn/value.7a1e90cc6b7bc65a6b39fb1a8c52dc7831811a84ee8fc5b546116eaca424ce2e.webp",
 "spiderman_tasm_tasm":"cdn/value.73d3ba54c1ba5793d830c8aa528b0911799afbce1ef9c0a3491faeb9f12a6cf9.webp",
 "spiderman_tasm_homemade":"cdn/value.88c4c8b36f64adf5febefb80e064e7daf87abe3606eec31a597d094390203e80.webp",

 "spiderman_raimi_friendly_neighbor":"cdn/value.77e427ed6a382912ea481dabedde5702ca2ca050823392cb2fc3016f5148a102.webp",
 "quint_default": "cdn/value.fd1cabb91d72f8955b2bfd27fe9a646f27b477ebcfefe38a86f9e31ff90650f7.webp",
 "quint_bandana": "cdn/value.c022ade4db1c570cc555501b29f94698ab96f3952716ae0b32d00e2c37f48760.webp",
 "quint_cozy": "cdn/value.f4d3c073a9f23fb79876ff32ab829112e1435c48daded24d32453f51cea0a396.webp",
 "quint_town": "cdn/value.4a41afc475e8ef7b4777f4e1d865da3e5d5b719d6199e0deba22c36cc3471920.webp",
 "brody_default": "cdn/value.a42a224c9c4b05dc677a2556e2cf67b2e474277e3dc0fe1c20cbbac7ba2a27ed.webp",
 "brody_beach": "cdn/value.2699802d0d888507580b6d105be916bfbe27f4b4893686b7b58065823aec6786.webp",
 "brody_raft": "cdn/value.3c1fc236535631889f011ab5583d0d6b74748a2f2f46aedf58cd30ffd9a09864.webp",
 "brody_patrol": "cdn/value.6bcb5f21029daaa0a9cd21d823bd188104d4a1df753fed43fcea6eea0404f4bc.webp",
 "brody_summer": "cdn/value.1ea8c9fe7282654fce063047c6bbaea466414619c425b4499c006603c6079b3a.webp"
}
import {thorPhotos} from './odinson'
const centeredStudio=new Map()
function needsStudio(i,s){return i===6&&s.id==='cyclops_comics'||i===7&&s.name==='SSR Field'}
export function tileBust(i,s){return s.aesir||needsStudio(i,s)?centeredStudio.get(s):bust(i,s)}
const trailPhotos=new Map([])
export function bust(i,s){if(i===19)return trailPhotos.get(s.id);if(i===3&&s.parkerRefit)return cache.get(s);if(i===7&&s.lehighRefit)return lehighReframe.get(s);if(i<2)return amityPortraits.get(s);if([0,1,6,7,13].includes(i))return forgedBust.get(s);return (i===13&&thorPhotos[s.slot-2])||s.thumbnailAsset||proofs[s.id]||cache.get(s)||(s.isDefault?stock[i]:null)}
function locate(x,y,k){let d=canvas.height*k/(2*Math.tan(.155)),dy=(y-canvas.height/2)*k
 return [(x-canvas.width/2)*k,50-Math.sin(.112)*d-Math.cos(.112)*dy,-Math.cos(.112)*d+Math.sin(.112)*dy]}
function drop(actor){if(!actor)return;if(actor.shield){destroy(actor.shield);actor.shield=null}if(actor.mount){destroy(actor.mount);actor.mount=null}let b=actor.performer;if(b){if(b.heroForge)for(let o of b.shell||[])if(o.at)destroy(o);for(let o of b.bits||[])destroy(o);destroy(b);actor.performer=null}}
function model(slot,i,skin,point,height,turn){
 const person=i>=8&&i!==13||i>=2&&i<6?null:costume(rigs,i,skin)
 if(slot.performer?.avatar&&!slot.performer.heroForge||slot.previewSkin!==skin||slot.fittedPerson!==person){drop(slot);slot.previewSkin=skin;slot.fittedPerson=person}
 let [x,y,z]=point,base=y-height
 if(i>=8&&i!==13&&i!==14){if(!slot.performer)slot.performer=(i===19?hiker:i===18?playerCube:i===17?killer:i===16?beast:i===15?goblin:i===12?green:i===11?forge:i===10?quarterback:i===9?statue:mannequin)([5,x,base,z],turn,skin);slot.performer.at=[5,x,base,z];slot.performer.rotation.y=turn}else if(i>=4&&i<6){if(!slot.performer)slot.performer=suit([5,x,base+.91,z],turn,skin.visualOverride?.mark);slot.performer.at=[5,x,base+.91,z];slot.performer.rotation.y=turn}else if(i===3||i===14){
 if(!slot.performer?.at&&typeof spawnSpider==="function")slot.performer=spawnSpider([5,x,base,z],turn,skin)
 if(slot.performer){slot.performer.at=[5,x,base,z];slot.performer.rotation.y=turn}
 }else if(i===2){Object.assign(slot,{at:{x,y:base+.9,z},size:{y:1.8},rotation:{y:turn},motion:{move:{x:0,z:0}},walk:{move:{right:0}},voyage:{hero:2,hit:0},restStart:time.now});animate(slot)}
 else {let r=rigs[i],center=base+r.height/2
 if(!slot.mount)slot.mount=spawn({fitting:true,passable:true,at:[5,x,base,z],rotation:[0,turn,0]})
 slot.mount.at=[5,x,base,z];slot.mount.rotation.y=turn
 if(i===7&&!slot.shield)slot.shield=spawn({buckler:1+(skin.visualOverride.shield||0),at:[slot.mount,-.37,1.12,-.23],rotation:[0,.54,0],passable:true})
 if(!slot.performer)slot.performer=spawn({...(loftOf(skin)?{loft:loftOf(skin)}:{}),printRun:edition(skin),brine:!!skin.visualOverride?.drenched,heroForge:forgeBody(i,skin),fitting:true,passable:true,at:[slot.mount,0,r.height/2,0],avatar:{grounded:true,sheltered:true,person},rotation:[0,0,0],size:[r.width,r.height,r.width]})
 let b=slot.performer;b.avatar.grounded=true;if(!b.forged)forgeOne(b);if(i===13&&!(skin.aesir&&height>1.6))regalia(b,{},skin,0);if(i===7&&!skin.visualOverride.service)wings(b);if(i===7&&slot.shield)strap(slot.shield,b)
 pose(b,'chest',-.017+.013*Math.sin(time.now*2),.036,0,.56);pose(b,'head',i===1?.123:-.024,.06*Math.sin(time.now*.74),.016,.62)
 }
 return [5,x,base,z]
}
export function cleanup(s){if(s.toast){destroy(s.toast);s.toast=null}drop(s.actor);drop(s.photo);if(s.disc)destroy(s.disc);if(s.cyclo)destroy(s.cyclo);s.closed=true}
function shoot(s,skin,x,y,l){pending.add(skin);let W=canvas.width,H=canvas.height
 createImageBitmap(canvas,{hud:false}).then(im=>{
 const sheet=new OffscreenCanvas(384,336),ctx=sheet.getContext('2d');let sx=im.width/W,sy=im.height/H
 ctx.drawImage(im,(x-l*.5)*sx,(y-l*.4375)*sy,l*sx,l*.875*sy,0,0,384,336);im.close();return sheet.convertToBlob({type:'image/webp',quality:.94})
 }).then(file=>{if(!s.closed&&file?.size){cache.set(skin,URL.createObjectURL(file));if(s.i===19&&s.body?.cut===(skin.visualOverride.summitCut||0))trailPhotos.set(skin.id,cache.get(skin));if(s.i===19&&s.photo?.performer?.cut===(skin.visualOverride.summitCut||0)&&s.photo.previewSkin===skin)trailPhotos.set(skin.id,cache.get(skin));if(s.photo&&(skin.aesir||needsStudio(s.i,skin)))centeredStudio.set(skin,cache.get(skin));if(/^(quint|brody)_/.test(skin.id))amityPortraits.set(skin,cache.get(skin));else if(skin.lehighRefit)lehighReframe.set(skin,cache.get(skin));else forgedBust.set(skin,cache.get(skin));s.refresh=true}else s.failed.add(skin)}).catch(()=>{s.failed.add(skin)}).finally(()=>pending.delete(skin))
}
export function spin(s,dt){
 if(!s.cyclo)s.cyclo=spawn({studioWall:true,passable:true,at:[5,0,22,-240],size:[520,164,.1]})
 let {cx,cy,sw,sh,bx,by,bw}=s.layout,i=s.i,dragon=i===2,z=s.zoom
 let k=Math.max((dragon?1.83:2.32)/sh,(dragon?2.52:1.37)/sw)*(1-z)+Math.max((dragon?.93:.68)/sh,(dragon?1.12:.72)/sw)*z
 if(i===12)k*=1.52;if(i===11)k*=1.92;if(i===16)k*=1.23;let focus=i===17?.98+.75*z:i===16?1.11+.72*z:i===12?1.31+.88*z:i===11?1.62+.84*z:(dragon?.69:.98)+z*(dragon?.19:.50),pos=locate(cx,cy,k)
 if(dragon){pos[0]+=Math.sin(s.angle)*z*.46;pos[2]+=Math.cos(s.angle)*z*.46}
 s.cameraAt=[5,-pos[0],50-pos[1]+60,-pos[2]]
 s.cameraAt[2]+=focus;let at=model(s.actor,i,s.skin,[0,60+focus,0],focus,s.angle),r=dragon?2.53:1.94
 if(!s.disc)s.disc=spawn({plinth:true,at,size:[r,r,r],passable:true});s.disc.at=at
 if(i===13&&s.asgardBatch!==centeredStudio){s.asgardBatch=centeredStudio;s.queue=[s.skin,...s.hero.skins.filter(t=>t!==s.skin)];s.refresh=true;s.age=0}
 if((i===6||i===7)&&s.centerRevision!==centeredStudio){
  s.centerRevision=centeredStudio
  let target=s.hero.skins.find(t=>needsStudio(i,t))
  if(target&&!centeredStudio.has(target)){drop(s.photo);s.age=0;s.failed.delete(target);s.queue=[target,...s.queue.filter(t=>t!==target)];s.refresh=true}
 }
 if(i===19&&s.scoutBatch!==trailPhotos){s.scoutBatch=trailPhotos;drop(s.photo);s.photo={};s.failed.clear();s.queue=[s.skin,...s.hero.skins.filter(t=>t!==s.skin)];s.age=0;s.refresh=true}
 if(!s.photo)s.photo={}
 let next=s.queue[0]
 if(next){
 if(tileBust(i,next)||s.failed.has(next)){s.queue.shift();drop(s.photo);s.age=0;return}
 let spot=locate(bx+(needsStudio(i,next)?(i===6?.145:-.023)*bw:0),by,(i===19?(next.slot===4?1.58:1.32):i===18?1.02:i===17?.83:i===16?1.09:i===12?1.2:i===11?2:dragon?1.19:i===9?.79:i===8?(next.visualOverride.poolCut===30?1.14:[20,24].includes(next.visualOverride.poolCut)?1.04:[9,19,22,29].includes(next.visualOverride.poolCut)?.92:.81):i===4?.78:i===13?.85:(next.quartz||next.lehighRefit)?.71:i===7?.84:i<2?.635:.81)/bw),yaw=Math.PI+Math.atan2(spot[0],-spot[2])-.19
 if(dragon){spot[0]+=Math.sin(yaw)*.44;spot[2]+=Math.cos(yaw)*.44}
 model(s.photo,i,next,[spot[0]-pos[0],spot[1]-pos[1]+60+focus,spot[2]-pos[2]],i===19?(next.slot===4?1.45:1.32):i===18?1.475:i===17?1.66:i===16?1.88:i===12?2.19:i===11?2.43:dragon?.885:i===8?(next.visualOverride.poolCut===30?1.42:[20,24].includes(next.visualOverride.poolCut)?1.57:1.515):i===15?1.62:next.aesir>=11?1.59:next.aesir?1.62:i===13?1.67:(next.quartz||next.lehighRefit)?1.54:i===7?1.66:i>=3?1.55:rigs[i].height-.235,yaw)
 s.age=(s.age||0)+(dt||1/80)
 if(i===19&&s.photo.performer?.cut!==(next.visualOverride.summitCut||0)){drop(s.photo);s.age=0;return}
 if((!s.photo.performer?.heroForge||s.photo.performer.forged)&&(i!==3||s.photo.performer)&&s.age>(i===3?.52:[0,1,6,7,13].includes(i)?.34:i===8?.26:.53)&&!pending.has(next)&&mainCamera.at.space===5)shoot(s,next,bx,by,bw)
 }
}

// Photograph the full mesh at close range behind the opaque cast directory.
// Its existing 0.48 rad lens in studio 3 also supplies the quick-change wheel.
let sitter=null
export function portraitSession(skin){let victor=skin?.id?.startsWith('doctor_doom_'),iron=skin?.id?.startsWith('cyclops_')||victor||skin?.id?.startsWith('iron_man_'),idx=skin?.id?.startsWith('scout_')?19:skin?.id?.startsWith("brody")?0:skin?.id?.startsWith("quint")?1:skin?.id?.startsWith("green_goblin_")?15:skin?.id?.startsWith("spider_gwen_")?14:skin?.id?.startsWith("thor_")?13:skin?.id?.startsWith("mk_")?9:skin?.id?.startsWith("dp_")?8:skin?.id?.startsWith('captain_america_')?7:skin?.id?.startsWith('cyclops_')?6:victor?5:iron?4:3;
 if(sitter&&(!skin||sitter.skin!==skin||bust(idx,skin))){for(let o of sitter.body.bits||[])destroy(o);destroy(sitter.body);destroy(sitter.wall);sitter=null}
 if(typeof spawnSpider!=="function"||!skin||bust(idx,skin)||pending.has(skin)||mainCamera?.at?.space!==3)return
 let w=canvas.width,h=canvas.height,l=Math.min(w,h)*.94
 if(!sitter){
 const d=.68*h/(l*2*Math.tan(.24)),body=idx===19?hiker([3,0,48.66,5-d*2.04],Math.PI-.22,skin):idx===15?goblin([3,0,48.38,5-d-.09],Math.PI-.25,skin):idx===9?statue([3,0,48.46,5-d-.21],Math.PI-.26,skin):idx===8?mannequin([3,0,48.46,5-d],Math.PI-.26,skin):(idx<2||idx>=6&&idx!==14)?spawn({fitting:true,passable:true,at:[3,0,skin.lehighRefit?49.34:idx===7?49.04:idx<2?50-rigs[idx].height*.5+.236:49.01,5-d-(skin.lehighRefit?.11:idx===7?.48:0)],rotation:[0,Math.PI-.29,0],printRun:edition(skin),heroForge:forgeBody(idx,skin),avatar:{person:costume(rigs,idx,skin),grounded:true},size:[rigs[idx].width,rigs[idx].height,rigs[idx].width]}):iron?suit([3,0,49.4,5-d],Math.PI-.29,skin.visualOverride?.mark):spawnSpider([3,0,48.46,5-d],Math.PI-.29,skin)
 if(!body)return
 sitter={i:idx,skin,body,wall:spawn({studioWall:true,passable:true,at:[3,0,50,-12],size:[150,60,.1]}),failed:new Set(),age:0,start:time.now}
 }
 if((!sitter.body.heroForge||sitter.body.forged)&&++sitter.age>6&&time.now-sitter.start>(idx===7?1.65:.28)&&!sitter.failed.has(skin))shoot(sitter,skin,w*.5,h*.5,l)
}

import {goblin} from './osborn'
