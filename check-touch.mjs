import assert from 'node:assert/strict'

const original = globalThis.matchMedia
globalThis.matchMedia = media => ({media, matches:true})
const {bindStick,stickVector} = await import('./touch.mjs').finally(() => {
  if (original === undefined) delete globalThis.matchMedia
  else globalThis.matchMedia = original
})

assert.deepEqual(stickVector(.08,.08),[0,0])
assert.deepEqual(stickVector(.13,0),[0,0])
assert.ok(Math.abs(stickVector(.4,0)[0]-.5) < 1e-9)
assert.ok(Math.abs(Math.hypot(...stickVector(3,4))-1) < 1e-9)

const listeners = {}, thumb = {offsetWidth:30,style:{}}, nudges = []
let pointer = null, held = false, enabled = true, starts = 0, stops = 0
const pad = {
  querySelector: selector => selector === '.thumb' ? thumb : null,
  getBoundingClientRect: () => ({left:20,top:40,width:100,height:100}),
  classList: {add(){held=true},remove(){held=false}},
  setPointerCapture(id){pointer=id},
  hasPointerCapture: id => id === pointer,
  releasePointerCapture(){pointer=null}
}
const stick = bindStick(pad,(_,type,fn)=>{listeners[type]=fn},{
  canMove:()=>enabled, start:()=>starts++, stop:()=>stops++,
  nudge:(...step)=>nudges.push(step)
})
const send = (type,id=0,x=0,y=0) => listeners[type]({
  pointerId:id, button:0, clientX:70+x, clientY:90+y, preventDefault(){}
})
const click = detail => listeners.click({detail,target:{closest:()=>({dataset:{dir:'up'}})}})
function released(){
  assert.deepEqual([stick.held,held,pointer,stick.x,stick.y,thumb.style.transform],
    [false,false,null,0,0,''])
}

// The original finger owns the drag, even beyond the edge of the pad.
send('pointerdown')
assert.deepEqual([stick.held,held,pointer,stick.x,stick.y],[true,true,0,0,0])
send('pointermove',0,60,-80)
assert.match(thumb.style.transform,/translate3d/)
for(const event of ['pointerdown','pointermove','pointerup','pointercancel','lostpointercapture'])
  send(event,2,-50,0)
click(0)
assert.deepEqual([pointer,starts,stops,nudges.length],[0,1,0,0])
assert.ok(Math.abs(stick.x-.6)<1e-9 && Math.abs(stick.y+.8)<1e-9)
send('pointermove',0,2,3)
assert.deepEqual([stick.x,stick.y],[0,0])
send('pointerup')
released()

// Neither interruption nor a delayed capture notification should add a step.
for(const event of ['pointercancel','lostpointercapture']){
  send('pointerdown',3,50)
  if(event==='lostpointercapture')pointer=null
  send(event,3)
  send('pointerup',3)
  released()
}
assert.deepEqual([starts,stops,nudges.length],[3,3,0])

// A quick tap, a partly completed step and a long hold.
for(const distance of [0,12,90]){
  send('pointerdown',1,-50)
  stick.moved(distance)
  send('pointerup',1)
  send('lostpointercapture',1)
  released()
}
assert.deepEqual(nudges,[[-1,0,42],[-1,0,30]])
assert.equal(stops,6)

click(1) // Ignore the compatibility click following a touch.
enabled=false
click(0)
send('pointerdown',4,50)
released()
assert.equal(starts,6)
enabled=true
click(0) // Keyboard and assistive technology activation.
assert.deepEqual(nudges,[[-1,0,42],[-1,0,30],[0,-1,58]])
console.log('Touch steering, capture, interruptions, steps and accessible activation passed.')
