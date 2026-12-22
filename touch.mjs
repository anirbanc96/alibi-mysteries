// Phones in either orientation, small browser windows and touch-enabled tablets.
export const touchLayout = matchMedia('(any-pointer: coarse), (max-width: 920px), (max-width: 1024px) and (max-height: 540px)')

const axes={left:[-1,0],up:[0,-1],down:[0,1],right:[1,0]}
export const joystick=`<div class="touch-pad" role="group" aria-label="Drag to walk or tap a direction">
  ${Object.keys(axes).map(dir=>`<button type="button" data-dir="${dir}" aria-label="Move ${dir}"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18"><path d="M3 12 9 6 15 12" stroke="currentColor" fill="none" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></svg></button>`).join('')}
  <span class="thumb" aria-hidden="true"></span>
</div>`

export function stickVector(x,y){
  const len=Math.hypot(x,y)
  if(len<=.13)return [0,0]
  const scale=Math.min(1,(len-.13)/.54)/len
  return [x*scale,y*scale]
}

// Keep manual movement separate from the keyboard. A second finger can still
// tap a marker or an action while the first holds the stick.
export function bindStick(pad,bind,{canMove,start,stop,nudge}){
  let id=null,rect,dx=0,dy=0,travel=0
  const thumb=pad.querySelector('.thumb')
  function steer(e){
    if(e.pointerId!==id)return
    const radius=rect.width*.5
    const x=(e.clientX-rect.left-radius)/radius
    const y=(e.clientY-rect.top-radius)/radius
    ;[dx,dy]=stickVector(x,y)
    const reach=Math.max(0,radius-thumb.offsetWidth/2-5)
    thumb.style.transform=`translate3d(${dx*reach}px,${dy*reach}px,0)`
  }
  function reset(){
    if(id===null)return
    const pointer=id
    id=null
    dx=dy=0
    pad.classList.remove('held')
    thumb.style.transform=''
    if(pad.hasPointerCapture(pointer))pad.releasePointerCapture(pointer)
    stop()
  }
  bind(pad,'pointerdown',e=>{
    if(id!==null||e.button!==0||!canMove())return
    e.preventDefault()
    start()
    rect=pad.getBoundingClientRect()
    id=e.pointerId
    travel=0
    pad.setPointerCapture(id)
    pad.classList.add('held')
    steer(e)
  })
  bind(pad,'pointermove',steer)
  bind(pad,'pointerup',e=>{
    if(e.pointerId!==id)return
    // Even a tap between two animation frames takes a short step.
    const x=dx,y=dy,remaining=42-travel
    reset()
    if(remaining>0&&(x||y)&&canMove())nudge(x,y,remaining)
  })
  for(const event of ['pointercancel','lostpointercapture']){
    bind(pad,event,e=>{if(e.pointerId===id)reset()})
  }
  bind(pad,'contextmenu',e=>e.preventDefault())
  bind(pad,'click',e=>{
    const dir=e.target.closest('[data-dir]')?.dataset.dir
    if(!dir||e.detail!==0||id!==null||!canMove())return
    start()
    nudge(...axes[dir],58)
  })
  return {
    get held(){return id!==null},
    get x(){return dx},
    get y(){return dy},
    moved(distance){travel+=distance},
    reset
  }
}
