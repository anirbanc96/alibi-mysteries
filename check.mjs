import assert from 'node:assert/strict'
import {existsSync,readFileSync} from 'node:fs'
import {newRun,choose,nextScene,earned,key} from './engine.mjs'
import {roles,esc} from './ui.mjs'
import {parseCase,exchange,generate,authorize,promptForChat} from './adapt.mjs'
import {readBook} from './bookfiles/books.mjs'
import {quickRead} from './quickread.mjs'
import novels from './hound.mjs'
import classics from './classics.mjs'

const cases=[...novels,...classics]
assert.equal(new Set(cases.map(c=>c.id)).size,5)
let count=0
for (const c of cases) {
  const parsed=parseCase(JSON.stringify(c))
  assert.notEqual(key(c.id,roles[0]),key(c.id,roles[1]))
  for(const role of roles){
    const t=parsed[role]
    assert.ok(t.scenes.length>=6)
    assert.ok(t.scenes.filter(s=>s.line).length>=2)
    count+=t.scenes.length
    const r=newRun(c.id,role)
    for(let i=0;i<t.scenes.length;i++){
      assert.equal(r.scene,i)
      assert.equal(r.outcome,'')
      assert.deepEqual([...r.order].sort(),[0,1,2])
      choose(r,0,t)
      assert.equal(earned(r),i+1)
      choose(r,1,t)
      assert.equal(r.mistakes,0)
      nextScene(r)
    }
    assert.equal(r.outcome,'won')
    const loser=newRun(c.id,role)
    for(const wrong of [1,2]){
      choose(loser,wrong,t)
      nextScene(loser)
      choose(loser,wrong,t)
      assert.equal(loser.mistakes,wrong)
      assert.equal(loser.scene,0)
      assert.equal(loser.outcome,'')
    }
    choose(loser,0,t)
    nextScene(loser)
    const resumed=JSON.parse(JSON.stringify(loser))
    assert.deepEqual(resumed.failed,[])
    assert.equal(resumed.scene,1)
    choose(resumed,1,t)
    assert.equal(resumed.outcome,'lost')
    nextScene(resumed)
    choose(resumed,0,t)
    assert.equal(resumed.outcome,'lost')
    assert.equal(earned(resumed),1)
  }
}
console.log(count+' scenes across 10 role paths. All win, loss, duplicate input and resume checks passed.')
const text='The brass key vanished. Henry stepped onto the landing. “Did you see the thief?” asked Henry. “I only heard the window,” said the clerk. Henry peered out. He opened the desk. A letter lay inside. “Who wrote the letter?” he asked. “A friend,” said the clerk. The clock stopped. The clerk reached for the key. Henry took his hand.'
const read=await readBook(new File([text],'evidence.txt'))
assert.equal(read,text)
const story=quickRead(read,'Test')
assert.ok(parseCase(JSON.stringify(story)).detective.scenes.length>=3)
assert.throws(()=>quickRead('A','B'))
await assert.rejects(readBook(new File(['invalid'],'corrupt.epub')))
await assert.rejects(readBook(new File(['binary'],'input.exe')))
assert.throws(()=>parseCase('bad data'))
assert.throws(()=>parseCase('{"title":"X"}'))
assert.throws(()=>parseCase(JSON.stringify(story),true))
assert.throws(()=>parseCase(JSON.stringify({...story,source:'javascript:alert(1)'}),true))
assert.equal(esc('<b>'),'&lt;b&gt;')
const input=JSON.stringify({...cases[0],source:'https://www.gutenberg.org/ebooks/2852'})
assert.equal(parseCase('Response\n'+input+'\n',true).title,cases[0].title)
assert.ok(promptForChat('Test',text).includes(text))
const {verifier,url}=await authorize()
assert.ok(!url.includes(verifier))
assert.ok(url.startsWith('https://openrouter.ai/auth?'))
const orig=globalThis.fetch
const calls=[]
try{
  globalThis.fetch=async (url,opt)=>{
    calls.push({url,body:JSON.parse(opt.body)})
    return Response.json(url.endsWith('auth/keys')?{key:'mock'}:{choices:[{message:{content:input}}]})
  }
  const token=await exchange(verifier,'one-time-test')
  await generate(token,'The Hound of the Baskervilles','')
  await generate(token,'Story',text)
  assert.equal(calls[1].body.plugins[0].id,'web')
  assert.ok(!calls[2].body.plugins)
  assert.ok(calls[2].body.messages[1].content.includes(text))
  assert.equal(calls[0].body.code_verifier,verifier)
}finally{globalThis.fetch=orig}
console.log('Book parsing, Quick Read, JSON validation and mocked generation passed.')
for(const file of ['index.html','game.css','styles.css','touch.css','live.css','live.mjs','touch.mjs','prologue.mjs','app.mjs','ui.mjs','maker.mjs','audio.mjs','bookfiles/books.mjs']){
  const path='./'+file
  const src=readFileSync(path,'utf8')
  for(const match of src.matchAll(/(?:src="|href="|url\(|from '|import\('|new URL\(')(\.\/[a-z0-9./-]+)/gi)){
    assert.ok(existsSync(new URL(match[1],new URL(path,import.meta.url))),match[1])
  }
}
console.log('Static references verified.')

import {worldFor,layout,progress,nearest} from './journey.mjs'
import {prop,propIds} from './props.mjs'
import {roomIds,propIds as allowedProps,readWorld} from './custom.mjs'
import novelsArt from './novel-world.mjs'
import classicsArt from './classic-world.mjs'

assert.deepEqual(new Set(propIds),new Set(allowedProps))
const staging={...novelsArt,...classicsArt}
const locations=new Set()
let objects=0, conversations=0
for(const c of [...cases,story])for(const role of roles){
  const run=newRun(c.id,role)
  const track=c[role]
  if(c!==story)assert.equal(staging[c.id][role].length,track.scenes.length)
  for(const [i,s] of track.scenes.entries()){
    const w=worldFor(c,role,i)
    if(c!==story)assert.equal(w,staging[c.id][role][i])
    assert.ok(roomIds.includes(w.room))
    assert.ok(w.goal&&w.intro&&w.exit)
    assert.equal(w.items.length,2)
    for(const [id,name,observation] of w.items){
      assert.ok(propIds.includes(id)&&name&&observation,id)
      assert.match(prop(id),/^<svg/)
    }
    if(c!==story){
      objects+=w.items.length
      locations.add(w.room)
      conversations+=Number(!!s.speaker)+Number(!!w.extra)
    }
    const {targets,back}=layout(w,s,i)
    const state=()=>progress(run,w,s)
    const visit=k=>{
      assert.equal(state().next,k)
      const a=targets.find(x=>x.key===k)
      assert.ok(a&&a.x>=60&&a.x<=1540&&a.y>=back&&a.y<=842,k)
      assert.equal(nearest({x:a.x,y:a.y+45},targets.filter(x=>x.type!=='exit'||state().complete),k),a)
    }
    visit('item0')
    state().seen.push(0)
    if(w.gate==='both'||!s.speaker){
      visit('item1')
      state().seen.push(1)
    }
    visit(s.speaker?'speaker':'item0')
    const save=JSON.parse(JSON.stringify(run))
    assert.deepEqual(progress(save,w,s),state())
    choose(run,0,track)
    if(!run.outcome)visit('exit')
    nextScene(run)
  }
  assert.equal(run.outcome,'won')
}
const example=structuredClone(cases[0])
const sourceScene=example.detective.scenes[0]
sourceScene.world=worldFor(cases[0],'detective',0)
const loaded=parseCase(JSON.stringify(example))
assert.deepEqual(worldFor(loaded,'detective',0),sourceScene.world)
assert.equal(readWorld({...sourceScene.world,room:'unknown'}),undefined)
assert.equal(readWorld({...sourceScene.world,items:[]}),undefined)
console.log('All walkable scenes passed. Built-in cases use',locations.size,'settings,',objects,'objects and',conversations,'character interactions.')

import {libraryBooks,migrateSave,skipped} from './edition.mjs'
import {attempt,response,options} from './engine.mjs'
import {cast} from './actors.mjs'
import {design} from './designs.mjs'
let panels=0,inquiries=0,alternate=0,clips=0
const recorded=name=>{
  const buffer=readFileSync('./voices/'+name+'.mp3')
  assert.ok(buffer.length>3000&&buffer[0]===255&&buffer[1]>=224,name)
  clips++
}
for(const c of libraryBooks){
  const imported=parseCase(JSON.stringify(c))
  for(const role of roles){
    const track=c[role],prefix=c.id+'-'+role[0]+'-'
    assert.ok(track.scenes.length>=14&&track.scenes.length<=16)
    assert.ok(track.opening.length>=5)
    assert.deepEqual(track.opening,imported[role].opening)
    track.opening.forEach(([room,place,shown,speaker,line,id],i)=>{
      assert.ok(roomIds.includes(room)&&place&&speaker&&line&&propIds.includes(id),[c.id,role,i,id].join(' '))
      recorded(prefix+i)
      panels++
    })
    const run=newRun(c.id,role),other=newRun(c.id,role)
    for(const [i,s] of track.scenes.entries()){
      if(s.speaker&&s.line)recorded(prefix+'s'+i)
      if(s.world.extra)recorded(prefix+'x'+i)
      const w=worldFor(c,role,i)
      const {targets}=layout(w,s,i)
      assert.ok(w.items.length===2&&w.items.every(([id])=>propIds.includes(id)))
      assert.deepEqual(imported[role].scenes[i].ask,s.ask)
      assert.ok(s.ask?.length===2&&s.ask[0]&&s.ask[1])
      inquiries++
      const p=progress(run,w,s)
      p.seen.push(1)
      assert.ok(!progress(run,w,s).missing.length)
      other.questions??={}
      other.questions[i]=true
      assert.ok(!progress(other,w,s).missing.length)
      assert.equal(other.mistakes,0)
      const order=options(run,s)
      assert.deepEqual([...order].sort(),s.alt?[0,1,2,3]:[0,1,2])
      if(s.alt)alternate++
      choose(run,0,track)
      choose(other,s.alt?3:0,track)
      assert.equal(other.mistakes,0)
      assert.deepEqual(attempt(other,s),s.alt||s.choices[0])
      assert.deepEqual(response(JSON.parse(JSON.stringify(other)),s),s.alt||s.choices[0])
      assert.equal(progress(other,w,s).next,'exit')
      assert.ok(targets.some(x=>x.key==='exit'))
      nextScene(run)
      nextScene(other)
    }
    assert.equal(run.outcome,'won')
    assert.equal(other.outcome,'won')
    const old={id:c.id,role,scene:2,walk:{scene:2},exiting:2,observed:{0:[0],2:[1]},mistakes:1}
    migrateSave(old,c)
    const prev=cases.find(x=>x.id===c.id)[role].scenes[2]
    assert.equal(track.scenes[old.scene].title,prev.title)
    assert.deepEqual(old.observed[old.scene],[1])
    assert.equal(old.exiting,old.scene)
    assert.ok(!skipped(old,old.scene))
    migrateSave(old,c)
    assert.equal(track.scenes[old.scene].title,prev.title)
  }
}
const fixture={...libraryBooks[0],visuals:{cast:[{name:'Sherlock Holmes',coat:'#716a33',skin:'#d79e71',hat:'bare',size:1.1}],places:[{name:'Baker Street',description:'A lamp by the window.',room:'hall',tint:'#222222'}]}}
const game=parseCase(JSON.stringify(fixture))
assert.equal(cast('Sherlock Holmes','',game).colors[1],'#716a33')
assert.equal(design(game,'places','221B Baker Street').room,'hall')
assert.equal(worldFor(game,'detective',0).room,'hall')
assert.equal(cast('Sherlock Holmes','detective',game).hat,'bare')
assert.ok(promptForChat('example').includes('VISUALS'))
console.log({panels,inquiries,alternate,clips},'Expanded cases, alternate outcomes, visuals, migrations and voiced scenes verified.')

await import('./check-touch.mjs')
