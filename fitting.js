import {runner} from "./runner99"
import {parade} from './casterFrame'
import {skeletal} from './wiry'
import {king} from './royalty'
import {wrestler} from './lucha'
import {knight} from './knight'
import {kent} from './kent'
import {sovereign} from './regent'
import {agentModel} from "./doubleO"
import {idol} from "./showboat"
import {matriarch} from './elastic'
import {prints} from './howlettPrints'
import {brawler} from './howlettRig'
import {strongman} from './parrRig'
import {freeman} from './wishRig'
import {gremlin} from './stripeRig'
import {little} from './mogRig'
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
const wardrobePrints=new Map([])
function outfitKey(i,s){if(i===40)return (s.slot===16?"40:ferris3:":"40:gaze1:")+s.id;if(i===3&&s.visualOverride?.cut===96)return '3:incursionRoss2';return i+':'+s.id+(i===38?':knot2':i===27?':gold4':i===29?':royal73':i===28?':bern3':i===26?':radiant2':i===25?':helenSilk4':i===24?':parrWeave3':i===23?':nikkiDrape6':i===22?':stripeBatch2':i===5?([191,192].includes(s.visualOverride?.mark)?':courtSilver1':':scoopedCollar'):'')}
export function studioPrint(i,s){return s&&wardrobePrints.get(outfitKey(i,s))}
export function tileBust(i,s){return (i!==26&&i!==25&&i!==22&&headshots[s.id])||(s.aesir||needsStudio(i,s)?centeredStudio.get(s):bust(i,s))}
const trailPhotos=new Map([])
// Yellow & Blue uses the studio capture of the current finish.
export function bust(i,s){if(i===41&&s.slot===1)return "cdn/value.2aac3d8bbd61c974c1038c18aa19602bf7dd1d3c816000860ca551c6f5a57190.webp";if(i===40&&s?.slot===1)return 'cdn/value.6698425c0c74dbd376ddbd262d33412215e19321b075fd9b8ba7c62ef648d415.webp';if(i===34&&s?.slot===1)return 'cdn/value.9cd3a8472b7a6db616b7211fec38f4fb980776537c81e0d8dedceee7380ac843.webp';if(i===32)return 'cdn/value.030d62c07b5c781d65795f8250f00069ce3b3b67934395b8f2e3b46fd7d835d1.webp';if(i===31&&s?.slot===1)return 'cdn/value.f7821a5d1edc8966a0e2ffbbd61e613be0e38421d27fc388617b8f65829ef88f.webp';if(i>=22)return studioPrint(i,s);if(i===20)return prints[s.slot-1]||cache.get(s);if(i===19)return trailPhotos.get(s.id);if(i===3&&s.parkerRefit)return cache.get(s);if(i===7&&s.lehighRefit)return lehighReframe.get(s);if(i<2)return amityPortraits.get(s);if([0,1,6,7,13].includes(i))return forgedBust.get(s);return (i===13&&thorPhotos[s.slot-2])||s.thumbnailAsset||proofs[s.id]||cache.get(s)||(s.isDefault?stock[i]:null)}
export function backupBust(s){if(s.id==='superman_dcu_iconic')return 'cdn/value.f7821a5d1edc8966a0e2ffbbd61e613be0e38421d27fc388617b8f65829ef88f.webp';return s.isMogwaiForm===false?null:proofs[s.id]}
function locate(x,y,k){let d=canvas.height*k/(2*Math.tan(.155)),dy=(y-canvas.height/2)*k
 return [(x-canvas.width/2)*k,50-Math.sin(.112)*d-Math.cos(.112)*dy,-Math.cos(.112)*d+Math.sin(.112)*dy]}
export function drop(actor){if(!actor)return;if(actor.shield){destroy(actor.shield);actor.shield=null}if(actor.mount){destroy(actor.mount);actor.mount=null}let b=actor.performer;if(b){if(b.heroForge)for(let o of b.shell||[])if(o.at)destroy(o);for(let o of b.bits||[])if(o)destroy(o);destroy(b);actor.performer=null}}
export function displayRig(slot,i,skin,point,height,turn,space=5){
 const person=i>=8&&i!==13||i>=2&&i<6?null:costume(rigs,i,skin)
 if(i>=27&&slot.performer&&slot.performer.cut007!==skin.slot||slot.performer?.avatar&&!slot.performer.heroForge||slot.previewSkin!==skin||slot.fittedPerson!==person){drop(slot);slot.previewSkin=skin;slot.fittedPerson=person}
 let [x,y,z]=point,base=y-height
 if(i>=8&&i!==13&&i!==14){if(i===24&&slot.performer&&!slot.performer.bits?.[16])drop(slot);if(!slot.performer)slot.performer=(i===41?runner:i===40?pilot:i===39?survivor:i===38?stalk:i===37?pirate:i===36?parade:i===35?skeletal:i===34?king:i===33?wrestler:i===32?knight:i===31?kent:i===30?sovereign:i>=27?agentModel:i===26?idol:i===25?matriarch:i===24?strongman:i===23?freeman:i===22?gremlin:i===21?little:i===20?brawler:i===19?hiker:i===18?playerCube:i===17?killer:i===16?beast:i===15?goblin:i===12?green:i===11?forge:i===10?quarterback:i===9?statue:mannequin)([space,x,base,z],turn,skin);if(i===25){slot.performer.helenStudio=true;slot.performer.lookSlot=skin.slot;};if(i===36)slot.performer.bustOnly=!!slot.bustOnly;slot.performer.at=[space,x,base,z];slot.performer.rotation.y=turn}else if(i>=4&&i<6){if(!slot.performer)slot.performer=suit([space,x,base+.91,z],turn,skin.visualOverride?.mark);slot.performer.at=[space,x,base+.91,z];slot.performer.rotation.y=turn}else if(i===3||i===14){
 if(!slot.performer?.at&&typeof spawnSpider==="function")slot.performer=spawnSpider([space,x,base,z],turn,skin)
 if(slot.performer){if(i===25){slot.performer.helenStudio=true;slot.performer.lookSlot=skin.slot;};if(i===36)slot.performer.bustOnly=!!slot.bustOnly;slot.performer.at=[space,x,base,z];slot.performer.rotation.y=turn}
 }else if(i===2){Object.assign(slot,{at:{x,y:base+.9,z},size:{y:1.8},rotation:{y:turn},motion:{move:{x:0,z:0}},walk:{move:{right:0}},voyage:{hero:2,hit:0},restStart:time.now});animate(slot)}
 else {let r=rigs[i],center=base+r.height/2
 if(!slot.mount)slot.mount=spawn({fitting:true,passable:true,at:[space,x,base,z],rotation:[0,turn,0]})
 slot.mount.at=[space,x,base,z];slot.mount.rotation.y=turn
 if(i===7&&!slot.shield)slot.shield=spawn({buckler:1+(skin.visualOverride.shield||0),at:[slot.mount,-.37,1.12,-.23],rotation:[0,.54,0],passable:true})
 if(!slot.performer)slot.performer=spawn({...(loftOf(skin)?{loft:loftOf(skin)}:{}),printRun:edition(skin),brine:!!skin.visualOverride?.drenched,heroForge:forgeBody(i,skin),fitting:true,passable:true,at:[slot.mount,0,r.height/2,0],avatar:{grounded:true,sheltered:true,person},rotation:[0,0,0],size:[r.width,r.height,r.width]})
 let b=slot.performer;b.avatar.grounded=true;if(!b.forged)forgeOne(b);if(i===13&&!(skin.aesir&&height>1.6))regalia(b,{},skin,0);if(i===7&&!skin.winter&&!skin.visualOverride.service)wings(b);if(i===7&&slot.shield)strap(slot.shield,b)
 pose(b,'chest',-.017+.013*Math.sin(time.now*2),.036,0,.56);pose(b,'head',i===1?.123:-.024,.06*Math.sin(time.now*.74),.016,.62)
 }
 return [space,x,base,z]
}
export function cleanup(s){if(s.duskBust)drop(s.duskBust);if(s.snowBust)drop(s.snowBust);for(let a of s.liveHeads||[])drop(a);if(s.beam)destroy(s.beam);if(s.toast){destroy(s.toast);s.toast=null}drop(s.actor);drop(s.photo);if(s.disc)destroy(s.disc);if(s.cyclo)destroy(s.cyclo);s.closed=true}
const headshots={batman_saga:'cdn/value.030d62c07b5c781d65795f8250f00069ce3b3b67934395b8f2e3b46fd7d835d1.webp',"brody_beach": "cdn/value.be340c8e945aa17c1732f8a59a299c851726487f4d6efec5a51690d7ee2d3f59.webp", "quint_town": "cdn/value.4dc359435deb65201e5d78fcf1b88d17ab4b6e3553bbf4660647f6c5beea0a6b.webp", "cyclops_doomsday": "cdn/value.98c399ee863de70b496d6865699dee2418234bb0ba367034779d97d79e3b43ee.webp", "captain_america_comics_cap_wolf": "cdn/value.c5b5b63b4544e97c5c8e5709e625f6ac502588250e3e1d263e3905c87b9c0ff9.webp", "hulk_mcu_brand_new_day": "cdn/value.bbe763238cd5190de7999d0aef78b6bd8258ba9939b2fd09467f4b651b0347f5.webp", "standalone_classic": "cdn/value.c351aae6f502465475c7d793b1d21e560ca9ca5aeed8fcf40762c3e6f63ca74c.webp", "standalone_zombie": "cdn/value.48605c220e291035737524a9b4c24ce2b2a57eabcb50669859b587e6f6a37431.webp", "thor_mcu_vanaheim_battle": "cdn/value.b7c3e587979adc2d64e7f78b96c0be7655966b67983a76b00be1b6d5b13405e9.webp", "iron_man_comics_model_2": "cdn/value.6d984a43472b34c8dcbf3189bd09acb06139a7cc24a19774073c48d76807b195.webp", "doctor_doom_fan4stic": "cdn/value.e3ca187dd14947f1a1b5fc5f04e9eaa33acda63499e1fd2e02607a9a15eae5ea.webp", "dp_comics_iconic": "cdn/value.b7c4eb39121702f3a585f90a0bf6e6ba8a39c6a2036ec68d7957838ef506f623.webp", "mk_standalone_viking": "cdn/value.ba24f0a61302a24fe833d5da1f9ab449415bac32534bc9a6e7ed469252682d87.webp", "spiderman_comics_ditko": "cdn/value.a8a09bd3eaa61d2f65d0a3ca2015e166ed9f9636cc0e4775e5aa5b649e73d88f.webp", "superpro_iconic": "cdn/value.6ad4c627fce20ca4a2e4a0e859d142f6308280e2d7942aa9b0c8e517824c68f5.webp", "iron_monger_2008": "cdn/value.32b01f260baaf169fa2de95df6f6da66af5b1f28009b0430e0edd8a7136c1351.webp", "spider_gwen_sv_unmasked": "cdn/value.8f377de864b753447399fbfe8537d4881b48eb07d3b59b0b069364a3df2d2ddc.webp", "green_goblin_1967_cartoon": "cdn/value.d929aae0790be21edcb83a5b8785c4e60ce978da4943ff70e0d7541511d47cb2.webp", "venom_spumc": "cdn/value.45c39f12ac98985540b5f6c7b2b5ea24ff238f95896f54557b4576128be48b40.webp", "jason_nes": "cdn/value.245b2acd6d2211317327a7b4ccdb01b114482e9b7b0904f946042840dbab0c41.webp", "steve_default": "cdn/value.65f5859489260d9f76153ef57182ef0fcc461c95d4d607f96a46b8aff4bb0f51.webp", "scout_purple_soldier": "cdn/value.2178021a96e0e117418090999b6f90ac652579b52e929b7167599418bbae3bf9.webp", "spyro_concept": "cdn/value.dff7a2bc0a74a28b05ac0eb0578007aa315f7610bc7d6116b5d51cf002367e8b.webp"}
const gallery=new Map([['29:bond_moore_lald_red_tie:royal73','cdn/value.cd4f76c3e6b03a44f7b0f123948a73780d0a34a6a9c2b347f970a8a1fb7b682a.webp'],['27:bond_connery_goldfinger_white_tux','cdn/value.e4bd391148c0b5e17a706918e8d6c319a174e2eaae7bbcd24945247bc30d992c.webp'],['24:the_incredibles:parrWeave3','cdn/value.d9a565a7d1597e2dea30362e99fa971770d36932865b9bb2336c5771aae8b47a.webp']])
import {pilot} from './testPilot'
import {survivor} from './therapist'
import {stalk} from './filament'
import {pirate} from './limper'
export function card(i,skin){if(i===41&&skin.slot===1)return "cdn/value.2aac3d8bbd61c974c1038c18aa19602bf7dd1d3c816000860ca551c6f5a57190.webp";if(i===39&&skin.id==='finale_bloody')return 'cdn/value.75679056e625bb90ec4cef8fd374d9829e474b18575e4aec170c43edac7a52c7.jpg';if(i===38&&skin.id==='found_footage_2')return 'cdn/value.22c3144d4949045138754e82df401af4c5e4a7c7fb87ee13b47e2f22478447e8.png';if(i===38&&skin.id==='minecraft')return 'cdn/value.e0a29084d6c3195d9a0be6e02986c69fdba6883d58f1bd8201362f018f1edbd9.jpg';if(i===38&&skin.id==='found_footage_1')return 'cdn/value.e9565175e579b696162c1c562e0675d3b55c51f15058f17f0a42af65fd693620.webp';if(i===36&&skin.slot===1)return 'cdn/value.2d45d2bc7bcbe7ea1f4b2a4c1642519af480797266b90152d949b2f6e44a1b38.webp';if(i===35&&skin.slot>1)return ['cdn/value.5c087302032a36259cc1f4c424f086f3687884e5c7075c5fa7e8cc4853577558.webp','cdn/value.a6ebd393d7bd143c9e46adcd11555224a5c12cb14232bc673a5822e06de7af28.webp','cdn/value.38d0d65f74f56bdf8d5c81c686136ab1cb6e6be9e270098962d9a8239f9691a3.webp'][skin.slot-2];if(i===35&&skin.slot===1)return 'cdn/value.e30861259974b006facd1ec48388f91aeb5cb53fbd2695652ecff781f06fdc9c.webp';return (i!==26&&i!==25&&i!==22&&headshots[skin.id])||gallery.get(i+':'+skin.id+(i===38?':knot2':i===27?':gold4':i===29?':royal73':i===28?':bern3':i===26?':radiant2':i===25?':helenSilk4':i===24?':parrWeave3':i===20?skin.shaderProfile:''))||tileBust(i,skin)||bust(i,skin)}
export function cardRevision(){return gallery.size+103}
function shoot(s,skin,x,y,l){pending.add(skin);let W=canvas.width,H=canvas.height
 createImageBitmap(canvas,{hud:false}).then(im=>{
 const sheet=new OffscreenCanvas(384,336),ctx=sheet.getContext('2d');let sx=im.width/W,sy=im.height/H
 ctx.drawImage(im,(x-l*.5)*sx,(y-l*.4375)*sy,l*sx,l*.875*sy,0,0,384,336);im.close();if(s.directory){
 let v=ctx.getImageData(110,60,164,160).data,lo=765,hi=0
 for(let n=0;n<v.length;n+=64){let q=v[n]+v[n+1]+v[n+2];lo=Math.min(lo,q);hi=Math.max(hi,q)}
 if(hi-lo<65){s.start=time.now;if(s.i===20)s.age=0;return null}
 }return sheet.convertToBlob()
 }).then(file=>{if(s.directory){if(!s.closed&&file?.size)gallery.set(s.i+':'+skin.id+(s.i===38?':knot2':s.i===27?':gold4':s.i===29?':royal73':s.i===28?':bern3':s.i===26?':radiant2':s.i===25?':helenSilk4':s.i===24?':parrWeave3':s.i===20?skin.shaderProfile:''),URL.createObjectURL(file));return}if(!s.closed&&file?.size){if(s.runway){wardrobePrints.set(outfitKey(s.i,skin),URL.createObjectURL(file));s.refresh=true;return}cache.set(skin,URL.createObjectURL(file));if(s.i===19&&s.body?.cut===(skin.visualOverride.summitCut||0))trailPhotos.set(skin.id,cache.get(skin));if(s.i===19&&s.photo?.performer?.cut===(skin.visualOverride.summitCut||0)&&s.photo.previewSkin===skin)trailPhotos.set(skin.id,cache.get(skin));if(s.photo&&(skin.aesir||needsStudio(s.i,skin)))centeredStudio.set(skin,cache.get(skin));if(/^(quint|brody)_/.test(skin.id))amityPortraits.set(skin,cache.get(skin));else if(skin.lehighRefit)lehighReframe.set(skin,cache.get(skin));else forgedBust.set(skin,cache.get(skin));s.refresh=true}else s.failed.add(skin)}).catch(e=>{s.printError=String(e);s.failed.add(skin)}).finally(()=>pending.delete(skin))
}
export function spin(s,dt){
 if(!s.cyclo)s.cyclo=spawn({studioWall:true,passable:true,at:[5,0,22,-240],size:[520,164,.1]})
 let {cx,cy,sw,sh,bx,by,bw}=s.layout,i=s.i,dragon=i===2,z=s.zoom
 let k=Math.max((dragon?1.83:2.32)/sh,(dragon?2.52:1.37)/sw)*(1-z)+Math.max((dragon?.93:.68)/sh,(dragon?1.12:.72)/sw)*z
 if(i===24)k*=1.19;if(i===12)k*=1.52;if(i===11)k*=1.92;if(i===16)k*=s.skin?.winter?1.38:1.23;if(i===22)k*=.61;if(i===21)k*=.54;if(i===36)k*=1.92;if(i===38)k*=1.64;if(i===37)k*=1.37;let focus=i===38?1.36+1.12*z:i===37?1.2+.77*z:i===36?1.59+1.13*z:i===33?.85+.6*z:i>=27?.96+.665*z:i===24?1.08+.61*z:i===22?.43+.19*z:i===21?.36+.16*z:i===20?.86+.48*z:i===17?.98+.75*z:i===16?1.11+.72*z:i===12?1.31+.88*z:i===11?1.62+.84*z:(dragon?.69:.98)+z*(dragon?.19:.50),pos=locate(cx,cy,k)
 if(dragon){pos[0]+=Math.sin(s.angle)*z*.46;pos[2]+=Math.cos(s.angle)*z*.46}
 s.cameraAt=[5,-pos[0],50-pos[1]+60,-pos[2]]
 s.cameraAt[2]+=focus
 let suit=s.skin||s.hero.skins[0],turn=s.angle
 if(!s.prismatic){
 s.inspect=Math.max(0,(s.inspect||0)-dt);turn+=.55*Math.sin(Math.PI*s.inspect/.62)
 s.sweep=Math.min(1,(s.sweep??1)+dt/.52)
 if(s.sweep<.44&&s.oldLook)suit=s.oldLook
 if(!s.beam)s.beam=spawn({spectrum:{}})
 let pulse=s.beam.spectrum;pulse.phase=s.sweep;pulse.height=i===22?.85:i===21?.71:i===11?3.12:i===12?2.66:i===16?2.38:i===2?1.26:i===20?1.68:1.98;pulse.ink=/cel|comic|ink|toon|verse/i.test(suit.shaderProfile||'')
 }
 let at=displayRig(s.actor,i,suit,[0,60+focus,0],focus,turn),r=dragon?2.53:1.94
 if(!s.disc)s.disc=spawn({plinth:true,at,size:[r,r,r],passable:true});s.disc.at=at
 if(s.prismatic)return
 if(s.runway&&[7,13,20].includes(i)){let tile=s.tiles?.find(t=>t.t.dusk),actor=s.duskBust??={},x=tile?tile.dx+tile.w/2-(s.slide||0)*s.liveStep:0
 if(tile&&x>=s.layout.gx&&x<=s.layout.gx+s.layout.gridW){let spot=locate(x,tile.liveY+tile.h/2,.82/tile.w);displayRig(actor,i,tile.t,[spot[0]-pos[0],spot[1]-pos[1]+60+focus,spot[2]-pos[2]],i===20?1.36:1.59,Math.PI+Math.atan2(spot[0],-spot[2]),5);if(actor.shield)actor.shield.size=[.001,.001,.001];if(i===13)for(let bit of actor.performer?.bits||[])if(bit.uru===6)bit.size=[.001,.001,.001]}else drop(actor)}
 if(s.runway){let tile=s.tiles?.find(t=>t.t.winter),actor=s.snowBust??={},x=tile?tile.dx+tile.w/2-(s.slide||0)*s.liveStep:0;if(tile&&x>=s.layout.gx&&x<=s.layout.gx+s.layout.gridW){let spot=locate(x,tile.liveY+tile.h/2,(i===16?1.34:i===8?1.12:.87)/tile.w);displayRig(actor,i,tile.t,[spot[0]-pos[0],spot[1]-pos[1]+60+focus,spot[2]-pos[2]],i===16?1.92:i===20?1.36:1.533,Math.PI+Math.atan2(spot[0],-spot[2]),5)}else drop(actor);if(s.skin.winter){drop(s.photo);return}}
 if(i===3){
 let portrait=s.tiles?.find(t=>t.t.visualOverride?.cut===96),slot=(s.liveHeads??=[])[1]??={}
 let cx=portrait?portrait.dx+portrait.w/2-(s.slide||0)*s.liveStep:0
 if(portrait&&cx>=s.layout.gx&&cx<=s.layout.gx+s.layout.gridW){let q=locate(cx,portrait.liveY+portrait.h/2,.835/portrait.w);displayRig(slot,3,portrait.t,[q[0]-pos[0],q[1]-pos[1]+60+focus,q[2]-pos[2]],1.468,Math.PI+Math.atan2(q[0],-q[2]),5)}else drop(slot)
 let tile=s.tiles?.find(t=>t.t.id==='spiderman_infinite_responsibility'),actor=(s.liveHeads??=[])[0]??={}
 let x=tile?tile.dx+tile.w/2-(s.slide||0)*s.liveStep:0
 if(tile&&x>=s.layout.gx&&x<=s.layout.gx+s.layout.gridW&&!studioPrint(i,tile.t)){
 let y=tile.liveY+tile.h/2,spot=locate(x,y,.68/tile.w)
 displayRig(actor,i,tile.t,[spot[0]-pos[0],spot[1]-pos[1]+60+focus,spot[2]-pos[2]],1.49,Math.PI+Math.atan2(spot[0],-spot[2]),5)
 }else drop(actor)
 }
 if(i===23||i===24||i===25||i===26||i>=27){
 let heads=s.liveHeads??=[]
 while(heads.length>(s.tiles?.length||0))drop(heads.pop())
 for(let [n,tile] of (s.tiles||[]).entries()){
 let x=tile.dx+tile.w/2-(s.slide||0)*s.liveStep,y=tile.liveY+tile.h/2,spot=locate(x,y,(i===41?tile.t.slot>=3?.97:.45:i===40?.52:i===39?.5:i===38?1.07:i===37?.84:i===36?1.75:i>=27?.68:i===26?.92:i===24?1.17:.62)/tile.w),actor=heads[n]??={}
 if(i===36)actor.bustOnly=true;if(x<s.layout.gx||x>s.layout.gx+s.layout.gridW){drop(actor);continue}
 displayRig(actor,i,tile.t,[spot[0]-pos[0],spot[1]-pos[1]+60+focus,spot[2]-pos[2]],i===41?([0,1.39,1.39,1.11,1.29,.96][tile.t.slot]):i===40?1.531:i===39?1.496:i===38?2.49:i===37?1.96:i===36?2.68:i===35?1.484:i===34?1.658:i===33?1.45:i===32?1.71:i===31?1.76:i===30?1.682:i>=27?1.634:i===24?1.71:1.486,Math.PI+Math.atan2(spot[0],-spot[2]),5)
 }
 return
 }
 if(i===13&&s.asgardBatch!==centeredStudio){s.asgardBatch=centeredStudio;s.queue=[s.skin,...s.hero.skins.filter(t=>t!==s.skin)];s.refresh=true;s.age=0}
 if((i===6||i===7)&&s.centerRevision!==centeredStudio){
  s.centerRevision=centeredStudio
  let target=s.hero.skins.find(t=>needsStudio(i,t))
  if(target&&!centeredStudio.has(target)){drop(s.photo);s.age=0;s.failed.delete(target);s.queue=[target,...s.queue.filter(t=>t!==target)];s.refresh=true}
 }
 if(i===19&&s.scoutBatch!==trailPhotos){s.scoutBatch=trailPhotos;drop(s.photo);s.photo={};s.failed.clear();s.queue=[s.skin,...s.hero.skins.filter(t=>t!==s.skin)];s.age=0;s.refresh=true}
 if(!s.photo)s.photo={}
 if(s.runway&&i===23&&!s.drape6){s.drape6=true;s.queue=[...s.hero.skins];s.failed.clear();s.refresh=true}
 if(s.runway&&i===22&&!s.stripeBatch2){s.stripeBatch2=true;s.queue=[...s.hero.skins];s.refresh=true;s.failed.clear()}
 if(s.runway&&i===5&&!s.courtSilver){s.courtSilver=true;s.queue=[s.skin,...s.hero.skins.filter(t=>t!==s.skin)];s.refresh=true}
 if(s.runway&&s.printBatch!==wardrobePrints){s.failed.clear();s.printBatch=wardrobePrints;s.queue=[s.skin,...s.hero.skins.filter(t=>t!==s.skin)];s.failed.clear();s.refresh=true}
 if((i===40||i===3||i===28&&pointer.touch)&&s.runway&&s.cols){let start=Math.floor(s.first);let want=new Set([s.skin,...s.list.slice(start,start+s.cols+1)]);s.queue=[...want].filter(t=>!(i===3&&t.visualOverride?.cut===96)&&!studioPrint(i,t)&&!s.failed.has(t));if(!s.queue.length)drop(s.photo)}
 while(s.queue[0]?.winter||s.queue[0]?.dusk)s.queue.shift();let next=s.queue[0]
 if(next){
 if((s.runway?studioPrint(i,next):tileBust(i,next))||s.failed.has(next)){s.queue.shift();drop(s.photo);s.age=0;return}
 let ross=i===3&&next.visualOverride?.cut===96;let spot=locate(bx+(needsStudio(i,next)?(i===6?.145:-.023)*bw:0),by,(ross?.72:i===22?.74:i===21?.72:i===20?.82:i===19?(next.slot===4?1.58:1.32):i===18?1.02:i===17?.83:i===16?1.09:i===12?1.2:i===11?2:dragon?1.19:i===9?.79:i===8?(next.visualOverride.poolCut===30?1.14:[20,24].includes(next.visualOverride.poolCut)?1.04:[9,19,22,29].includes(next.visualOverride.poolCut)?.92:.81):i===4?.78:i===13?.85:(next.quartz||next.lehighRefit)?.71:i===7?.84:i<2?.635:.81)/bw),yaw=Math.PI+Math.atan2(spot[0],-spot[2])-.11
 if(dragon){spot[0]+=Math.sin(yaw)*.44;spot[2]+=Math.cos(yaw)*.44}
 displayRig(s.photo,i,next,[spot[0]-pos[0],spot[1]-pos[1]+60+focus,spot[2]-pos[2]],ross?1.493:i===41?1.39:i===40?1.531:i===39?1.496:i===38?2.49:i===37?1.96:i===22?(next.slot===3?.524:.635):i===21?.53:i===20?1.37:i===19?(next.slot===4?1.45:1.32):i===18?1.475:i===17?1.66:i===16?1.88:i===12?2.19:i===11?2.43:dragon?.885:i===8?(next.visualOverride.poolCut===30?1.42:[20,24].includes(next.visualOverride.poolCut)?1.57:1.515):i===15?1.62:next.aesir>=11?1.59:next.aesir?1.62:i===13?1.67:(next.quartz||next.lehighRefit)?1.54:i===7?1.66:i>=3?1.55:rigs[i].height-.235,yaw)
 s.age=(s.age||0)+(dt||1/80)
 if(i===20&&(s.photo.performer?.cut!==(next.visualOverride.howlettCut||0)||s.photo.performer?.finish!==next.shaderProfile)){drop(s.photo);s.age=0;return}
 if(i===19&&s.photo.performer?.cut!==(next.visualOverride.summitCut||0)){drop(s.photo);s.age=0;return}
 if((!s.photo.performer?.heroForge||s.photo.performer.forged)&&(i!==3||s.photo.performer)&&s.age>(s.runway?(i===3||i===40?.24:.125):.53)&&!pending.has(next)&&mainCamera.at.space===5)shoot(s,next,bx,by,bw)
 }
}

// Photograph the full mesh at close range behind the opaque cast directory.
// Its existing 0.48 rad lens in studio 3 also supplies the quick-change wheel.
let sitter=null
export function portraitSession(list){
 let next=list?.find(([i,t])=>!gallery.has(i+':'+t.id+(i===38?':knot2':i===27?':gold4':i===29?':royal73':i===28?':bern3':i===26?':radiant2':i===25?':helenSilk4':i===24?':parrWeave3':i===20?t.shaderProfile:''))&&!pending.has(t))
 if(sitter&&(!list||sitter.done||!pending.has(sitter.skin)&&sitter.skin!==next?.[1])){sitter.closed=true;drop(sitter.actor);destroy(sitter.wall);sitter=null}
 if(!next||mainCamera?.at?.space!==5||!spawnSpider)return
 if(sitter&&pending.has(sitter.skin))return
 let [i,skin]=next,w=canvas.width,h=canvas.height,l=Math.min(w,h)*.92
 if(!sitter)sitter={i,skin,directory:true,actor:{},wall:spawn({studioWall:true,passable:true,at:[3,0,50,-12],size:[150,60,.1]}),failed:new Set(),age:0,start:time.now}
 let height=[1.54,1.5,0,1.51,1.57,1.57,1.58,1.64,1.52,1.58,1.61,2.43,2.19,1.63,1.5,1.57,1.85,1.66,1.48,1.32,1.37,.53,.635,1.49,1.795,1.455,1.5,1.635,1.635,1.635,1.634,1.664,1.71,1.45,1.658,1.484,2.68,1.96,2.49,1.5,1.53][i]
 let span=i===41?.45:i===40?.52:i===39?.5:i===38?1.07:i===37?.84:i===36?1.75:i>=27?.68:i===25?.69:i===24?1.12:i===22?.74:i===21?.72:i===20?.83:i===19?1.46:i===18?1.21:i===11?2.1:i===12?1.5:i===16?1.25:i===13?1.05:.92
 let cam=mainCamera.at;l=Math.min(w*.28,h*.213);let px=w*.25,py=h*(w<h?.73:.42);let spot=locate(px,py,span/l)
 displayRig(sitter.actor,i,skin,[cam.x+spot[0],cam.y+spot[1]-50,cam.z+spot[2]],i===22&&skin.slot===3?.524:height||.93,Math.PI-.22,5)
 let body=sitter.actor.performer
 if((i===2||body&&(!body.heroForge||body.forged))&&++sitter.age>9&&time.now-sitter.start>(i===7?1.4:.55))shoot(sitter,skin,px,py,l)
}

import {goblin} from './osborn'
// Live gallery: crop the view into the actor's own cell before caching it.

const lineUp=new Map()

export function rosterBusts(p,tiles){
 let cam=p.prismStage?.cameraAt
 for(let [i,a] of lineUp)if(!cam||!tiles.some(t=>t.i===i&&t.skin===a.skin)){drop(a.actor);a.closed=true;lineUp.delete(i)}
 if(!cam||mainCamera?.at.space!==5)return
 let ready=[]
 for(let {i,skin,x,y,l} of tiles){let a=lineUp.get(i);if(!a){a={actor:{},skin,i,directory:true,start:time.now,age:0,failed:new Set()};lineUp.set(i,a)}
 let h=[1.54,1.5,.92,1.51,1.57,1.57,1.58,1.64,1.52,1.58,1.61,2.43,2.19,1.63,1.5,1.57,1.85,1.66,1.48,1.32,1.37,.53,.635,1.49,1.71,1.5,1.5,1.635,1.635,1.635,1.634,1.664,1.71,1.45,1.658,1.484,2.68,1.96,2.49,1.5,1.53][i]||1.5
 let span=i===41?.45:i===40?.52:i===39?.5:i===38?1.07:i===37?.84:i===36?1.75:i>=27?.68:i===25?.595:i===24?1.17:i===22?.74:i===21?.72:i===2?1.8:i===19?1.46:i===18?1.21:i===11?2.1:i===12?1.5:i===16?1.25:.96
 let q=locate(x,y,span/l);displayRig(a.actor,i,skin,[cam[1]+q[0],cam[2]+q[1]-50,cam[3]+q[2]],i===22&&skin.slot===3?.524:h,Math.PI+Math.atan2(q[0],-q[2]),5)
 let body=a.actor.performer;if(!pending.has(skin)&&(i===2||body&&(!body.heroForge||body.forged))&&time.now-a.start>.35&&++a.age>6)ready.push([a,skin,x,y,l])
 }
 if(ready.length&&!pending.size){let job=ready.find(a=>a[0].i===31)||ready.find(a=>a[0].i===29)||ready[(p.captureCursor=(p.captureCursor||0)+1)%ready.length];job[0].age=0;job[0].start=time.now;shoot(...job)}
}
