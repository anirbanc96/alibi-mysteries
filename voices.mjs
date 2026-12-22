import {cast} from './actors.mjs?v=3'
import {icon} from './ui.mjs?v=3'
let on=true,serial=0,playing=false,replay=null,watchdog,spoken=null
let lastURL=''
try{on=localStorage.getItem('alibi-voices')!=='off'}catch{}
const voicePlayer=new Audio()
voicePlayer.preload='auto'
function indicator(active){
  document.querySelector('.voice-toggle')?.classList.toggle('audible',active)
}
voicePlayer.addEventListener('timeupdate',()=>indicator(!voicePlayer.paused&&voicePlayer.currentTime>0&&playing))
voicePlayer.addEventListener('pause',()=>indicator(false))
const synth=window.speechSynthesis
export const isVoiced=()=>on
export const reading=()=>playing
export const badge=()=>`<button class="voice-toggle" data-act="voice" aria-label="${on?'Mute':'Enable'} voices" aria-pressed="${on}" title="${on?'Mute':'Enable'} voices">${icon(on?'sound':'mute',19)}<span>Voices</span></button>`
export function silence(reset=true){
  serial++;playing=false
  indicator(false)
  clearTimeout(watchdog)
  voicePlayer.onended=voicePlayer.onerror=null
  if(!voicePlayer.paused)voicePlayer.pause()
  if(spoken){
    spoken.onend=spoken.onerror=null
    try{synth?.cancel()}catch{}
    spoken=null
  }
  if(reset)replay=null
}
export function toggleVoices(){
  on=!on
  try{localStorage.setItem('alibi-voices',on?'on':'off')}catch{}
  document.querySelectorAll('.voice-toggle').forEach(b=>b.outerHTML=badge())
  if(!on)silence(false)
  else replay?.()
}
export const playAgain=()=>{if(!on)toggleVoices();else replay?.()}
export function tell(c,lines,clip=''){
  silence()
  const todo=lines.filter(([,text])=>text)
  replay=()=>tell(c,lines,clip)
  if(!on||!todo.length)return
  const ticket=serial
  let cursor=0
  playing=true
  function end(){
    if(ticket!==serial)return
    indicator(false)
    playing=false
    clearTimeout(watchdog)
  }
  function say(){
    if(ticket!==serial)return
    clearTimeout(watchdog)
    if(!synth||!window.SpeechSynthesisUtterance||cursor>=todo.length){end();return}
    const [who,text]=todo[cursor++]
    const pref=c.language||'en-GB',w=cast(who||'Narrator','',c)
    let voices=synth.getVoices().filter(v=>v.lang.toLowerCase().startsWith(pref.split('-')[0].toLowerCase())&&v.localService!==false)
    const match=w.woman?/fiona|serena|ava|saman|kate|moira|victoria|kathy|karen|emily|susan|female|zira|hazel|siri.*female/i:/daniel|oliver|alex|arthur|james|fred|george|ryan|rishi|david|tom|mark|guy|\bmale/i
    voices.sort((a,b)=>Number(b.lang===pref)-Number(a.lang===pref))
    const set=voices.filter(v=>match.test(v.name))
    const next=new SpeechSynthesisUtterance(text.replace(/[“”]/g,'').replace(/\bDr /g,'Doctor '))
    next.lang=pref
    const voice=set.length?set[w.h%set.length]:voices[0]
    if(voice)next.voice=voice
    next.pitch=who==='Narrator'?.93:.93+(w.h%6)*.036
    next.rate=.94+(w.h%4)*.02
    spoken=next
    next.onstart=()=>{if(spoken===next)indicator(true)}
    next.onend=()=>{if(spoken===next){spoken=null;say()}}
    next.onerror=()=>{if(spoken===next){spoken=null;end()}}
    watchdog=setTimeout(()=>{if(ticket===serial)silence(false)},Math.max(9500,text.length*115))
    try{synth.resume();synth.speak(next)}catch{end()}
  }
  if(clip){
    const url=new URL('./voices/'+clip+'.mp3',import.meta.url).href
    let tried=false
    function fallback(){
      if(ticket!==serial||tried)return
      tried=true
      voicePlayer.onerror=voicePlayer.onended=null
      voicePlayer.pause()
      say()
    }
    voicePlayer.onended=end
    voicePlayer.onerror=fallback
    if(lastURL!==url||voicePlayer.error){voicePlayer.src=url;lastURL=url}
    else voicePlayer.currentTime=0
    watchdog=setTimeout(fallback,28000)
    voicePlayer.play().catch(fallback)
  }else say()
}
export function pauseSpeech(){
  if(!playing)return
  clearTimeout(watchdog)
  if(spoken)synth?.pause()
  else voicePlayer.pause()
  indicator(false)
}
export function resumeSpeech(){
  if(!playing)return
  if(spoken){synth?.resume();indicator(true)}
  else voicePlayer.play().catch(()=>silence(false))
  watchdog=setTimeout(()=>silence(false),30000)
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)silence(false)})
window.addEventListener('pagehide',()=>silence())
