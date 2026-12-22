import {libraryBooks} from './edition.mjs'
const lines=[]
for(const c of libraryBooks)for(const role of ['detective','perpetrator']){
  const r=c[role],key=c.id+'-'+role[0]+'-'
  r.opening.forEach((p,i)=>lines.push([key+i,p[3],p[4]]))
  r.scenes.forEach((s,i)=>{
    if(s.speaker&&s.line)lines.push([key+'s'+i,s.speaker,s.line])
    if(s.world.extra)lines.push([key+'x'+i,...s.world.extra])
  })
}
console.log(JSON.stringify(lines))
