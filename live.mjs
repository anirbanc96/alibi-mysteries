import {$,icon,esc,label} from './ui.mjs?v=3'
import {choose,nextScene,earned,response,options as choicesFor,attempt} from './engine.mjs?v=3'
import {artUrl} from './studio.mjs'
import {design} from './designs.mjs'
import {silence,tell,reading} from './voices.mjs'
import {cast} from './actors.mjs?v=3'
import {prop} from './props.mjs'
import {createCamera,mugshot} from './illustrate.mjs?v=3'
import {worldFor,layout,progress,nearest,dist,clamp} from './journey.mjs?v=3'
import * as audio from './audio.mjs'
import {touchLayout,joystick,bindStick} from './touch.mjs'

const bindings={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down',a:'left',w:'up',d:'right',s:'down'}
const compass='<svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" stroke="currentColor" stroke-width="1.7" fill="none"><circle cx="12" cy="12" r="9.5"/><path d="m16.5 7.5-6.4 2.6-2.6 6.4 6.4-2.6z" stroke-linejoin="round"/></svg>'
const bubbleIcon='<svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3h16q2 0 2 2v11q0 2-2 2h-7l-6 4v-4H4q-2 0-2-2V5q0-2 2-2" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M7 10h.01M12 10h.01M17 10h.01" stroke-linecap="round" stroke-width="2.6" stroke="currentColor"/></svg>'
const door='<svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true"><path d="M3 21h18M5 21V4h13v17M6 20l8 2V6L6 4m5 9h.3" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>'
const controls=`<span class="keys"><kbd>←</kbd><kbd>↑</kbd><kbd>↓</kbd><kbd>→</kbd> Move</span><span class="keys"><kbd>E</kbd> Interact</span>`
const portrait='<canvas class="player-art" width="230" height="230" aria-hidden="true"></canvas>'
const ok=(text,code='dismiss')=>`<button class="btn gold small" data-do="${code}">${text}<kbd>E</kbd></button>`
const strikeRow=n=>[0,1,2].map(i=>`<b class="${i<n?'hit':''}">${icon('x',17)}</b>`).join('')
const cut=s=>s.length>29?s.slice(0,28)+'…':s
export function enterWorld({run,c,save,advance}){
  const track=c[run.role],s=track.scenes[run.scene]
  const world={...worldFor(c,run.role,run.scene)}
  const nextPlace=track.scenes[run.scene+1]?.place
  if(c.expanded&&nextPlace&&nextPlace!==s.place)world.exit='Continue to '+nextPlace
  else if(c.expanded&&nextPlace)world.exit='Continue here'
  const art=name=>artUrl(c,'cast',name)
  const paper=(who,copy)=>`<div class="speech">${art(who)?`<img alt="" src="${art(who)}">`:''}<span>${esc(who)}</span><p>${esc(copy)}</p></div>`
  const freeInquiry=!!(s.ask||s.alt)
  const keyPrefix=c.id+'-'+run.role[0]+'-'
  const spoken=(who,text,clip='')=>tell(c,[[who||'Narrator',text]],clip&&c.expanded?keyPrefix+clip+run.scene:'')
  const {targets,back,spawn}=layout(world,s,run.scene)
  const byKey=k=>targets.find(a=>a.key===k)
  const person=(a,name,role)=>Object.assign(a,{model:cast(name,role,c),walk:0,phase:0,face:1})
  const player=person({type:'player',x:spawn[0],y:spawn[1]},track.name,run.role)
  if(run.walk?.scene===run.scene)Object.assign(player,{x:run.walk.x,y:run.walk.y,face:run.walk.face})
  const main=$('#main')
  main.innerHTML=`<section id="adventure" aria-label="Interactive scene" tabindex="-1">
    <div id="board">
      <div id="view"><canvas id="stage" aria-hidden="true" style="position:absolute"></canvas></div>
      <div id="hotspots"></div>
      <div id="scene-info"><div id="objective">
        <div class="folio"><span>Scene ${run.scene+1} / ${track.scenes.length}</span><i></i></div>
        <h1>${esc(s.place)}</h1>
        <div class="mission">${esc(world.goal)}</div>
        <button id="task" title="Walk to the next lead"></button>
      </div>
      <div class="mistakes"><span>Mistakes</span><div aria-label="${run.mistakes} out of 3">${strikeRow(run.mistakes)}</div></div></div>
      <div class="arrival">${esc(world.intro)}</div>
      <div id="story-overlay" aria-live="polite"></div>
    </div>
    <div id="console">
      <div class="identity">${portrait}<div><small>${label(run.role)}</small><strong>${esc(track.name)}</strong></div></div>
      <div class="commands"><button id="action" aria-live="polite"></button></div>
      <div class="move-help">${controls}</div>
      ${joystick}
    </div>
  </section>`
  const board=$('#board'),stage=$('#stage'),area=$('#adventure'),overlay=$('#story-overlay'),action=$('#action')
  const camera=createCamera(stage,world.room,artUrl(c,'places',s.place),design(c,'places',s.place)?.tint)
  const playerArt=$('.player-art')
  if(art(track.name))playerArt.outerHTML=`<img class="icon-portrait" src="${art(track.name)}" alt="">`
  else mugshot(playerArt,track.name,run.role,1,c)
  document.title=s.place+' · Alibi'
  window.scrollTo(0,0)
  area.focus({preventScroll:true})
  const controller=new AbortController()
  const bind=(on,type,callback)=>on.addEventListener(type,callback,{signal:controller.signal})
  let keys=new Set(),mode='',focus,active,route,near,lastHint='',pauseTime=0,t=0,last=0,raf,dead=false,savedAt=0
  let adjustX=null,approachTime=0,speaker=null,speakingUntil=0,stepped=0,decisionIndex=0
  const paused=()=>$('#modal').open||document.hidden
  const playable=()=>targets.filter(a=>a.type!=='exit'||active.complete)
  const stick=bindStick($('.touch-pad'),bind,{
    canMove:()=>!dead&&!mode&&!paused(),
    start(){
      keys.clear()
      route=null
      hideArrival()
      area.focus({preventScroll:true})
    },
    stop(){if(!dead)remember()},
    nudge(x,y,distance){
      move(x*distance,y*distance*.56,1/30)
      remember()
    }
  })
  function arrange(){
    const info=$('#scene-info'),task=$('#task')
    if(touchLayout.matches){
      area.prepend(info)
      $('.commands').append(task)
    }else{
      board.append(info)
      $('#objective').append(task)
    }
    release()
    update()
  }
  bind(touchLayout,'change',arrange)
  function hint(a){
    if(!a)return ''
    if(a.type==='exit')return a.label
    if(a.type==='npc')return 'Talk to '+a.label
    if(!s.speaker&&a.key===active.next&&!active.missing.length)return 'Decide · '+a.label
    return 'Inspect '+a.label
  }
  function update(){
    active=progress(run,world,s)
    lastHint=''
    const lead=byKey(active.next)
    const explore=touchLayout.matches||freeInquiry&&!active.complete
    $('#task').title=explore?'Choose a person or object':'Walk to the next lead'
    $('#task').innerHTML=explore?`${touchLayout.matches?compass:icon('pin',18)}<span>Explore scene</span>`:
      `${active.complete?door:lead.type==='npc'?bubbleIcon:icon('search',16)}<span>${esc(hint(lead))}</span>`
    for(const a of targets){
      a.found=a.type==='item'&&active.seen.includes(a.i)
      const target=a.key===active.next&&(active.complete||!freeInquiry||active.seen.length>0)
      a.btn.classList.toggle('lead',target)
      a.btn.classList.toggle('known',a.found&&!target)
      a.btn.hidden=a.type==='exit'&&!active.complete
      a.btn.setAttribute('aria-label',hint(a))
      a.btn.innerHTML=`<span class="flag">${a.type==='exit'?door:a.type==='npc'?bubbleIcon:icon(a.found&&!target?'check':'search',18)}<span>${a.type==='exit'?'Exit':esc(cut(a.label))}</span></span>`
    }
    $('.mistakes div').innerHTML=strikeRow(run.mistakes)
    $('.mistakes div').setAttribute('aria-label',run.mistakes+' of 3 mistakes')
    const count=$('.counter')
    if(count)count.textContent=earned(run)+Object.values(run.observed).reduce((v,x)=>v+x.length,0)
  }
  for(const a of targets){
    if(a.type==='npc')person(a,a.label)
    const b=document.createElement('button')
    b.className='target '+a.type
    a.btn=b
    $('#hotspots').append(b)
    bind(b,'click',()=>seek(a))
  }
  arrange()
  function remember(){
    run.walk={scene:run.scene,x:player.x,y:player.y,face:player.face}
    run.updated=Date.now()
    savedAt=t
    save()
  }
  function release(){
    stick.reset()
    if(keys.size&&!dead)remember()
    keys.clear()
  }
  function closeup(type,a,html){
    silence()
    mode=type;focus=a;route=null
    release()
    overlay.innerHTML=html
    overlay.scrollTop=0
    area.dataset.mode=type
    $('#hotspots').inert=!!type
    $('#task').disabled=!!type
    action.disabled=!!type
    lastHint=''
    adjustX=null
    if(a){
      const gap=a.type==='npc'?161:124
      let side=player.x<a.x?-1:1
      if(a.x+side*gap>1540||a.x+side*gap<60)side*=-1
      if(Math.abs(player.x-a.x)<gap||side*(player.x-a.x)<0)adjustX=a.x+side*gap
      player.face=-side
      if(a.type==='npc')a.face=-player.face
    }
    speaker=a?.type==='npc'?a:null
    speakingUntil=t+3.8
    if(type)hideArrival()
    area.focus({preventScroll:true})
  }
  function hideArrival(){$('.arrival')?.classList.add('away')}
  function dismiss(retry=false){
    if(mode==='inquiry'&&retry)return decide(focus,true)
    if(mode==='reply'){
      if(run.outcome)return ending()
      if(run.picked===0){run.exiting=run.scene}
      else nextScene(run)
      remember();update()
      if(retry&&run.picked===null)return decide(focus)
    }
    if(mode==='ending')return
    closeup('',null,'')
  }
  function ending(){
    const winner=run.outcome==='won'?run.role:run.role==='detective'?'perpetrator':'detective'
    closeup('ending',null,`<section class="final-panel">
      <div class="kicker">Case closed · You ${run.outcome}</div>
      <h2>The ${winner} wins</h2><p>${esc(track[run.outcome==='won'?'win':'loss'])}</p>
      <div class="actions"><button class="btn small gold" data-act="again">${icon('redo',18)}Play again</button>
      <button class="btn small outline" data-act="roles" data-id="${c.id}">Switch roles</button>
      <button class="text" data-act="home">Case Library</button></div></section>`)
    spoken('Narrator',track[run.outcome==='won'?'win':'loss'])
  }
  function reply(a){
    const good=run.picked===0
    const [mine,theirs]=attempt(run,s)
    closeup('reply',a,`<div class="exchange">
      <div class="player-line"><strong>You</strong> ${esc(mine)}</div>
      ${paper(s.speaker&&/^["“]/.test(theirs)?s.speaker:s.title,theirs)}
      <div class="next-line"><span class="${good?'success':'error'}">${icon(good?'check':'x',18)}${good?'Clue recorded':'Mistake '+run.mistakes+' of 3'}</span>
      ${ok(run.outcome?'See ending':good?'Continue':'Try again')}</div>
    </div>`)
    tell(c,[[track.name,mine],[s.speaker&&/^["“]/.test(theirs)?s.speaker:'Narrator',theirs]])
    if(!good)area.animate?.([{transform:'translateX(-4px)'},{transform:'translateX(5px)'},{transform:'translateX(0)'}],180)
  }
  function answer(i){
    if(mode!=='decide'||run.failed.includes(i)||run.picked!==null)return
    choose(run,i,track)
    audio.signal(run.picked===0)
    remember()
    update()
    reply(focus)
  }
  function askMore(){
    if(mode!=='decide'||!s.ask)return
    const [question,answer]=s.ask
    ;(run.questions??={})[run.scene]=true
    remember();update()
    closeup('inquiry',focus,`<div class="exchange">
      <div class="player-line"><strong>You</strong> ${esc(question)}</div>
      ${paper(s.speaker||'Observation',answer)}
      <div class="next-line"><button class="text" data-do="explore">Keep exploring</button>${ok('Continue')}</div>
    </div>`)
    tell(c,[[track.name,question],[s.speaker||'Narrator',answer]])
  }
  function decide(a,quiet=false){
    const quick=c.genre==='Close reading'
    const prompt=quick?(run.role==='detective'?'Which passage comes next?':'Which passage came before?'):
      s.speaker&&s.choices.some(x=>/^["“]/.test(x[0]))?'Your reply':'Your move'
    const options=choicesFor(run,s).map((i,k)=>`<button data-choice="${i}" ${run.failed.includes(i)?'disabled':''}><kbd>${k+1}</kbd><span>${esc((i===3?s.alt:s.choices[i])[0])}</span></button>`).join('')
    closeup('decide',a,`<div class="exchange">
      ${paper(s.line?s.speaker:s.title,s.line||s.text)}
      ${s.ask?`<button class="followup" data-do="inquire"><kbd>Q</kbd><span>${esc(s.ask[0])}</span><small>${run.questions?.[run.scene]?'Revisit':'Free inquiry'}</small></button>`:''}
      <div class="choices-heading"><strong>${prompt}</strong>
        ${s.line?'<button class="text" data-act="notebook">Case notes</button>':''}
        <button class="text" data-do="dismiss">Keep exploring</button></div>
      <div class="responses">${options}</div>
    </div>`)
    decisionIndex=-1
    if(!quiet)spoken(s.speaker,s.line||s.text,s.speaker&&s.line?'s':'')
  }
  function interact(a){
    if(mode||!a||dead)return
    hideArrival()
    if(a.key==='exit'){
      if(!active.complete)return
      closeup('depart',null,'')
      return
    }
    if(!active.complete&&a.key===active.speaker&&(!active.missing.length||freeInquiry&&a.type==='npc'))return decide(a)
    if(a.type==='item'){
      if(!a.found){
        active.seen.push(a.i)
        audio.finding()
        update()
        remember()
      }
      const canAct=!active.complete&&!active.missing.length&&(active.speaker===a.key||freeInquiry&&!s.speaker)
      closeup('look',a,`<div class="discovery">
        <div class="evidence-art">${prop(a.id)}</div>
        <div class="evidence-copy"><div class="kicker">${icon('note',15)}Field note</div>
        <h2>${esc(a.label)}</h2><p>${esc(a.detail)}</p>
        ${canAct?`<div class="ask-row">${ok('Consider options','decide')}<button class="text" data-do="explore">Keep exploring</button></div>`:ok('Keep exploring')}</div>
      </div>`)
      spoken('Narrator',a.detail)
    }else{
      const after=a.key==='speaker'&&active.complete
      const line=after?response(run,s)[1]:a.detail||s.text
      const cue=a.key==='speaker'&&active.missing.length&&!after?'First, '+hint(byKey(active.next)).replace(/^Inspect/,'inspect')+'.':''
      closeup('talk',a,`<div class="exchange">${paper(after?'Case notes':a.label,line)}<div class="next-line"><span>${esc(cue)}</span>${ok('Keep exploring')}</div></div>`)
      spoken(a.label,line,after?'':a.key==='extra'?'x':s.line?'s':'')
    }
  }
  function seek(a){
    if(mode||dead)return
    release()
    area.focus({preventScroll:true})
    hideArrival()
    if(dist(player,a)<=185){route=null;interact(a);return}
    const dir=player.x<a.x?-1:1
    const targetX=a.x+dir*(a.type==='exit'?25:a.type==='npc'?162:127)
    approachTime=t;route={x:clamp(targetX,60,1540),y:a.y+20,owner:a}
  }
  function explore(){
    if(!touchLayout.matches&&(!freeInquiry||active.complete))return seek(byKey(active.next))
    const opts=playable().map((a,i)=>`<button data-walk="${a.key}"><kbd>${i+1}</kbd>${a.type==='npc'?bubbleIcon:icon('search',16)}<span>${esc(hint(a))}</span>${a.found?icon('check',16):''}</button>`).join('')
    closeup('explore',null,`<div class="exchange">
      ${paper(s.place,s.text)}
      <div class="choices-heading"><strong>Where will you go?</strong><button class="text" data-do="explore">Walk on my own</button></div>
      <div class="responses">${opts}</div>
    </div>`)
  }
  bind($('#task'),'click',explore)
  const actionTarget=()=>active.complete?byKey('exit'):near||byKey(active.next)
  bind(action,'click',()=>seek(actionTarget()))
  bind(stage,'click',e=>{
    if(mode)return
    release()
    area.focus({preventScroll:true})
    const rect=stage.getBoundingClientRect(),f=camera.frame
    const x=(e.clientX-rect.left)/f.ratio+f.x,y=(e.clientY-rect.top)/f.ratio+f.y
    const radius=touchLayout.matches?Math.max(85,23/f.ratio):85
    const hit=playable().filter(a=>Math.abs(x-a.x)<radius&&y>a.top-35&&y<a.y+12)
      .sort((a,b)=>Math.abs(x-a.x)-Math.abs(x-b.x))[0]
    if(hit)return seek(hit)
    approachTime=t;route={x:clamp(x,60,1540),y:clamp(y,back-10,842)}
    hideArrival()
  })
  bind(overlay,'click',e=>{
    const b=e.target.closest('button')
    if(!b)return
    if(b.dataset.walk){const a=byKey(b.dataset.walk);dismiss();seek(a);return}
    if(b.dataset.do==='dismiss')dismiss(true)
    else if(b.dataset.do==='explore')dismiss()
    else if(b.dataset.do==='inquire')askMore()
    else if(b.dataset.do==='decide')decide(focus)
    else if(b.dataset.choice!=null)answer(+b.dataset.choice)
  })
  function keydown(e){
    if(paused()||e.ctrlKey||e.altKey||e.metaKey)return
    const k=e.key.length===1?e.key.toLowerCase():e.key
    if(k==='Tab')return
    if((k==='Enter'||k===' ')&&document.activeElement?.tagName==='BUTTON')return
    if(![...Object.keys(bindings),'e','Enter',' ','Escape','1','2','3','4','q','n'].includes(k))return
    e.preventDefault()
    if(e.repeat)return
    if(mode==='depart')return
    if(k==='n')return $('[data-act="notebook"]').click()
    if(k==='Escape'){
      if(mode&&mode!=='ending'&&mode!=='depart')dismiss()
      else if(!mode)$('[data-act="pause"]').click()
      return
    }
    if(mode==='explore'){
      if(['1','2','3','4'].includes(k))overlay.querySelectorAll('[data-walk]')[+k-1]?.click()
      return
    }
    if(mode==='decide'){
      if(k==='q')return askMore()
      if(['1','2','3','4'].includes(k)){
        const idx=choicesFor(run,s)[+k-1]
        if(idx!=null)answer(idx)
        return
      }
      const buttons=[...overlay.querySelectorAll('[data-choice]:not(:disabled)')]
      if(bindings[k]){
        const dir=['down','right'].includes(bindings[k])?1:-1
        decisionIndex=decisionIndex===-1?(dir===1?0:buttons.length-1):(decisionIndex+dir+buttons.length)%buttons.length
        buttons[decisionIndex].focus()
      }else if(['Enter',' ','e'].includes(k)&&decisionIndex>=0)buttons[decisionIndex]?.click()
      return
    }
    if(['Enter',' ','e'].includes(k)){
      if(mode)overlay.querySelector('[data-do].gold')?.click()
      else if(near)interact(near)
      else {$('#task').animate?.([{opacity:.45},{opacity:1}],400)}
    }else if(!mode&&bindings[k]){
      stick.reset()
      hideArrival();keys.add(bindings[k]);route=null
      area.focus({preventScroll:true})
    }
  }
  bind(window,'keydown',keydown)
  bind(window,'keyup',e=>{
    const dir=bindings[e.key.length===1?e.key.toLowerCase():e.key]
    if(dir&&keys.delete(dir))remember()
  })
  function suspend(){
    if(route){route=null;remember()}
    release()
  }
  bind(window,'blur',suspend)
  bind(window,'resize',release)
  bind(document,'visibilitychange',()=>{if(document.hidden)suspend()})
  bind(window,'pagehide',()=>{suspend();remember()})
  function move(dx,dy,dt){
    const oldX=player.x,oldY=player.y
    player.x=clamp(player.x+dx,60,1540)
    player.y=clamp(player.y+dy,back-10,842)
    if(Math.abs(dx)>.05)player.face=Math.sign(dx)
    // Slip in front of another character instead of occupying the same floor space.
    for(const a of targets){
      if(a.type==='exit'||(a.type==='item'&&!a.stand))continue
      const overlap=1-Math.abs(a.x-player.x)/(a.type==='npc'?104:123)
      if(overlap>0&&Math.abs(player.y-a.y)<65){
        const toward=player.y<a.y-32&&a.y>back+35?-1:1
        const limit=a.y+toward*56*Math.sqrt(overlap)
        if((limit-player.y)*toward>0)player.y+=(limit-player.y)*Math.min(1,dt*17)
      }
    }
    const delta=Math.hypot(player.x-oldX,player.y-oldY)
    player.phase+=delta*Math.PI/112
    if(delta>.05){
      player.walk=Math.min(1,player.walk+dt*12)
      if(player.phase>stepped+Math.PI){stepped=player.phase;audio.step()}
    }
  }
  function animate(dt){
    const dx=stick.held?stick.x:Number(keys.has('right'))-Number(keys.has('left'))
    const dy=stick.held?stick.y:Number(keys.has('down'))-Number(keys.has('up'))
    const speed=375*dt
    let moving=false
    if(!mode&&(dx||dy)){
      const step=speed/Math.max(1,Math.hypot(dx,dy))
      move(dx*step,dy*step*.56,dt)
      if(stick.held)stick.moved(step*Math.hypot(dx,dy))
      moving=true
    }else if(!mode&&route){
      const len=Math.hypot(route.x-player.x,route.y-player.y)
      // A character or table can push the walker sideways from the exact approach point.
      const arrived=route.owner&&Math.abs(route.x-player.x)<9&&dist(player,route.owner)<190
      if(arrived||len<=Math.max(speed,4)||route.owner&&dist(player,route.owner)<(route.owner.type==='exit'?58:137)){
        const a=route.owner;route=null;remember()
        if(a)interact(a)
      }else if(t-approachTime>4.5){
        route=null;remember()
      }else{
        move(speed*(route.x-player.x)/len,speed*(route.y-player.y)/len,dt)
        moving=true
      }
    }
    if(mode&&adjustX!==null){
      const d=adjustX-player.x
      if(Math.abs(d)<1){adjustX=null;remember()}
      else{
        const offset=clamp(d,-dt*450,dt*450)
        player.x+=offset
        player.phase+=Math.abs(offset)*Math.PI/112
        player.walk=.65
        moving=true
      }
    }
    if(!moving)player.walk=Math.max(0,player.walk-dt*8)
    for(const a of targets){
      if(a.type!=='npc')continue
      const close=Math.abs(player.x-a.x)<255||mode||route?.owner===a
      const target=a.home+Math.sin(t*.77+a.model.h+(a.key==='extra'?2:0))*(a.key==='extra'?33:54)
      const pace=!close&&Math.abs(target-a.x)>4&&Math.sin(.77*t+a.model.h)>.2
      if(pace){
        const step=clamp(target-a.x,-dt*68,dt*68)
        a.x+=step;a.walk=Math.min(.68,a.walk+dt*3)
        a.phase+=Math.abs(step)*Math.PI/65
        a.face=Math.sign(step)
      }else{
        a.walk=Math.max(0,a.walk-dt*4)
        if(Math.abs(a.x-player.x)>37)a.face=a.x>player.x?-1:1
      }
    }
    if(!mode){
      near=nearest(player,playable(),active.next)
      const target=actionTarget()
      const ready=target===near
      const hintKey=target.key+ready+active.next
      if(lastHint!==hintKey){
        const sign=target.type==='exit'?door:target.type==='npc'?bubbleIcon:icon('search',20)
        const text=ready?(touchLayout.matches&&target.type==='exit'?'Continue':hint(target)):'Walk to '+(target.type==='exit'?'exit':target.label)
        action.innerHTML=`${ready?(touchLayout.matches?sign:'<kbd>E</kbd>'):icon('pin',19)}<span>${esc(text)}</span>`
        action.classList.toggle('ready',ready)
        lastHint=hintKey
      }
    }else if(lastHint!=='waiting'){
      action.textContent=mode==='decide'?'Choose a response':mode==='ending'?'Case closed':s.title
      action.classList.remove('ready')
      lastHint='waiting'
    }
    if(moving&&t-savedAt>1.5)remember()
    if(t>9)hideArrival()
  }
  function markers(){
    if(mode)return
    const {x,y,ratio:r,width:w,height:h}=camera.frame
    const touch=touchLayout.matches
    const placed=[]
    const visible=playable()
    const edge=a=>(a.x-x)*r<10||(a.x-x)*r>w-10
    if(touch)visible.sort((a,b)=>Number(edge(a))-Number(edge(b)))
    for(const a of visible){
      const left=(a.x-x)*r
      let top=(a.top-y)*r
      const off=edge(a)
      a.btn.classList.toggle('near',a===near)
      a.btn.classList.toggle('edge',off)
      a.btn.classList.toggle('west',left<w/2)
      if(touch){
        // Reserve a finger-sized target for each lead, including those beyond
        // the camera. Keep labels above their subjects and stack edge icons.
        const small=h<340||w>h&&h<457
        a.btn.classList.toggle('compact',small)
        const radius=off||small||a.type==='item'&&!a.btn.classList.contains('lead')&&a!==near?24:60
        const cx=clamp(left,radius+3,w-radius-3)
        let cy=clamp(off?h*.28:top-27,25,h-28)
        const clear=v=>placed.every(b=>Math.abs(cx-b.x)>=radius+b.radius||Math.abs(v-b.y)>=49)
        if(!clear(cy)){
          const options=placed.flatMap(b=>[b.y-50,b.y+50]).filter(v=>v>=24&&v<=h-24&&clear(v))
          cy=options.sort((a,b)=>Math.abs(a-cy)-Math.abs(b-cy))[0]??cy
        }
        placed.push({x:cx,y:cy,radius})
        a.btn.style.transform=`translate3d(${cx}px,${cy}px,0) translate(-50%,-50%)`
        continue
      }
      if(a.type==='npc'&&left<360&&top<188&&w>=760)top=Math.max(67,top-64)
      const side=Math.min(80,w*.18)
      a.btn.style.transform=`translate3d(${clamp(left,side,w-side)}px,${off?h*.52:clamp(top-9,44,h-50)}px,0) translate(-50%,-100%)`
    }
  }
  function frame(stamp){
    if(dead)return
    const dt=last?Math.min(.05,(stamp-last)*.001):0
    last=stamp
    if(paused()){
      if(keys.size||stick.held)release()
      route=null
    }else{
      t+=dt
      if(mode==='depart'){
        pauseTime+=dt
        if(pauseTime>.37){
          nextScene(run)
          delete run.walk;delete run.exiting
          save()
          advance()
          return
        }
      }
      animate(dt)
      camera.render(t,dt,player,targets,mode,focus,reading()||t<speakingUntil?speaker:null)
      markers()
    }
    raf=requestAnimationFrame(frame)
  }
  if(run.outcome)ending()
  else if(run.picked!==null&&run.exiting!==run.scene)reply(byKey(active.speaker))
  else if(run.exiting===run.scene)hideArrival()
  raf=requestAnimationFrame(frame)
  return ()=>{
    dead=true
    release()
    silence()
    controller.abort()
    cancelAnimationFrame(raf)
    camera.dispose()
  }
}
