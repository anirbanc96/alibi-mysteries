import {$,icon,esc,label} from './ui.mjs?v=3'
import {cast,drawActor} from './actors.mjs?v=3'
import {artUrl} from './studio.mjs'
import {prop} from './props.mjs'
import {worldFor} from './journey.mjs?v=3'
import {design} from './designs.mjs'
import {tell,silence,reading,playAgain,isVoiced,pauseSpeech,resumeSpeech} from './voices.mjs'

const sequence={
  hound:{d:['H0','H1','H1','H0','H2','H3','H2'],p:['H3','M0','study','M1','M0','M1']},
  moonstone:{d:['E0','E0','M2','chamber','chamber','E1'],p:['M3','office','street','M3','M2','garden']},
  morgue:{d:['study','street','L2','office','study'],p:['water','L3','water','chamber','street']},
  scandal:{d:['H0','H1','L0','L0','L0'],p:['L1','hall','street','chamber','street']},
  styles:{d:['E2','garden','E2','chamber','street'],p:['garden','E2','garden','chamber','E2']}
}
const sheetNames={H:'hound-ink',M:'heath-ink',E:'estates-ink',L:'london-ink'}
const rooms=['study','hall','chamber','office','street','moor','garden','water']
function frame(el,code,url){
  if(url){el.style.backgroundImage='url("'+url+'")';el.classList.add('custom-photo');return}
  const room=rooms.indexOf(code)
  const file=room>=0?(room<4?'indoors':'outdoors'):sheetNames[code[0]]
  const i=room>=0?room%4:+code[1]
  const image=new Image()
  image.className='sheet'
  image.alt=''
  image.onload=()=>{
    if(!el.isConnected)return
    const fit=()=>{
      const w=el.clientWidth,h=el.clientHeight
      const scale=Math.max(w*2/image.naturalWidth,h*2/image.naturalHeight)*1.026
      const width=image.naturalWidth*scale,height=image.naturalHeight*scale
      Object.assign(image.style,{width:width+'px',height:height+'px',left:w/2-width*(i%2?.75:.25)+'px',top:h/2-height*(i>1?.75:.25)+'px'})
    }
    fit()
    const obs=new ResizeObserver(fit)
    obs.observe(el)
    el.disconnect=()=>obs.disconnect()
    el.append(image)
  }
  image.src=new URL('./assets/'+file+'.jpg',import.meta.url).href
}
export function panelsFor(c,role){
  const track=c[role]
  if(track.opening?.length)return track.opening
  const s=track.scenes[0],w=worldFor(c,role,0)
  const lines=(c.brief.match(/[^.!?]+[.!?]+|[^.!?]+$/g)||[c.brief]).slice(0,4)
  return [...lines.map((line,i)=>[w.room,s.place,'','Narrator',line,w.items[i%2][0]]),
    [w.room,s.place,track.name,'Narrator',track.objective,w.items[0][0]]]
}

const pauseSvg='<svg aria-hidden="true" viewBox="0 0 18 18" height="17" width="17" fill="currentColor"><path d="M3 2h4v14H3zm8 0h4v14h-4z"/></svg>'
export function intro(c,run,save,finish){
  const role=run.role,track=c[role],panels=panelsFor(c,role)
  const side=role[0]
  let index=Math.min(run.panel||0,panels.length-1),auto=true,raf,elapsed=0,stamp=0,ready=false,dead=false
  let time=0,animator=null,paused=false
  const control=new AbortController()
  const bind=(el,type,fn)=>el.addEventListener(type,fn,{signal:control.signal})
  const root=$('#main')
  document.title='Prologue · '+c.title
  root.innerHTML=`<section class="prologue" tabindex="-1" aria-label="Comic prologue">
    <div class="pro-top"><div><span class="kicker">Prologue <i></i> ${label(role)}</span><h1>${esc(c.title)}</h1></div>
    <button id="skip" class="text">Skip intro</button></div>
    <div class="strip" id="strip"></div>
    <div class="pro-footer">
      <div class="pro-nav"><button id="prev" aria-label="Previous panel">${icon('left')}</button>
      <span id="page-count"></span><button id="reread" aria-label="Replay narration" title="Replay narration">${icon('redo')}</button></div>
      <div class="progress">${panels.map((_,i)=>`<button aria-label="Panel ${i+1}"><i></i></button>`).join('')}</div>
      <div class="pro-nav"><button id="auto"></button><button class="btn gold" id="next"></button></div>
    </div></section>`
  const panel=$('#strip'),host=$('.prologue'),next=$('#next'),toggle=$('#auto')
  const bars=[...host.querySelectorAll('.progress button')]
  const stopPanel=()=>{
    for(const el of panel.querySelectorAll('.picture'))el.disconnect?.()
    silence()
  }
  function controls(){
    toggle.innerHTML=paused?icon('play',15)+' Resume':auto?pauseSvg+' Pause':icon('play',15)+' Auto'
    toggle.setAttribute('aria-label',paused?'Resume narration and autoplay':auto?'Pause narration and autoplay':'Enable autoplay')
    toggle.setAttribute('aria-pressed',String(auto))
  }
  function display(i){
    stopPanel()
    index=i
    run.panel=i
    save()
    const [room,place,person,who,caption,propId]=panels[i]
    const code=sequence[c.id]?.[side][i]||room
    const name=person||(who==='Narrator'?'':who)
    const custom=artUrl(c,'places',place)
    const face=artUrl(c,'cast',name)
    const speaker=who==='Narrator'?'Narrator':who
    const isLast=i===panels.length-1
    const text=caption.trim().replace(/^[“"]|[”"]$/g,'')
    const fullArt=rooms.includes(code)
    const altView=fullArt&&name&&!face
    const tag=`<b class="issue">${esc(place)}</b>`
    panel.innerHTML=`<div class="picture primary">${tag}</div>
       <div class="picture secondary"></div>
       <div class="picture inset-detail"><div class="close-object">${prop(propId)}</div></div>
       <div class="story-words ${speaker==='Narrator'?'narration':''}" aria-live="polite">
         <div class="byline"><span>${esc(speaker)}</span><i></i></div>
         <p>${speaker==='Narrator'?esc(text):'“'+esc(text)+'”'}</p>
       </div>`
    const primary=panel.querySelector('.primary'),second=panel.querySelector('.secondary')
    frame(primary,code,custom)
    const previous=panels[Math.max(i-1,0)]
    const supporting=fullArt?(i&&sequence[c.id]?.[side][i-1]||previous[0]):room
    frame(second,supporting,face||(!altView&&custom))
    const tint=design(c,'places',place)?.tint
    if(tint)primary.style.setProperty('--tint',tint+'26')
    animator=null
    if(name&&!face){
      const target=altView?primary:second
      const canvas=document.createElement('canvas')
      target.append(canvas)
      const ctx=canvas.getContext('2d'),model=cast(name,'',c)
      animator=t=>{
        const w=target.clientWidth,h=target.clientHeight
        if(!h||!w)return
        const ratio=Math.min(devicePixelRatio||1,2)
        if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){
          canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio)
        }
        ctx.clearRect(0,0,canvas.width,canvas.height)
        const scale=Math.min(h/(altView?210:147),w/130)/model.size
        ctx.setTransform(ratio,0,0,ratio,0,0)
        ctx.save()
        ctx.translate(w*(altView?.52:.5),h*.074+360*scale*model.size)
        drawActor(ctx,model,t,{scale,face:altView?1:-1,speaking:reading()&&who===name})
        ctx.restore()
      }
    }
    if(face)second.classList.add('portrait-art')
    bars.forEach((b,j)=>{
      b.classList.toggle('seen',j<i)
      b.classList.toggle('here',j===i)
      b.setAttribute('aria-current',j===i?'step':'false')
      b.firstChild.style.width=j<i?'100%':'0%'
    })
    $('#page-count').textContent=(i+1)+' / '+panels.length
    $('#prev').disabled=!i
    next.textContent=isLast?(run.scene?'Return to case':'Enter scene'):'Next panel'
    paused=false
    controls()
    ready=false
    elapsed=0
    time=Math.max(6900,2600+text.split(/\s+/).length*441,1900+[...text].length*73)
    panel.scrollTop=0
    host.focus({preventScroll:true})
    tell(c,[[who,caption]],c.expanded?c.id+'-'+side+'-'+i:'')
  }
  function forward(){
    if(index<panels.length-1)display(index+1)
    else finish()
  }
  function pause(){
    if(auto){
      auto=false
      paused=true
      pauseSpeech()
    }else{
      if(paused&&isVoiced())resumeSpeech()
      auto=true
      paused=false
    }
    controls()
  }
  function tick(t){
    if(dead)return
    const dt=stamp?Math.min(t-stamp,100):0
    stamp=t
    if(!document.hidden){
      animator?.(t/1000)
      if(auto&&!paused){
        elapsed+=dt
        bars[index].firstChild.style.width=Math.min(reading()?96:100,100*elapsed/time)+'%'
        if(elapsed>=time&&!reading()){
          ready=true
          if(index<panels.length-1)forward()
          else {auto=false;controls()}
        }
      }
    }
    raf=requestAnimationFrame(tick)
  }
  bind($('#prev'),'click',()=>display(Math.max(0,index-1)))
  bind(next,'click',forward)
  bind($('#skip'),'click',finish)
  bind(toggle,'click',pause)
  bind($('#reread'),'click',()=>{if(!isVoiced())playAgain();display(index)})
  bars.forEach((b,i)=>bind(b,'click',()=>display(i)))
  // Swipe between panels only. Entering the case still needs an explicit tap.
  let swipe
  bind(panel,'pointerdown',e=>{
    swipe=e.pointerType==='touch'&&e.isPrimary?{id:e.pointerId,x:e.clientX,y:e.clientY,index}:null
  })
  bind(panel,'pointercancel',()=>{swipe=null})
  bind(panel,'pointerup',e=>{
    const start=swipe
    swipe=null
    if(!start||start.id!==e.pointerId||start.index!==index)return
    const dx=e.clientX-start.x,dy=e.clientY-start.y
    if(Math.abs(dx)<Math.max(48,Math.abs(dy)*1.7))return
    const target=index-Math.sign(dx)
    if(target>=0&&target<panels.length)display(target)
  })
  bind(document,'visibilitychange',()=>{if(document.hidden&&auto)pause()})
  bind(window,'keydown',e=>{
    if(e.repeat||e.metaKey||e.ctrlKey||e.altKey||$('#modal').open)return
    if([' ','Enter'].includes(e.key)&&e.target.tagName==='BUTTON')return
    if(['ArrowRight','Enter','e','E'].includes(e.key)){e.preventDefault();forward()}
    else if(e.key==='ArrowLeft'&&index){e.preventDefault();display(index-1)}
    else if([' ','Escape'].includes(e.key)){e.preventDefault();pause()}
  })
  display(index)
  raf=requestAnimationFrame(tick)
  return ()=>{dead=true;cancelAnimationFrame(raf);control.abort();stopPanel()}
}
