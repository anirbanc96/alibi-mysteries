import novels from './hound.mjs'
import classics from './classics.mjs'
import novelPages from './long-novels.mjs'
import classicPages from './long-classics.mjs'
import novelSettings from './novel-world.mjs'
import classicSettings from './classic-world.mjs'
import {roles} from './ui.mjs?v=3'

const pages={...novelPages,...classicPages}
const settings={...novelSettings,...classicSettings}
const expand=book=>{
  const c={...book,expanded:true}
  for(const role of roles){
    const {opening,insert,branches}=pages[c.id][role]
    const scenes=[],original=[]
    book[role].scenes.forEach((s,i)=>{
      for(const [at,newScene] of insert)if(at===i+1)scenes.push(newScene)
      original.push(scenes.length)
      scenes.push({...s,world:settings[c.id][role][i],...branches[i+1]})
    })
    c[role]={...book[role],scenes,opening,original}
  }
  return c
}
export const libraryBooks=[novels[0],...classics,novels[1]].map(expand)

// An old save refers to the original scene index. Keep its location, findings and mistakes.
export function migrateSave(run,c){
  if(!c?.expanded||run.edition===2)return
  const map=c[run.role].original
  if(map[run.scene]==null)return
  if(run.observed)run.observed=Object.fromEntries(Object.entries(run.observed).map(([n,v])=>[map[n],v]))
  if(run.exiting===run.scene)run.exiting=map[run.scene]
  run.legacyScenes=map.filter(i=>i<=map[run.scene])
  run.scene=map[run.scene]
  delete run.walk
  run.edition=2
}
export const skipped=(r,i)=>r.legacyScenes&&i<=r.legacyScenes.at(-1)&&!r.legacyScenes.includes(i)

