// Original, quietly looping piano harmonics over a filtered wind bed.
let ctx,master,interval,wind
export const on=()=>!!interval
function note(f,t,g,seconds=4) {
  const h=ctx.createOscillator()
  const v=ctx.createGain()
  h.frequency.value=f
  v.gain.setValueAtTime(0,t)
  v.gain.linearRampToValueAtTime(g,t+.07)
  v.gain.exponentialRampToValueAtTime(.00005,t+seconds)
  h.connect(v).connect(master)
  h.start(t)
  h.stop(t+seconds)
}
export function signal(yes){
  if(!on())return
  note(yes?440:146.83,ctx.currentTime,.12,1)
  note(yes?659.25:138.59,ctx.currentTime+.15,.08,1.7)
}
export async function toggle(){
  if(interval) {
    clearInterval(interval)
    interval=null
    master.gain.setTargetAtTime(0,ctx.currentTime,.08)
    wind.stop(ctx.currentTime+.5)
    return
  }
  ctx??=new AudioContext()
  await ctx.resume()
  master=ctx.createGain()
  master.gain.value=.32
  master.connect(ctx.destination)
  const buffer=ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate)
  const a=buffer.getChannelData(0)
  for(let i=0;i<a.length;i++)a[i]=Math.random()-.5
  wind=ctx.createBufferSource()
  wind.buffer=buffer
  wind.loop=true
  const filter=ctx.createBiquadFilter()
  filter.type='lowpass'
  filter.frequency.value=420
  wind.connect(filter).connect(master)
  wind.start()
  const sequence=[293.66,440,349.23,329.63,220,293.66,261.63,220,196,293.66,349.23,392,220,329.63,277.18,220]
  let i=0
  function play(){
    const f=sequence[i]
    note(f,ctx.currentTime,.075,5)
    note(f*2,ctx.currentTime,.016,2.1)
    if(i%4===0)note(f/4,ctx.currentTime,.13,9)
    i=(i+1)%sequence.length
  }
  play()
  interval=setInterval(play,2050)
}

export function step(){
  if(!on())return
  note(91+Math.random()*12,ctx.currentTime,.14,.115)
  note(222,ctx.currentTime+.025,.035,.11)
}
export function finding(){
  if(!on())return
  note(523.25,ctx.currentTime,.12,.96)
  note(784,ctx.currentTime+.13,.085,1.4)
}
