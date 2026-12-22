import classic from './classic-world.mjs'
import novel from './novel-world.mjs'
import {customWorld} from './custom.mjs'
import {design} from './designs.mjs'

const settings={...classic,...novel}
export function worldFor(c,role,n){
  const s=c[role].scenes[n]
  const world=s.world??settings[c.id]?.[role][n]??customWorld(s,n,c[role])
  const place=design(c,'places',s.place)
  return place?.room?{...world,room:place.room}:world
}
export function progress(run,world,s){
  run.observed??={}
  const seen=run.observed[run.scene]??=[]
  // A witness, either piece of physical evidence or a follow-up can start a line of inquiry.
  const flexible=!!(s.ask||s.alt)
  const missing=flexible ? (seen.length||run.questions?.[run.scene]?[]:[0]) :
    [0,1].filter(i=>!seen.includes(i)&&(i===0||world.gate==='both'||!s.speaker))
  const complete=run.picked===0
  const speaker=s.speaker?'speaker':'item0'
  const next=complete?'exit':missing.length?'item'+missing[0]:speaker
  return {seen,missing,next,complete,speaker}
}
export function layout(world,s,n){
  const outdoors=['moor','garden','street','water'].includes(world.room)
  const back=world.room==='moor'?725:world.room==='street'?690:655
  const slots=[
    [[414,back+60],[1315,back+12],[1025,back+40],[236,back+12]],
    [[1140,back+74],[408,back+20],[720,back+30],[1410,back+9]],
    [[860,back+40],[225,back+68],[1255,back+18],[530,back+35]],
    [[370,back+14],[1150,back+68],[820,back+50],[140,back+30]]
  ][n%4]
  const targets=world.items.map(([id,label,detail],i)=>{
    const [x,y]=slots[i]
    const ground=outdoors||['dog','footprint','stone','ash','rope','cane','window','case'].includes(id)
    const height=({dog:188,cane:184,window:218,case:112,portrait:125,footprint:68,ash:45})[id]||90
    const stand=ground?0:i===0?143:117
    return {type:'item',key:'item'+i,id,label,detail,i,x,y,stand,height,top:y-stand-height}
  })
  function person(key,label,line,[x,y]){
    return {key,type:'npc',label,detail:line,x,y,home:x}
  }
  if(s.speaker)targets.push(person('speaker',s.speaker,s.line,slots[2]))
  if(world.extra)targets.push(person('extra',...world.extra,slots[3]))
  const exitX=slots[s.speaker?2:0][0]>800?104:1496
  targets.push({type:'exit',key:'exit',label:world.exit,x:exitX,y:back+44,top:back-202})
  return {targets,back,spawn:[[648,922,670,624][n%4],Math.min(816,back+112)]}
}
export const dist=(a,b)=>Math.hypot(a.x-b.x,(a.y-b.y)*.82)
export function nearest(player,targets,next) {
  const available=targets.filter(a=>dist(player,a)<=(a.type==='exit'?190:201))
  if(next==='exit'&&available.some(a=>a.type==='exit'))return available.find(a=>a.type==='exit')
  return available.sort((a,b)=>dist(player,a)-dist(player,b)-(a.key===next?48:0)+(b.key===next?48:0))[0]
}
export const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
