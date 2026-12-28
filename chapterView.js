import {print66} from './cover66'
const frames=['cdn/value.3c4d1874d8d6278c996cf6d93be6942840c3bf595cbcc326d7cf094ce05a6253.webp', 'cdn/value.e5be3182da744b93cfa9fe08061a7cad0ed0fa1d39f88db9d290e662a2ccc81b.webp', 'cdn/value.ff9f6eb1c3affc8f5229fbbbfd607ff27098daf41136daeec1ca62e99ad7f552.webp', 'cdn/value.e2e43f5204bdd6967e0e1209a61e7aa6df12f2681b1b64855f8e2020c2b4eaa3.webp', 'cdn/value.45151f4eae4d6d735adff203f5b00e0f71f89be26f044ca6ab193459084fa91f.webp']
export function view(l,on,width,large=false){
 const src=l?.thumbnailAsset||(l?.customSceneOrOverrideId?.startsWith('jaws_lbo_')?frames[l.chapterNumber-1]:null)
 const film=l?.levelId==='batman_1966_lbo_1_shark_attack'
 if(l?.lockedCharacterId===13&&l.isPlayable===false){
  // Five etched archive plates, entirely procedural.
  let n=l.chapterNumber
  return [spawn({style:`position:relative;overflow:hidden;flex:none;width:${large?'100%':width+'px'};height:${large?'3.4em':width*.54+'px'};${large?'margin-bottom:.85em;':''}border:1px solid ${on?'#9be8ff99':'#577c9280'};background:radial-gradient(ellipse at ${22+n*10}% 55%,#386876,transparent 69%),#071220;display:grid;place-items:center;`,children:[...[-1,0,1].map(j=>spawn({style:`position:absolute;width:45%;aspect-ratio:1;border:1px solid #a4edff66;transform:rotate(${n*11+45+j*16}deg);`})),spawn({text:'0'+n,style:'position:relative;color:#f5da99;text-shadow:0 1px 4px #000;font:bold 1.22em monospace;'})]})]
 }
 if(!src&&!film)return []
 let style=large?'width:100%;height:'+Math.round(width*.51)+'px;margin-bottom:1em;':'width:'+width+'px;height:'+Math.round(width*.56)+'px;'
 return [spawn({style:style+`position:relative;overflow:hidden;flex-shrink:0;opacity:${on?1:.78};border:1px solid ${on?'#a6f4ffad':'#699bb454'};`,children:[film?print66('position:absolute;inset:0;',1):spawn({style:`position:absolute;inset:0;background:url("${src}") center/cover no-repeat;${on?'animation:chapterDrift 10s ease-in-out infinite alternate;@keyframes chapterDrift{from{transform:scale(1.015)}to{transform:scale(1.12) translateX(-1.6%)}}':''}`})]})]
}
