const takes=[
[0, "I thought my Blazer had horsepower—what the hell is under this hood?", "cdn/value.8914722f9cbff5851338c3d30d6e30744d0c3099270f78f46a433051df993380.mp3"],
[1, "Looks like a damned black shark on wheels. Bet she corners better than the Orca.", "cdn/value.049f10d36f7dff5a89566b90722266673cc9320f59be3ac9657392c6236433c5.mp3"],
[2, "Whoa! Forget gliding, I'm taking this thing for a spin!", "cdn/value.b98819504c2c2a41805683f962719d6b09c5b1a243978386db55e771e2deafb0.mp3"],
[3, "Okay, I'm officially jealous. The Spider-Mobile does NOT have a jet engine.", "cdn/value.0e0d8608d05f1d0fd1bed3c0f1481478f33d0ab02c2b7b9d6bd404c7546b53c5.mp3"],
[4, "Not bad, tall, dark, and brooding. Needs a little hot-rod red, though.", "cdn/value.73d8e28984a382cb69d1ea3ce79d87a026d9711661a10d5d3cf2112276807238.mp3"],
[5, "A crude mortal chariot—yet Doom concedes its silhouette is suitably imposing.", "cdn/value.999c028b003260d89a632f5647607f2047f812cff00ae0bb7d5644584caf3a0c.mp3"],
[6, "Tactical armor, reinforced chassis... whoever built this knows field readiness.", "cdn/value.a4320359f120e5b845291d246ecb6b7bf96ddff5ccf1ba64950d01430ed301b2.mp3"],
[7, "Feels like driving a tank dressed for a night op. Let's roll.", "cdn/value.92311882ccf0f5eda838488a1143286cff6ddc0e90490f5327a6163cd40be038.mp3"],
[8, "Dibs on the Batmobile! Don't tell Bruce I adjusted the seat and ate nachos in here!", "cdn/value.a6daa0c847ce15e6a0920482f71de0d090b2399b3a012ef97c48333af910f30d.mp3"],
[9, "A midnight chariot worthy of Khonshu's vengeance. Let's hunt.", "cdn/value.8ff5d601931943a591fe50b80aeda1b6550354a82d96c1fd9c1e496f8b61caf3.mp3"],
[10, "Now THIS is a tailgate machine! Clear the lane, SuperPro's coming through!", "cdn/value.eacdcbabc6dd2447f2249dbb153369a6bef12ecef102490bdf7ff7cca07c2e51.mp3"],
[11, "Heavy armor, turbine thrust—now this is a piece of hardware I can respect.", "cdn/value.00ef5bbe6701f3161290d29a8a58bc04087985f3a74279a07330026c7349a354.mp3"],
[12, "HULK LIKE BIG BLACK CAR! GO FAST!", "cdn/value.c3b2620a8f2ffb1262234433a50c88d96a45b677a70dd6dfc2382876cb7329e0.mp3"],
[13, "By Odin's beard, this iron steed roars like thunder itself!", "cdn/value.b44aa3a3c21d878e73ed392b2ffbc424241e1820034b0bac08afbce7f6befe18.mp3"],
[14, "Okay, this thing is ridiculously cool. Hope it has a good stereo.", "cdn/value.8e4fb1ff91c0de3c9e58478110c21918f20eed55d98ad188e21e7804c7e9bbc8.mp3"],
[15, "Hahaha! All those wonderful toys—let's see how fast this bat-buggy burns!", "cdn/value.6a98d0c2b463e5e14b88a177babfc8811a919e9b40cb0ab701eb73f6c0766355.mp3"],
[16, "We like the dark one's ride. Fast. Heavy. Perfect for the hunt.", "cdn/value.ef77dd43b65afcf28c4f6f69706eb792f19abc252c62495f176712bfe1dad8ec.mp3"],
[20, "Heh. Way too flashy for me, bub... still gonna floor it, though.", "cdn/value.821b67affb955cb8374d26495ed648c5beeee67acd1fda74cca257ea18f1de57.mp3"],
[21, "Ooh! Bat-car! Fast! Fast!", "cdn/value.143f055389e64cc548345d03af2d7cc97805403c6b700e8bcc4b2f33c022efd5.mp3"],
[22, "Heheheh! Big black car! Smash everything!", "cdn/value.2f51ef8e8d0b3dad27f0f402d14922a91fbe4cc1a77be6f27bc39cd3c4918598.mp3"],
[23, "Whoa... okay, I definitely feel untouchable in this thing.", "cdn/value.0c8c9fc7bc29038f467db6572c9e4e9e131eb5cd1b31f83cdb45b66a77ca6aaa.mp3"],
[24, "Whoa—now THAT'S a super-car! Almost gives the Incredibile a run for its money!", "cdn/value.0d7c38229c3f6aa57a7835a62f9d05a8870bfe2f6804d4785754694ca71659e1.mp3"],
[25, "Sleek, armored, and built for pursuit. Just try not to scratch the paint.", "cdn/value.b91817ee896864594cf099920174e01ecb104f603f76a35720c2bcb8418d49b4.mp3"],
[26, "Gotta hand it to the bat-guy—the man knows how to make an entrance.", "cdn/value.0f87fd4e1e88ba353288fc948d4bd3277585bdbc849ded5bd3904fab9a1e214d.mp3"],
[27, "Impressive bit of kit. Q would have a fit if he saw the insurance bill.", "cdn/value.06452d589f013f44648dc5854e2c0defc87389e38def2a551aa1c7071157e9af.mp3"],
[28, "A bit dramatic for my taste, but I can't argue with the horsepower.", "cdn/value.fc82515140cf33794329d86ba95a09809c12a8394ccdfe9e76ccb9967c4d5167.mp3"],
[29, "A jet-powered coupe in midnight black? Someone's been reading Q's sketchbook.", "cdn/value.d1f4739682825730914e36e92775570bf7176c480ccad666589eeb5771e2f63d.mp3"],
[30, "All this metal. And he still needs a steering wheel.", "cdn/value.71554826373d6d4f5a66556a8ac048ccd022b7d903eede07570b0fbeaa289621.mp3"],
[31, "Bruce, I can hear this thing coming from Metropolis.", "cdn/value.3cce322aa6b4dc327de3bee9ec3ae97c48fe7566ada5845ff44b1f9f5d46babd.mp3"],
[32, "Let's see how Gotham handles this tonight.", "cdn/value.29e0db751651e68c6d453fdadc13b6991bcdd20a1a0e6bcb63c847c1acc5a9ec.mp3"],
[32, "Atomic batteries to power, turbines to speed.", "cdn/value.e85c4f0c9ab4c380c38afb57e3001b77681bfc96ebaba9f5027fe1f60d22ed1e.mp3"]
]
// Store both deliveries on the same vehicle; the seat determines which one plays.
export function bindBat(cast){
 const seen=new Set()
 for(const [i,text,file] of takes){
  const actor=cast[i]
  if(!actor?.isSpeaking)continue
  const d=actor.dialogue??={worldReactions:{},skinReactions:{},emotes:{},combatQuips:[],futureWorld:[],futureVehicle:[],ambientFreeRoam:[],respawnLines:[]}
  d.vuReactions??={};d.clips??={}
  if(!seen.has(i))d.vuReactions[83]=[]
  seen.add(i)
  d.vuReactions[83].push(text)
  d.clips[text]=file
 }
}
