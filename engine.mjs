export const LIMIT=3
export function newRun(id, role) {
  return {id, role, scene:0, mistakes:0, failed:[], picked:null, outcome:'', order:shuffle(), updated:Date.now(),edition:2}
}
function shuffle() {
  const a=[0,1,2]
  for(let i=2;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[a[i],a[j]]=[a[j],a[i]]
  }
  return a
}
export function choose(run,index,track){
  const extra=index===3&&track.scenes[run.scene]?.alt
  if(run.outcome || run.picked!==null || (!extra&&![0,1,2].includes(index)) || run.failed.includes(index)) return
  run.picked=extra?0:index
  if(index!==0&&!extra) {
    run.mistakes++
    run.failed.push(index)
    if(run.mistakes>=LIMIT)run.outcome='lost'
  } else {
    ;(run.answers??={})[run.scene]=index
    if(run.scene===track.scenes.length-1)run.outcome='won'
  }
  run.updated=Date.now()
}
export const response=(r,s,i=r.scene)=>r.answers?.[i]===3&&s.alt?s.alt:s.choices[0]
export function options(r,s){
  if(!s.alt)return r.order
  const choices=[...r.order]
  choices.splice((r.scene+choices[0]+choices[2])%4,0,3)
  return choices
}
export const attempt=(r,s)=>r.picked===0?response(r,s):s.choices[r.picked]
export function nextScene(run){
  if(run.outcome || run.picked===null) return
  if(run.picked===0) {
    run.scene++
    run.failed=[]
    run.order=shuffle()
  }
  run.picked=null
  run.updated=Date.now()
}
export function earned(r){
  const last=r.legacyScenes?.at(-1)
  const omitted=last==null?0:last+1-r.legacyScenes.length
  return r.scene-omitted+(r.picked===0?1:0)
}
export const key=(id,role)=>id+'-'+role
