// Stable actor keys; leave delivery rates, mix and caption timing to principal.
const takes = new Map([
  ["brody", ["A casino, alpine cliffs, and a giant floating fortress out in the ocean? I'm gonna stay right here on dry land, thanks.", "cdn/value.ed3e2b7e116ebf3015814549b9ad18a81a7c91d7fb73ba81395f3f74bdc95130.mp3"]],
  ["quint", ["Fancy yachts and secret island lairs... give me a wooden hull and a harpoon over all this spy nonsense.", "cdn/value.dbdf337d0126fa619b223d8938f34f5c14a9eccf0c933e8ecea1ece8d332e188.mp3"]],
  ["spyro", ["Whoa, check out all these islands! Snow, jungles, and a giant castle on the water—let's glide!", "cdn/value.0154774f2b941c9a9406f36280c61784c51632eb019320acf9b4a1ab9ed1b004.mp3"]],
  ["spider_man", ["Okay, tuxedo-level fancy. If a guy with a metal jaw or a white cat walks out, I'm webbing first and asking questions later.", "cdn/value.e1554e257e36d8784f95ffe65afc175ca100f54c4ee3f88bcfbce73d5cf9c70c.mp3"]],
  ["iron_man", ["Nice gadgets, classic cars, private islands... honestly, it's like someone tried to copy my weekend itinerary.", "cdn/value.836860259730d3dc6c252e14c1ff5a28a03468461c2f95e12773ff9f4d7dea02.mp3"]],
  ["doctor_doom", ["Secret lairs and hollow volcanoes? Amateurs. True dominion does not hide behind parlor tricks.", "cdn/value.e4b7bff190ba98c63e67ec38cb7ef55391ea4227b790b0e2630a37c5c14c84c0.mp3"]],
  ["cyclops", ["Multiple fortified compounds, coastal choke points, and an orbital dish in a crater. Stay sharp—this place is built for ambushes.", "cdn/value.4184951b3c42d0a83af2cd164a2cad23210b7d3c95f6aa85b665c6013d3321f3.mp3"]],
  ["captain_america", ["Feels like an old-school intelligence operation. Keep your eyes open and watch the rooftops.", "cdn/value.260bc541766d5cb1008b326800a0423aa15eb84490016658cdbe044a48259585.mp3"]],
  ["deadpool", ["Cue the brass section and the silhouetted gun barrel! Dibs on the Aston Martin and literally every single gadget!", "cdn/value.b5db57fe6524439a269a485b2c190bfd8f4bf61d1909ddc56947a2c1775f589b.mp3"]],
  ["moon_knight", ["Glittering casinos on the surface, shadow empires underneath. Khonshu sees right through the glamour.", "cdn/value.f81994042b097656c17e73921cb9daab81c4c2074e9f22a5595fb580e9c6e555.mp3"]],
  ["superpro", ["Looks like we're playing an away game across the whole globe! Time to blitz these villain lairs!", "cdn/value.ca1c7dbeb1264cc3fbe81706ff75164437d626fa8d04e67b955d12c6b4693fad.mp3"]],
  ["iron_monger", ["Now this is my kind of market—industrial foundries, satellite weapons, and zero oversight.", "cdn/value.1c3102b2f16cf64939684c116d275826e6919b56de9ba9ff74c54141944ef2d5.mp3"]],
  ["hulk", ["Fancy buildings! Tiny spy cars! Hulk smash secret island!", "cdn/value.c0a31cb80c7eaeab02ec4373629d616a4c953f428f08c79030fb7349d6245612.mp3"]],
  ["thor", ["A realm of grand palaces, frozen peaks, and sea-bound fortresses! Most impressive for Midgard!", "cdn/value.e09a1d4cecb4cbcd807ac413c00d18050b982f044246116dbe2ac0338fb6f4d1.mp3"]],
  ["spider_gwen", ["Okay, this place has serious movie-poster energy. Let's see how the web-lines hold up on those alpine cliffs.", "cdn/value.4757618bb8492f2dbbca658538bdfc760c87385dc6bceca4029ebadd58adc971.mp3"]],
  ["green_goblin", ["Secret fortresses, orbital weapons, and eccentric billionaires... ah, I feel right at home!", "cdn/value.1bc250cb95e7710e22106f6bb69a1f581d3d7b77ad714782dd732c1449a5e127.mp3"]],
  ["venom", ["So many sneaky little spies hiding in the shadows... WE can smell them all.", "cdn/value.54dfa87650c36fd36c83caf52785f7c89749c0e8c4a049e72d5b4e02f57c7518.mp3"]],
  ["wolverine", ["Spies, assassins, and guys in tuxedos. Just point me at whoever's running the show and stay outta my way.", "cdn/value.6eed8ea17a467999631079595cfeb862668df21781b614c38f5946410649beb0.mp3"]],
  ["gizmo", ["Ooh! Pretty lights! Big ocean! Gizmo stay away from water!", "cdn/value.2b3ccd814a4c2d42155608dddece91142deaf01f4b7f07f402720e53eaf5263d.mp3"]],
  ["stripe", ["Heh-heh! Shiny casinos, big toys, secret bases—time to wreck everything!", "cdn/value.c5a04e225f583aa13296f80bbed7a91d860807d1d1d52c3422f9e27511d92cda.mp3"]],
  ["nikki_freeman", ["It's so glamorous out here... almost makes you forget how many secrets people keep behind closed doors.", "cdn/value.56d8671a6d678e54ee6923252ad3ebeb102193302de4231eae2263257a9a6281.mp3"]],
  ["mr_incredible", ["Volcano lairs, monorails, secret islands... reminds me of the glory days. Just hope Syndrome didn't take notes.", "cdn/value.250b0226110df35add87050a4d7554ea9e1720244775d7afbdd0161263510e94.mp3"]],
  ["elastigirl", ["A revolving restaurant on a mountaintop. Bob, honey, are we here for dinner, or am I sneaking in through the vents again?", "cdn/value.d8aca5303c64d410d9533237457428a6ba6c990103c7995c2860808c1041146e.mp3"]],
  ["gamma_jack", ["A solar mirror? All that hardware for a little ray of sunshine. I can do it with one hand.", "cdn/value.aec48f9f3dff26f72efd1cec5bd533a9c7b63414cb78d450ab6f6f4c6f857d19.mp3"]],
])
export function wireBond(cast){
 for(const actor of cast){
  if(!actor.isSpeaking||!actor.dialogue)continue
  const take=takes.get(actor.id)
  if(!take)continue
  const [line,file]=take
  actor.dialogue.worldReactions.james_bond_007=[line]
  actor.dialogue.clips[line]=file
 }
}
