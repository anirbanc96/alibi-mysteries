import {roomIds,propIds} from './custom.mjs'

const line=(s,n=220)=>typeof s==='string'?s.replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g,' ').trim().slice(0,n):''
const set=(v,allowed)=>allowed.includes(v)?v:undefined
const color=v=>/^#[a-f0-9]{6}$/i.test(v)?v:undefined
const normalize=s=>s?.trim().toLowerCase().replace(/^221b?\s+/,'').replace(/^the /,'').replace(/, the maid$/,'')
export function visualIndex(data){
  const entries=(rows,kind)=>{
    if(!Array.isArray(rows))return []
    const out=[]
    for(const e of rows.slice(0,90)){
      const name=line(e?.name,160),description=line(e?.description,460)
      if(!name||out.some(m=>normalize(m.name)===normalize(name)))continue
      if(kind==='cast'){
        const traits={}
        for(const f of ['woman','stout','glasses','old','moustache','beard'])if(typeof e[f]==='boolean')traits[f]=e[f]
        for(const f of ['hair','skin','coat','tie'])if(color(e[f]))traits[f]=e[f]
        if(['bare','brim','bowler','flat','tall','check','bun','plume'].includes(e.hat))traits.hat=e.hat
        if(typeof e.size==='number'&&Number.isFinite(e.size))traits.size=Math.max(.85,Math.min(1.1,e.size))
        out.push({name,description,...traits})
      }else out.push({name,description,room:set(e.room,roomIds),tint:color(e.tint)})
    }
    return out
  }
  return {cast:entries(data?.cast,'cast'),places:entries(data?.places,'places')}
}
export const design=(c,kind,name)=>c?.visuals?.[kind]?.find(v=>normalize(v.name)===normalize(name))
export function shade(hex,amount){
  const values=hex.slice(1).match(/../g).map(a=>parseInt(a,16))
  return '#'+values.map(v=>Math.round(amount>0?v+(255-v)*amount:v*(1+amount)).toString(16).padStart(2,'0')).join('')
}
export function openingFor(track){
  if(!Array.isArray(track?.opening))return []
  return track.opening.slice(0,12).map(p=>Array.isArray(p)&&[set(p[0],roomIds)||'study',line(p[1],110),line(p[2],100),line(p[3],100)||'Narrator',line(p[4],420),set(p[5],propIds)||'book']).filter(p=>p&&p[4])
}
export const pair=v=>Array.isArray(v)&&line(v[0])&&line(v[1])?[line(v[0],250),line(v[1],420)]:undefined

