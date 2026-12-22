import {$,esc,icon,pop,close,toast,art,meta,roles,label} from './ui.mjs?v=3'
import {newRun,earned,key,response} from './engine.mjs?v=3'
import {enterWorld} from './live.mjs?v=5'
import {touchLayout} from './touch.mjs'
import {prop} from './props.mjs'
import {worldFor} from './journey.mjs?v=3'
import {libraryBooks as featured,migrateSave,skipped} from './edition.mjs'
import {intro} from './prologue.mjs?v=5'
import {badge,toggleVoices,silence} from './voices.mjs'
import {openStudio,preloadArt,forgetArt} from './studio.mjs'
import * as audio from './audio.mjs'
let maker

function controlsLayout(){
  document.body.classList.toggle('touch-ui',touchLayout.matches)
}
controlsLayout()
touchLayout.addEventListener('change',controlsLayout)

const walkHelp=`<span class="touch-tip">Drag the joystick or tap the ground to walk. Tap a person or clue to interact.</span><span class="key-tip">Use the arrow keys or WASD to walk. Press E near a person or clue.</span>`


const getStore=()=> {
  try{
    return JSON.parse(localStorage.getItem('alibi-library-1')) || {}
  }catch{return {}}
}
const {bookmarks=[],runs={},created=[]}=getStore()
const all=()=>[...created,...featured]
const find=id=>all().find(c=>c.id===id)
for(const r of Object.values(runs))migrateSave(r,find(r.id))
const latest=c=>Object.values(runs).filter(r=>r.id===c.id).sort((a,b)=>b.updated-a.updated)
const ongoing=c=>latest(c).find(r=>!r.outcome)
function persist() {
  try{
    localStorage.setItem('alibi-library-1',JSON.stringify({bookmarks,runs,created}))
    return true
  }catch{
    toast('Storage unavailable. Changes will last only in this tab.')
    return false
  }
}
let page='home',slide=0,search='',level='',category='All',mine='All',run
const logo=`<button class="logo" data-act="home" aria-label="Alibi home"><img src="./assets/print.svg" alt="">Alibi</button>`
const sound=()=>`<button class="bare sound" data-act="sound" aria-label="${audio.on()?'Mute':'Play'} ambience" aria-pressed="${audio.on()}" title="${audio.on()?'Mute':'Play'} ambience">${icon('music',21)}</button>`
function header() {
  const nav=`<nav aria-label="Main">
    <button data-act="home" ${page==='home'?'aria-current="page"':''}>Case Library</button>
    <button data-act="mine" ${page==='mine'?'aria-current="page"':''}>My Cases</button>
    <button data-act="help">How to Play</button></nav>`
  $('#mast').innerHTML=`<div class="wrap headbar">${logo}
  ${page==='game'?`<span class="playing-title">${esc(find(run.id).title)}</span>`:nav}
  <div class="tools">${page==='game'?badge():''}${sound()}<span class="rule"></span>
  ${page==='game'?`<button data-act="notebook" class="btn small outline" aria-label="Notebook">${icon('note',18)}Notebook <span class="counter">${earned(run)}</span></button>
  <button data-act="pause" class="bare leave" title="Pause game" aria-label="Pause game">${icon('menu',23)}</button>`:
  `<button data-act="create" class="btn small create">${icon('plus',19)}Create Case</button><button class="bare burger" data-act="menu" aria-label="Open menu" aria-expanded="false">${icon('menu',24)}</button>`}</div></div>`
}
function playButton(c){
  const open=ongoing(c)
  return `<button class="btn gold" data-act="${open?'resume':'roles'}" data-id="${c.id}">${icon('play',19)}${open?'Resume Case':'Play Case'}</button>`
}
function hero(){
  const c=featured[slide]
  $('#feature').innerHTML=`<div class="scene-bg">${art(c)}${c.id==='hound'?'<span class="drift"></span>':''}</div>
  <div class="wrap hero">
    <div class="intro">
      <div class="kicker"><i></i>Featured case · Live comic</div>
      <h1>${c.id==='hound'?'The Hound of the<br>Baskervilles':esc(c.title)}</h1>
      ${meta(c,true)}
      <p>${esc(c.summary)}</p>
      <div class="actions">${playButton(c)}<button class="btn outline" data-act="details" data-id="${c.id}">${icon('book',20)}Case Details</button></div>
    </div>
    <div class="carousel" role="group" aria-label="Featured cases">
      <button class="round" data-act="previous" aria-label="Previous case">${icon('left',22)}</button>
      <div class="dots">${featured.map((x,i)=>`<button aria-pressed="${i===slide}" aria-label="Feature ${esc(x.title)}" data-act="feature" data-index="${i}"></button>`).join('')}</div>
      <button class="round" data-act="next" aria-label="Next case">${icon('right',22)}</button>
    </div>
  </div>`
}
const isFiltered=()=>!!(level || category!=='All')
function drawLibrary(){
  document.title=page==='home'?'Alibi · Interactive Mysteries':'My Cases · Alibi'
  header()
  $('#main').innerHTML=`${page==='home'?'<section id="feature" aria-label="Featured case"></section>':''}
    <section class="wrap shelf ${page==='mine'?'personal':''}">
      <div class="toolbar">
        <h2>${page==='mine'?'My Cases':'Explore Cases'}</h2>
        <div class="finder">
          <label class="search">${icon('search',19)}<input id="query" maxlength="120" placeholder="Search cases..." aria-label="Search cases" type="search" value="${esc(search)}"></label>
          <button class="btn small outline ${isFiltered()?'applied':''}" data-act="filters">${icon('sliders',18)}Filters${isFiltered()?' ('+(+!!level+ +(category!=='All'))+')':''}</button>
        </div>
      </div>
      ${page==='mine'?`<div class="tabs">${['All','In progress','Saved','Created','Completed'].map(t=>`<button data-act="tab" data-tab="${t}" aria-pressed="${mine===t}">${t}</button>`).join('')}</div>`:''}
      <div id="results"></div>
    </section>`
  if(page==='home')hero()
  $('#query').oninput=e=>{search=e.target.value;results()}
  results()
}
function savedButton(c){
  const saved=bookmarks.includes(c.id)
  return `<button class="save round" aria-label="${saved?'Unsave':'Save'} ${esc(c.title)}" aria-pressed="${saved}" data-act="bookmark" data-id="${c.id}" title="${saved?'Remove from saved':'Save case'}">${icon('save',18)}</button>`
}
function card(c){
  const r=page==='mine'&&mine==='Completed'?latest(c).find(r=>r.outcome):ongoing(c)||latest(c)[0]
  const state=r?(r.outcome?(r.outcome==='won'?'Won':'Lost'):`Scene ${r.scene+1} of ${c[r.role].scenes.length}`):''
  return `<article class="case">
    <button class="card" data-id="${c.id}" data-act="details"><span class="cover">${art(c)}
      ${state?`<span class="ribbon">${state}</span>`:''}</span>
      <span class="card-info"><span class="card-title">${esc(c.title)}</span>
      <span class="author">${esc(c.author)}</span>${meta(c)}</span></button>
    ${savedButton(c)}</article>`
}
function results(){
  const q=search.trim().toLowerCase()
  let list=all().filter(c=>(c.title+' '+c.author+' '+c.genre).toLowerCase().includes(q) && (!level||level===c.difficulty) && (category==='All'||category===c.genre))
  if(page==='home'&&!q&&!isFiltered())list=list.filter(c=>c!==featured[slide])
  if(page==='mine')list=list.filter(c=>{
    const playing=!!ongoing(c),saved=bookmarks.includes(c.id),own=created.includes(c),completed=latest(c).some(r=>r.outcome)
    return ({All:playing||saved||own||completed,'In progress':playing,Saved:saved,Created:own,Completed:completed})[mine]
  }).sort((a,b)=>(latest(b)[0]?.updated||0)-(latest(a)[0]?.updated||0))
  const filter=!!q||isFiltered()
  $('#results').innerHTML=list.length?`<div class="grid">${list.map(card).join('')}</div>`:`<div class="empty">${icon(filter?'search':'folder',34)}
    <h3>${filter?'No matching cases':({'In progress':'No cases in progress',Completed:'No completed cases',Saved:'No saved cases',Created:'Create your first case',All:'Your case shelf is empty'})[mine]}</h3>
    <p>${filter?'Try a different title, author or difficulty.':mine==='Created'?'Bring a book or film to life.':'Play a case or use the bookmark to keep it here.'}</p>
    <button class="btn outline" data-act="${filter?'reset':mine==='Created'?'create':'home'}">${filter?'Clear search and filters':mine==='Created'?'Create Case':'Browse library'}</button></div>`
}
function filters(){
  const field=(name,title,values,active)=>`<fieldset><legend>${title}</legend><div class="chips">${values.map(v=>`<label><input name="${name}" type="radio" value="${esc(v)}" ${active===v?'checked':''}><span>${esc(v)}</span></label>`).join('')}</div></fieldset>`
  pop(`<h2 id="dialog-title">Filter cases</h2><form id="filter">
    ${field('level','Difficulty',['All','Easy','Medium','Hard'],level||'All')}
    ${field('genre','Genre',['All',...new Set(all().map(c=>c.genre))],category)}
    <div class="actions"><button type="submit" class="btn gold">Apply filters</button><button type="button" data-act="reset-filter" class="btn outline">Clear filters</button></div></form>`)
  $('#filter').onsubmit=e=>{
    e.preventDefault()
    const data=new FormData(e.target)
    level=data.get('level')==='All'?'':data.get('level')
    category=data.get('genre')
    close()
    drawLibrary()
  }
}
function details(c) {
  preloadArt(c)
  pop(`<div class="detail-cover">${art(c)}</div>
    <div class="inset"><div class="kicker">${esc(c.genre)} ${c.year?' · '+esc(c.year):''}</div>
    <h2 id="dialog-title">${esc(c.title)}</h2>${meta(c,true)}
    <p>${esc(c.brief)}</p>
    ${c.source?`<a target="_blank" rel="noopener noreferrer" href="${esc(c.source)}">Source · ${esc(new URL(c.source).hostname)}</a>`:''}
    <div class="actions">${playButton(c)}${latest(c).length?`<button class="btn outline" data-act="roles" data-id="${c.id}">Choose role</button>`:''}${savedButton(c)}</div>
    ${latest(c).filter(r=>r.outcome).map(r=>`<button class="review" data-act="review" data-role="${r.role}" data-id="${c.id}">${icon('note',17)}${label(r.role)} · ${r.outcome} · Review ending</button>`).join('')}
    <div class="utilities"><button data-act="studio" data-id="${c.id}">Art Studio</button>${created.includes(c)?`<button data-act="export" data-id="${c.id}">Export case</button><button data-act="remove" data-id="${c.id}">Remove case</button>`:''}</div></div>`,'details')
}
function pickRole(c) {
  preloadArt(c)
  pop(`<div class="kicker">${esc(c.title)}</div><h2 id="dialog-title">Choose your role</h2>
    <div class="roles">${roles.map(role=>{
      const prev=runs[key(c.id,role)]
      const action=prev?(prev.outcome?'Play again':'Resume · Scene '+(prev.scene+1)):'Begin case'
      return `<button class="role ${role}" data-act="start" data-role="${role}" data-id="${c.id}">
        <span class="portrait"></span><span class="role-name">${label(role)}</span>
        <span class="desc">${role==='detective'?'Follow the clues and uncover the truth.':'Stay ahead of the investigation.'}</span>
        <span class="role-start">${icon('play',15)}${action}</span></button>`
    }).join('')}</div><p class="fine">The prologue has spoken dialogue and captions. ${walkHelp} The perpetrator’s path contains spoilers.</p>`,'pick')
}
function help(){
  pop(`<div class="kicker">Alibi</div><h2 id="dialog-title">How to play</h2><div class="guide">
    <h3>${icon('masked')}Choose a side</h3><p>Open a case and play as the detective or the perpetrator. Each has a separate path through the story. The perpetrator’s path can change the ending.</p>
    <h3>${icon('search')}Explore the scene</h3><p>${walkHelp} Choose a marker to walk over and interact automatically. Explore scene lists people and objects, including those outside the frame.</p><h3>${icon('note')}Follow the evidence</h3><p>Follow a witness or inspect either object. Choose Free inquiry<span class="key-tip"> or press Q</span> to ask a follow-up. These questions never cost a mistake. Several approaches may work. Tap a reply<span class="key-tip"> or use the numbered keys</span>. After a breakthrough, walk to the exit. Open the notebook to review clues. The menu pauses the game.<span class="key-tip"> Use N and Escape for shortcuts.</span></p>
    <h3>${icon('level')}Stay in the game</h3><p>Wrong choices cost one mistake each. After three across the case, your opponent wins. Finish every scene to win.</p>
    <h3>${icon('sound')}Voices and art</h3><p>Pause the prologue to read, replay a panel, or advance at your own pace. Use Voices to mute or enable speech. The in-game menu lets you replay the opening. Open Art Studio in Case Details to add portraits and scenery from your own AI chat.</p>
    <h3>${icon('folder')}Return to a case</h3><p>Progress saves separately for both roles in this browser. Find saved and finished stories in My Cases. Use Create Case to play your own story.</p>
  </div><button class="btn gold" data-act="close">Got it</button>`)
}
async function play(c,role,restart=false) {
  const intent=++launch
  await preloadArt(c)
  if(intent!==launch)return
  const k=key(c.id,role)
  if(!runs[k]||runs[k].outcome||restart)runs[k]=newRun(c.id,role)
  run=runs[k]
  run.updated=Date.now()
  page='game'
  close()
  persist()
  if(!run.introduced)showIntro()
  else showScene()
}
let leaveWorld,launch=0
function showIntro(){
  close()
  leaveWorld?.()
  document.body.classList.add('live')
  header()
  window.scrollTo(0,0)
  leaveWorld=intro(find(run.id),run,persist,()=>{
    run.introduced=true
    delete run.panel
    persist()
    showScene()
  })
}
function showScene(){
  leaveWorld?.()
  document.body.classList.add('live')
  header()
  leaveWorld=enterWorld({run,c:find(run.id),save:persist,advance:showScene})
}
function pause(){
  silence()
  const c=find(run.id),s=c[run.role].scenes[run.scene]
  pop(`<div class="kicker">Scene ${run.scene+1} · ${esc(s.place)}</div><h2 id="dialog-title">${esc(s.title)}</h2>
    <p>${esc(s.text)}</p>
    <p class="fine">${walkHelp} Choose Explore scene to see who and what is nearby.</p>
    <div class="actions"><button data-act="close" class="btn gold">Resume</button><button data-act="mine" class="btn outline">Save &amp; exit</button></div>
    <div class="utilities"><button data-act="prologue">Replay prologue</button><button data-act="restart">Restart role</button><button data-act="roles" data-id="${c.id}">Switch roles</button></div>`)
}
function notebook(){
  silence()
  const c=find(run.id),t=c[run.role]
  const items=t.scenes.slice(0,run.scene+1).map((s,i)=>{
    if(skipped(run,i))return ''
    const [myLine,result]=response(run,s,i)
    const obs=run.observed?.[i]||[],w=worldFor(c,run.role,i),solved=i<run.scene||run.picked===0
    return `<section class="entry"><h3>${esc(s.place)}</h3>
      ${i===run.scene?`<p>${esc(w.intro)}</p>`:''}
      ${obs.map(n=>`<div class="evidence-note"><span>${prop(w.items[n][0])}</span><div><strong>${esc(w.items[n][1])}</strong>${esc(w.items[n][2])}</div></div>`).join('')}
      ${s.ask&&run.questions?.[i]?`<p><strong>You</strong>${esc(s.ask[0])}</p><p>${esc(s.ask[1])}</p>`:''}
      ${solved?`<p class="deduction">${icon('check',17)} ${esc(s.clue)}</p>`:!obs.length?'<p>Inspect an object to record it here.</p>':''}
      <details ${i===run.scene&&!solved?'open':''}><summary>${solved?'Review scene':'Scene context'}</summary>
        <p>${esc(s.text)}</p>
        ${solved?`${s.line?`<p><strong>${esc(s.speaker)}</strong>“${esc(s.line)}”</p>`:''}
        <p><strong>You</strong>${esc(myLine)}</p><p>${esc(result)}</p>`:''}
      </details></section>`
  })
  pop(`<div class="kicker">${esc(t.name)}</div><h2 id="dialog-title">Case notebook</h2>
    <p>${esc(t.objective)}</p><div class="entries">${items.reverse().join('')}</div>
    <button class="btn outline" data-act="close">Back to case</button>`)
}
function library(where) {
  launch++;silence()
  leaveWorld?.();leaveWorld=null;document.body.classList.remove('live')
  close()
  page=where;search='';level='';category='All';mine='All';run=null
  if(where==='home')slide=0
  drawLibrary()
  window.scrollTo(0,0)
}
function ask(title,msg,act,c){
  pop(`<h2 id="dialog-title">${title}</h2><p>${esc(msg)}</p>
  <div class="actions"><button class="btn gold" data-act="${act}" data-id="${c.id}">${act==='again'?'Restart':'Remove'}</button>
  <button class="btn outline" data-act="close">Cancel</button></div>`)
}
function saveNew(c) {
  c.id='created-'+crypto.randomUUID()
  created.unshift(c)
  const saved=persist()
  library('mine')
  details(c)
  if(!saved)$('.inset').insertAdjacentHTML('afterbegin','<p class="error">Storage full or unavailable. Export this case before closing the tab.</p>')
}
document.addEventListener('click',async e=>{
  const b=e.target.closest('[data-act]')
  const nav=$('nav')
  if(nav && b?.dataset.act!=='menu') {
    nav.classList.remove('open')
    $('.burger').setAttribute('aria-expanded','false')
  }
  if(!b)return
  const {act,id,role,tab,index}=b.dataset
  const c=find(id)
  switch(act){
    case 'menu': b.setAttribute('aria-expanded',nav.classList.toggle('open'));break
    case 'voice':toggleVoices();break
    case 'prologue':delete run.panel;run.introduced=false;showIntro();break
    case 'studio':openStudio(c,()=>details(c));break
    case 'sound':
      try {await audio.toggle();b.outerHTML=sound()}catch{toast('Audio is unavailable in this browser.')}
      break
    case 'home':case 'mine':library(act);break
    case 'help': help();break
    case 'create':
      if(b.disabled)break
      b.disabled=true
      try{
        maker??=await import('./maker.mjs?v=3')
        if(b.isConnected)maker.createCase(saveNew,all(),details)
      }catch{toast('Case Studio could not load. Check your connection and reload the library.')}
      finally{b.disabled=false}
      break
    case 'close': close();break
    case 'tab': mine=tab;drawLibrary();break
    case 'previous':case 'next':case 'feature':
      slide=index!==undefined?+index:(slide+(act==='previous'?-1:1)+featured.length)%featured.length
      hero();results()
      if(!e.detail)$('#feature [data-act="'+act+'"]'+(index!==undefined?'[data-index="'+index+'"]':'')).focus({preventScroll:true})
      break
    case 'filters':filters();break
    case 'reset':search=''
    case 'reset-filter': level='';category='All';close();drawLibrary();break
    case 'details':details(c);break
    case 'bookmark':{
      const i=bookmarks.indexOf(id)
      if(i>=0)bookmarks.splice(i,1);else bookmarks.push(id)
      if(persist()&&!$('#modal').open)toast(i<0?'Saved to My Cases':'Removed from saved cases')
      b.outerHTML=savedButton(c)
      results()
      break
    }
    case 'review':await preloadArt(c);run=runs[key(c.id,role)];page='game';close();showScene();break
    case 'roles':pickRole(c);break
    case 'start':play(c,role);break
    case 'resume':play(c,ongoing(c).role);break
    case 'pause':pause();break
    case 'notebook':notebook();break
    case 'restart':ask('Restart this role?','This clears your current scenes, mistakes and notes for this role.','again',find(run.id));break
    case 'again':play(find(run.id),run.role,true);break
    case 'export':{
      const a=document.createElement('a')
      a.href=URL.createObjectURL(new Blob([JSON.stringify(c,null,2)],{type:'application/json'}))
      a.download='alibi-case.json';a.click()
      setTimeout(()=>URL.revokeObjectURL(a.href),1000);break
    }
    case 'remove': ask('Remove this case?',c.title+' and both saved roles will be deleted from this browser.','delete',c);break
    case 'delete':
      if(!created.includes(c))break
      await forgetArt(c)
      created.splice(created.indexOf(c),1)
      if(bookmarks.includes(id))bookmarks.splice(bookmarks.indexOf(id),1)
      roles.forEach(k=>delete runs[key(id,k)])
      persist();library('mine');break
  }
})
$('#modal').addEventListener('click',e=>{
  const {top,bottom,left,right}=e.target.getBoundingClientRect()
  if(e.target===$('#modal') && (e.clientX<left||e.clientX>right||e.clientY<top||e.clientY>bottom))close()
})
$('#modal').onclose=()=>{maker?.clearSource();if(!$('#modal').open)$('#modal').replaceChildren()}
document.addEventListener('keydown',e=>{
  if(e.repeat||e.altKey||e.ctrlKey||e.metaKey||$('#modal').open)return
  if(e.key==='Escape' && $('nav.open'))$('.burger').click()
})
drawLibrary()
const directCase=featured.find(c=>location.hash==='#play/'+c.id)
if(directCase)pickRole(directCase)
