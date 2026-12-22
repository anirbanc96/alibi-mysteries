// Coordinates are measured on a single 836 × 470.5 panel of the illustrated sheets.
const { sin, cos, PI, floor } = Math
const TAU = 2 * PI
const phase = n => n - floor(n)
const flicker = t => .5 + .22*sin(9*t) + .17*sin(15.1*t) + .11*cos(23*t)
const seeds = Array.from({length: 180}, (_, i) =>
  [17, 41, 53, 79].map(k => phase(sin((i+1)*k)*7919)))

function glow(c,x,y,w,h,a,color='#ffab36') {
  c.save()
  c.translate(x,y)
  c.scale(w,h)
  const g = c.createRadialGradient(0,0,0,0,0,1)
  g.addColorStop(0,color)
  g.addColorStop(1,color+'00')
  c.globalAlpha = a
  c.fillStyle = g
  c.fillRect(-1,-1,2,2)
  c.restore()
}

function dust(c,t,x,y,w,h,n,drift=0) {
  c.fillStyle = '#ffe9ac'
  for (let i=0; i<n; i++) {
    const [u,v,r,s] = seeds[i]
    const p = phase(v + t*(.03+.05*s))
    const size = .65+1.5*r
    c.globalAlpha = (.43+.32*sin(3*t+43*v))*sin(PI*p)
    c.fillRect(x+u*w+drift*p+7*sin(15*v+t),y+h*(1-p),size,size)
  }
  c.globalAlpha = 1
}

// The tip rolls from side to side while the lower part stays anchored to the wick.
function flame(c,x,y,w,h,t,color) {
  const d = w*sin(7*t), tip = x+d*.65+w*.55*sin(11*t)
  c.fillStyle = color
  c.beginPath()
  c.moveTo(x-w,y)
  c.bezierCurveTo(x-w*1.35,y-h*.5,x+d,y-h*.48,tip,y-h)
  c.bezierCurveTo(x+w*1.7+d,y-h*.38,x+w*.6,y-h*.35,x+w,y)
  c.closePath()
  c.fill()
}

function hearth(c,t) {
  const f = flicker(t)
  glow(c,736,288,112,121,.14+.19*f)
  glow(c,746,365,60,15,.2+.22*f)
  glow(c,737,272,33,37,.62,'#8c2605')
  for (let i=0; i<7; i++) {
    const x = 715+7*i, a = t+i*2.77
    const h = (22+11*flicker(a)-4*Math.abs(3-i))*(1.1+.36*sin(a*7))
    flame(c,x,303,5.6,h+5,a,'#ff7118')
    flame(c,x,303,4.6,h*.91,a,'#ffb51d')
    flame(c,x,303,3,h*.48,a,'#fff4a3')
  }
  for (let i=0; i<17; i++) {
    const [u,v,r] = seeds[i], p = phase(u+t*(.55+.45*v))
    c.globalAlpha = 1-p*p
    c.fillStyle = i%3 ? '#ffc041' : '#fff3ac'
    c.fillRect(721+31*r+5*sin(t*6+u*28),295-p*(35+29*r),1.3,1+2*v)
  }
  c.globalAlpha = 1
}

function mantelClock(c,t) {
  c.save()
  c.translate(727,155.7)
  c.fillStyle = '#f3c685'
  c.beginPath()
  c.arc(0,0,8.4,0,TAU)
  c.fill()
  c.strokeStyle = '#331616'
  c.lineCap = 'round'
  for (const [angle,len,width] of [[-.95+TAU*t/43200,5,1.55],[.55+TAU*t/3600,7,1.2],[floor(t)*TAU/60+2,8,.8]]) {
    c.lineWidth = width
    c.beginPath()
    c.moveTo(0,0)
    c.lineTo(len*sin(angle),-len*cos(angle))
    c.stroke()
  }
  c.restore()
}

// Little silhouettes have two articulated wings. At night the wing edges are scalloped.
function flock(c,t,x,y,w,h,n,bats=false) {
  c.fillStyle = bats ? '#141021' : '#362137'
  for (let i=0; i<n; i++) {
    const [u,v,r] = seeds[i]
    const p = phase(t/(bats ? 6 : 11)+.16+.28*v)
    const a = t*(bats ? 19 : 6)+i*11
    const size = (bats ? 6 : 7) + 5*r
    const dy = (bats ? .65 : .38)*sin(a)
    c.save()
    c.translate(x+p*w,y+h*(u-.5)+6*sin(10*p+i)+1.5*cos(a))
    c.scale(size,size)
    c.globalAlpha = Math.min(1,p*14,(1-p)*14)
    c.beginPath()
    c.moveTo(-1,dy)
    c.quadraticCurveTo(-.58,dy-.25,0,-.09)
    c.quadraticCurveTo(.58,dy-.25,1,dy)
    if (bats) c.quadraticCurveTo(.65,dy-.09,.52,dy*.6+.15)
    c.quadraticCurveTo(.22,dy*.4-.06,0,bats ? .41 : .13)
    if (bats) c.quadraticCurveTo(-.22,dy*.4-.06,-.52,dy*.6+.15)
    c.quadraticCurveTo(-.65,dy-.12,-1,dy)
    c.fill()
    c.restore()
  }
}

function moth(c,t,x,y,size,color) {
  c.save()
  c.translate(x+size*(5*sin(1.6*t)+2*cos(3.7*t)),y+size*(3*cos(2.2*t)+sin(4*t)))
  c.rotate(.33*sin(3*t))
  c.scale(size*(.18+.82*Math.abs(cos(12*t))),size)
  c.fillStyle = color
  c.strokeStyle = '#5e3018'
  c.lineWidth = .15
  c.beginPath()
  c.moveTo(0,.25)
  c.bezierCurveTo(-1.28,.94,-1.54,-1.85,0,-.18)
  c.bezierCurveTo(1.54,-1.85,1.28,.94,0,.25)
  c.fill()
  c.stroke()
  c.restore()
}

function hall(c,t) {
  const f = flicker(t)
  glow(c,486,48,103,82,.13+f*.09)
  glow(c,481,369,148,39,.08+.14*f)
  for (const x of [317,649,758]) glow(c,x,173,35,56,.19+.2*flicker(t+x))
  for (let i=0; i<10; i++) {
    const [u,v] = seeds[i]
    const x = 443+u*86, y = 47+53*v-28*Math.abs(2*u-1)
    const a = Math.max(0,sin(2.9*t+i*13))**8
    c.globalAlpha = a
    c.fillStyle = '#fffbd8'
    c.fillRect(x-.6,y-5,1.2,10)
    c.fillRect(x-4,y-.55,8,1.1)
  }
  c.globalAlpha = 1
  dust(c,t,328,66,304,256,29)
}

function office(c,t) {
  // Keep the shadow of the passing hat behind the mullions of the frosted window.
  const p = phase(t/19+.09)
  if (p<.39) {
    c.save()
    c.beginPath()
    for (const x of [372,406,440,491,524,558])
      for (const [y,h] of [[22,42],[68,41],[119,41],[164,40]]) c.rect(x,y,30,h)
    c.clip()
    c.translate(316+p*857,126+2*sin(t*7))
    c.fillStyle = '#46243b'
    c.globalAlpha = .22
    c.beginPath()
    c.ellipse(0,0,20,28,0,0,TAU)
    c.ellipse(2,-12,35,5,0,0,TAU)
    c.rect(-21,-35,40,24)
    c.moveTo(-55,91)
    c.quadraticCurveTo(-49,28,-12,23)
    c.lineTo(13,22)
    c.quadraticCurveTo(42,36,49,91)
    c.fill()
    c.restore()
  }
  glow(c,605,175,49,39,.28)
  dust(c,t,145,81,295,277,46,231)
}

function street(c,t) {
  for (const x of [55,744]) {
    const f = flicker(t+x)
    glow(c,x,181,52,59,.19+.18*f)
    glow(c,x,389,34,57,.1+.13*f)
  }
  c.strokeStyle = '#b3dcf0'
  for (let l=0; l<3; l++) {
    c.lineWidth = .66+.25*l
    c.globalAlpha = .23+.09*l
    c.beginPath()
    for (let i=l; i<seeds.length; i+=3) {
      const [u,v,r,s] = seeds[i], speed = 210+l*131+90*r
      const x = 870*phase(u-t*speed*.14/870)-15, y = 504*phase(v+t*speed/504)-30
      const len = 7+6*l+7*s
      c.moveTo(x,y)
      c.lineTo(x-len*.14,y+len)
    }
    c.stroke()
  }
  c.lineWidth = .85
  for (let i=0; i<19; i++) {
    const [u,v,r,s] = seeds[i], p = phase(t*(1.31+r)+s)
    const x = u*836, y = 363+105*v, w = (4+11*v)*p
    c.globalAlpha = (1-p)*.72
    c.strokeStyle = x<92 || x>683 || Math.abs(x-215)<32 ? '#ffd693' : '#c4eafa'
    c.beginPath()
    c.ellipse(x,y,w,.19*w,0,0,TAU)
    if (p<.42) {
      c.moveTo(x-2-w,y-9*p)
      c.lineTo(x,y)
      c.lineTo(x+1+w,y-12*p)
    }
    c.stroke()
  }
}

function moor(c,t) {
  for (let i=0; i<14; i++) {
    const [u,v,r,s] = seeds[i]
    const p = phase(u+t*(.028+.023*s))
    const x = 144+749*p, y = 223+49*v+12*sin(p*9+i)
    glow(c,x,y,81+r*83,8+s*17,.22*sin(PI*p),'#9bcdd7')
  }
  for (let i=0; i<5; i++) {
    const p = phase(i/5+t*.065)
    glow(c,176+482*p,292+8*cos(p*15),98,10,.2*sin(PI*p),'#aad5de')
  }
  flock(c,t,139,118,499,62,5,true)
}

function garden(c,t) {
  dust(c,t,80,55,469,239,23)
  flock(c,t,109,128,149,49,3)
  for (let i=0; i<18; i++) {
    const [u,v,r,s] = seeds[i]
    const leaf = i<10, p = phase(u+t*(leaf ? .1+.05*r : .17+.04*r))
    const x = (leaf ? 15+211*v : i%2 ? 44+104*v : 705+71*v)+p*(97+s*199)
    const y = leaf ? 19+386*p : 176+61*v+164*p*p-47*sin(PI*p)
    c.save()
    c.globalAlpha = Math.min(1,p*9,(1-p)*12)
    c.translate(x+17*sin(p*21+i),y+9*cos(p*19+i))
    c.rotate(p*9+i)
    c.scale(1.2+r,.95+.79*sin(p*29))
    c.fillStyle = leaf ? (i%2 ? '#db9c2a' : '#b68222') : '#de3452'
    c.strokeStyle = leaf ? '#67411e' : '#851533'
    c.lineWidth = .7
    c.beginPath()
    c.moveTo(-3,0)
    c.quadraticCurveTo(0,-5,3,0)
    c.quadraticCurveTo(-.5,4,-3,0)
    c.fill()
    c.stroke()
    c.restore()
  }
  moth(c,t*.65,241,223,6,'#ffdc5c')
  moth(c,t*.91,655,228,5,'#ffefb3')
}

function water(c,t) {
  glow(c,111,78,45,58,.23+.13*flicker(t))
  for (const [x,y] of [[590,194],[665,169]]) {
    for (let i=0; i<9; i++) {
      const p = phase(i/9+t*(x===590 ? .15 : .19))
      const w = 5+16*p
      glow(c,x+77*p*p,y-52*p+3*sin(17*p+t),w*1.55,w,.61*(1-p),'#291d36')
    }
  }
  flock(c,t,522,65,314,72,4)
  for (let i=0; i<81; i++) {
    const [u,v,r,s] = seeds[i]
    const x = 381+u*456+4*sin(1.5*t+i), y = 250+v*57+sin(3*t+i)
    if ((x<549 && y<264) || (y>261 && (x<394 || (x>473 && x<507) || (x>705 && x<744) || (x>766 && x<793)))) continue
    const a = (.5+.5*sin(t*(2+3*r)+s*27))**2
    c.globalAlpha = a*(x>552 && x<697 ? .85 : .58)
    c.fillStyle = i%3 ? '#ffca76' : '#ffc5b0'
    c.fillRect(x,y,(4+15*r)*a,1+v)
  }
}

export function atmosphere(ctx,room,t) {
  ctx.save()
  ctx.scale(1600/836,900/470.5)
  switch (room) {
    case 'study':
      hearth(ctx,t)
      mantelClock(ctx,t)
      for (const x of [660,805]) glow(ctx,x,120,33,42,.12+.2*flicker(t+x))
      glow(ctx,191,186,51,58,.14+.05*sin(2*t))
      dust(ctx,t,171,81,529,232,27)
      break
    case 'hall': hall(ctx,t); break
    case 'chamber':
      glow(ctx,372,176,74,82,.14+.23*flicker(t))
      glow(ctx,373,331,22,29,.11+.19*flicker(t))
      flame(ctx,372,181,2,10+5*flicker(t),t,'#fff7b1')
      moth(ctx,t,366,155,3,'#ffdf9f')
      dust(ctx,t,282,89,190,157,13)
      break
    case 'office': office(ctx,t); break
    case 'street': street(ctx,t); break
    case 'moor': moor(ctx,t); break
    case 'garden': garden(ctx,t); break
    case 'water': water(ctx,t); break
  }
  ctx.restore()
}
