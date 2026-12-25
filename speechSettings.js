import {tier,preference} from './renderChoice'
import {present,approach,leaveGlass} from './handoff'
import {cue} from './menuTone'
import {glyph} from './menuGlyph'
let sheet,focus=0
const box=(style,text='',children=[])=>spawn({style,text,children})
const flex='display:flex;align-items:center;',micro='font:700 .68em Arial;letter-spacing:.16em;',tint='color:#9eeaff;'
function mount(v){
 const state=box(''),handle=box(''),track=box('','',[handle])
 const heading=box(flex+'gap:.7em;padding:.15em .3em 1.15em;color:#b1eaff;','',[
 glyph('CONTROLS & SETTINGS'),box('font:700 1.5em Arial;letter-spacing:.035em;color:#f1f7ff;','SETTINGS'),box(micro+'margin-left:auto;color:#a8bed1;','GWC   /   01')])
 const rows=['SUBTITLES','SOUND & VOLUME','BACK'].map((label,i)=>spawn({press:{},style:'',children:[glyph(label),box('pointer-events:none;color:inherit;',label),i===0?box(flex+'margin-left:auto;gap:.7em;pointer-events:none;','',[state,track]):box('margin-left:auto;pointer-events:none;color:#9fbdd4;'+(i===1?'font-size:1.4em;':micro),i===1?'↗':pointer.touch?'':v.padCheck.label?'○':'ESC')]}))
 const picks=[]
 if(me.builds){
 const copy=['High-End PC','M4 iPad Pro','iPhone 16'],notes=['Full effects & reflections','Balanced lighting','Lightest effects']
 for(let i=0;i<3;i++){
 const dot=box('',''),label=box('color:inherit;letter-spacing:.01em;',copy[i]);picks.push(dot)
 rows.splice(2+i,0,spawn({press:{},style:'',children:[dot,label,box('margin-left:auto;color:#aac4d9;font-size:.77em;letter-spacing:0;@media(max-width:480px){display:none}',notes[i])]}))
 }
 rows.splice(2,0,box(micro+'padding:1.4em 1em .8em;color:#94dff9;','GRAPHICS   /   THIS DEVICE'))
 }
 const panel=box('position:relative;width:min(95%,31em);padding:clamp(5px,2vh,1.5em) 1.3em;max-height:98vh;@media(max-height:400px){font-size:11px;}border:1px solid #a5cce351;border-radius:5px;background:linear-gradient(122deg,#1b3143f2,#0a1422f5 57%,#0c1120fa);box-shadow:0 1em 4em #000a,inset 0 1px #ffffff22;backdrop-filter:blur(20px);animation:prefOpen .17s ease-out;@keyframes prefOpen{from{opacity:0;transform:translateY(.4em)}}','',[box('position:absolute;left:0;right:0;top:0;height:2px;background:linear-gradient(90deg,transparent,#86edff 19%,#d8f8ff 36%,#afa8fc 62%,transparent);'),heading,...rows])
 const root=spawn({press:{},style:'position:absolute;inset:0;padding-right:env(safe-area-inset-right);background:radial-gradient(ellipse,#03091457,#020713cc);display:flex;align-items:center;justify-content:center;z-index:20000;animation:prefsIn .26s ease-out;@keyframes prefsIn{from{opacity:0}}font:600 clamp(13px,2.45vmin,23px) Arial;',children:[panel]})
 sheet={root,rows:rows.filter(b=>b.press),state,track,handle,picks};focus=0
}
export function closePrefs(){if(sheet)leaveGlass(sheet.root);sheet=null}
export function preferences(v,n,show=false){
 const fresh=!sheet
 if(fresh){if(!show)return false;mount(v);cue(1)}else if(!sheet.picks){closePrefs();mount(v)}
 const {rows,state,track,handle}=sheet
 if(!fresh){
  if(n.back||n.pause||v.settings.pressed){closePrefs();cue(2);return true}
  if(n.up||n.down){focus=(focus+(n.up?rows.length-1:1))%rows.length;cue(0)}
  let i=rows.findIndex(b=>b.press.pressed)
  if(n.ok)i=focus
  if(!focus&&(n.left||n.right))i=0
  if(i===rows.length-1){closePrefs();cue(2);return true}
  if(i>=0){focus=i;cue(1);if(i===0)v.hideDialogue=!v.hideDialogue;else if(i===1)open('spawn:settings/sound');else if(me.builds)v[preference()]=i-1}
 }
 const on=!v.hideDialogue,key=focus+':'+on+':'+tier(v)
 if(sheet.key===key)return true
 sheet.key=key;state.text=on?'ON':'OFF';state.style=micro+(on?tint:'color:#abbaca;')
 track.style=`position:relative;width:2.4em;height:1.16em;border-radius:1em;background:${on?'#82eaff':'#445468'};transition:background .18s;`
 handle.style=`position:absolute;top:.16em;left:${on?1.4:.16}em;width:.84em;height:.84em;background:${on?'#112437':'#cedbe6'};border-radius:50%;transition:left .16s;`
 sheet.picks.forEach((dot,i)=>dot.style=`width:1em;height:1em;border-radius:50%;border:1px solid ${i===tier(v)?'#96efff;background:#8befff;box-shadow:inset 0 0 0 .18em #102031,0 0 .6em #76edff55':'#708899'};margin:0 .15em;`)
 rows.forEach((b,i)=>b.style=flex+`cursor:pointer;gap:1em;padding:0 1em;height:clamp(33px,11vh,3.6em);font:600 .92em Arial;letter-spacing:.055em;border-top:1px solid #add8ff26;transition:background .15s,color .15s;${i===rows.length-1?'margin-top:.7em;':''}${focus===i?'color:white;box-shadow:inset 2px 0 #9defff;background:linear-gradient(90deg,#69d4ff30,#477fbb0d);.pauseIcon{color:#94efff;}':'color:#b7ccde;.pauseIcon{color:#94afc7;}'}&:hover{color:white;background-color:#98dcff13;}&:hover .pauseIcon{color:#a1f2ff;}&:active{background-color:#94eaff26;}`)
 return true
}
