import {cue} from './menuTone'
import {touchFX} from './kinetic'
let sheet,focus=0
function mount(){
 const rows=['SUBTITLES','SOUND & VOLUME   ↗','BACK'].map(text=>spawn({text,press:{},style:''}))
 const stamp=spawn({text:'G W C    /    SETTINGS',style:'font:900 1.12em Arial;letter-spacing:.12em;border-left:.36em solid #ef5138;padding:.15em .75em;color:#ffe1a4;margin-bottom:.7em'})
 const panel=spawn({style:'display:flex;flex-direction:column;gap:.44em;padding:1.5em;width:min(91vw,26em);background:linear-gradient(120deg,#163346,#081421);border:1px solid #a4def06b;box-shadow:0 .6em 2.5em #02090da8;',children:[stamp,...rows]})
 const root=spawn({press:{},style:'position:absolute;inset:0;background:#03101bb5;display:flex;align-items:center;justify-content:center;z-index:20000;font:700 clamp(13px,2.5vmin,22px) Arial;',children:[panel]})
 sheet={root,rows};focus=0
}
export function closePrefs(){if(sheet)destroy(sheet.root);sheet=null}
export function preferences(v,n,show=false){
 const fresh=!sheet
 if(fresh){if(!show)return false;mount();cue(1)}
 const {rows}=sheet
 if(!fresh){
  if(n.back||n.pause||v.settings.pressed){closePrefs();cue(2);return true}
  if(n.up||n.down){focus=(focus+(n.up?2:1))%3;cue(0)}
  let i=rows.findIndex(b=>b.press.pressed)
  if(n.ok)i=focus
  if(!focus&&(n.left||n.right))i=0
  if(i===2){closePrefs();cue(2);return true}
  if(i>=0){focus=i;cue(1);if(i===0)v.hideDialogue=!v.hideDialogue;else open('spawn:settings/sound')}
 }
 rows[0].text='SUBTITLES      ‹   '+(v.hideDialogue?'OFF':'ON')+'   ›'
 rows.forEach((b,i)=>b.style=touchFX+`;cursor:pointer;display:flex;align-items:center;padding:0 1em;height:2.9em;font:900 .93em Arial;letter-spacing:.04em;border-left:.22em solid ${focus===i?'#ffd388':'#527e93'};color:#fff2d8;background:${focus===i?'#bb3928':'#0c2232'};&:hover{background:#dd4731;}`)
 return true
}
