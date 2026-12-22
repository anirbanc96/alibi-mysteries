const paths = {
  music:'<path d="M9 17V6l12-3v11M9 10l12-3"/><ellipse cx="6" cy="18" rx="3" ry="2.5"/><ellipse cx="18" cy="15" rx="3" ry="2.5"/>',
  book:'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
  books:'<path d="M3 4v16M7 4v16M11 4v16M15 5l5 14M3 8h4m-4 9h4"/>',
  folder:'<path d="M2 7V5a2 2 0 0 1 2-2h5l3 3h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7zm0 2h20"/>',
  help:'<circle cx="12" cy="12" r="9.5"/><path d="M9.1 9a3 3 0 1 1 4.6 2.5Q12 12.5 12 14m0 3h.01"/>',
  plus:'<path d="M12 4v16M4 12h16"/>',
  x:'<path d="M6 6l12 12M6 18 18 6"/>',
  sound:'<path d="M11 4 5.5 9H2v6h3.5l5.5 5zm4 4q4 4 0 8m3.5-11.5q7 7.5 0 15"/>',
  mute:'<path d="M11 4 5.5 9H2v6h3.5l5.5 5zm5 5 6 6m-6 0 6-6"/>',
  play:'<path fill="currentColor" d="M5.5 4.3Q5.5 2 7.5 3.1l13 7.7q1.8 1.2 0 2.4l-13 7.7q-2 1.1-2-1.2z" stroke="none"/>',
  time:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  level:'<path stroke-width="3" d="M5 19v-4M12 19V9M19 19V4"/>',
  search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
  save:'<path d="M5 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16l-7-4.8L5 21z"/>',
  left:'<path d="m15 6-6 6 6 6"/>',right:'<path d="m9 6 6 6-6 6"/>',
  sliders:'<path d="M3 7h3m5 0h10M3 17h10m5 0h3"/><circle cx="8.5" cy="7" r="2.5"/><circle cx="15.5" cy="17" r="2.5"/>',
  pen:'<path d="m3 21 13-13M6 18l1-7 7-7a4.3 4.3 0 0 1 6 6l-7 7zM9 10v5m3-3h5"/>',
  note:'<rect x="5" y="3" width="15" height="18" rx="2"/><path d="M3 7h4m-4 5h4m-4 5h4M11 8h5m-5 4h5"/>',
  pin:'<path d="M12 22S4 14 4 10a8 8 0 1 1 16 0c0 4-8 12-8 12Z"/><circle cx="12" cy="10" r="2.75"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  redo:'<path d="M4 10a8.5 8.5 0 1 1 .5 6M4 4v6h6"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 5a2 2 0 0 0-2-2H5Q3 3 3 5v9a2 2 0 0 0 2 2"/>',
  file:'<path d="M13 3H5v18h14V9zM13 3v6h6M9 14h6m-6 3h4"/>',
  sparkle:'<path d="m10 3 2.4 7L19 12l-6.6 2L10 21l-2.4-7L1 12l6.6-2zM19 2v6m-3-3h6"/>',
  menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
  masked:'<path d="M2 8q4-3 10 0 6-3 10 0c-1 14-7 6-10 6S3 22 2 8Zm4 2 2 1m8 0 2-1"/>'
};
export const icon=(key,w=20)=>`<svg class="icon i-${key}" width="${w}" height="${w}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true">${paths[key]}</svg>`
export const esc=value=>String(value??'').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
export const $=q=>document.querySelector(q)
export function pop(html,style='') {
  const modal=$('#modal')
  modal.className=style
  modal.innerHTML=`<button class="close round" data-act="close" aria-label="Close">${icon('x')}</button>`+html
  if(!modal.open) modal.showModal()
  modal.scrollTop=0
  modal.querySelector('#dialog-title')?.setAttribute('tabindex','-1')
  modal.querySelector('#dialog-title')?.focus({preventScroll:true})
}
export function close(){ $('#modal').close() }
let timer
export function toast(msg){
  const el=$('#toast')
  el.textContent=msg
  el.classList.add('up')
  clearTimeout(timer)
  timer=setTimeout(()=>el.classList.remove('up'),2900)
}
export function art(c) {
  return `<span aria-hidden="true" class="art ${['scandal','styles','hound','moonstone','morgue'].includes(c.id)?c.id:'custom'}"></span>`
}
export function meta(c,author=false) {
  const count=(c.detective.scenes.length+c.perpetrator.scenes.length)/2
  const length=c.expanded||count>=14&&count<=16&&c.genre!=='Close reading'?'15–20':Math.max(3,Math.round(count))
  return `<div class="meta">${author?`<span>${icon('pen',18)}${esc(c.author)}</span><b>·</b>`:''}<span class="${c.difficulty}">${icon('level',17)}${c.difficulty}</span><b>·</b><span>${icon('time',17)}${length} min</span></div>`
}
export const roles=['detective','perpetrator']
export const label=s=>s[0].toUpperCase()+s.slice(1)
