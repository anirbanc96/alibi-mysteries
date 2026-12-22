// Articulated, camera-independent characters. Local coordinates are in inked figure units.
import {design,shade as tone} from './designs.mjs'
const ink='#0c101a',gold='#ffc579',linen='#f1dfbd'
const outfits={
  night:['#172135','#303e55','#546179'],pine:['#112d32','#275052','#4c7c75'],
  smoke:['#262733','#434756','#717883'],wine:['#441829','#88363b','#b75244'],
  brown:['#32232a','#684636','#a2714c'],ochre:['#53332a','#92613a','#cf9250'],
  royal:['#2b203d','#584068','#95697a'],blue:['#112340','#274666','#486c85'],
  holmes:['#182129','#384c51','#647b76']
}
const pathCache=new Map()
function hash(s){
  let h=7
  for(const ch of s)h=(h*31+ch.charCodeAt(0))%476381
  return h
}
export function cast(name,role='',book){
  const profile=design(book,'cast',name)
  if(profile)name=profile.name
  if(book?.expanded){
    if(name==='Dorcas, the maid')name='Dorcas'
    if(name==='Dupin')name='C. Auguste Dupin'
    if(name==='The sailor')name='The French sailor'
    if(name==='Dupin’s companion')name='Your companion'
  }
  if(book)role=['detective','perpetrator'].find(r=>book[r]?.name===name)||''
  const h=hash(name)
  const holmes=/holmes/i.test(name),watson=/watson/i.test(name)
  const woman=/irene|adler|lady|maid|mrs\b|miss\b|beryl|laura|emily|rachel|penelope|dorcas|woman|girl|mademoiselle|madame|marie|rosanna|housekeeper|evelyn howard|annie/i.test(name)
  const old=/cuff|mortimer|betteredge|yolland|dorcas|emily|coroner|clerk|luker/i.test(name)
  const stout=/watson|poirot|king|landlord|sailor|japp|coroner|betteredge/i.test(name)
  const sailor=/sailor|groom|driver|clayton|porter|gooseberry|boy|cabman/i.test(name)
  const glasses=/mortimer|cuff|coroner|inglethorp|yolland|luker/i.test(name)
  const hat=holmes?'check':/irene/i.test(name)?'plume':woman?'bun':
    /mortimer|poirot|hastings|henry|franklin|king/i.test(name)?'bare':
    sailor?'flat':watson?'bowler':/stapleton|dup[iy]n|inglethorp/i.test(name)?'brim':
    role==='detective'?'bowler':['bare','tall','brim','flat','bowler'][h%5]
  const palette=holmes?'holmes':/stapleton/i.test(name)?'pine':
    /watson|hastings/i.test(name)?'brown':/irene|king/i.test(name)?'wine':
    /mortimer|poirot/i.test(name)?'night':woman?['royal','pine','wine','blue'][h%4]:
    ['blue','pine','smoke','brown','night','ochre'][(h>>4)%6]
  return {name,h,holmes,watson,woman,stout,glasses,old,hat,sailor,
    hair:old?'#94948c':holmes?'#161820':/stapleton/i.test(name)?'#a66239':/beryl/i.test(name)?'#2d1b1b':/godfrey ablewhite/i.test(name)?'#d6a766':['#452b2a','#282026','#212027','#673d2b'][h%4],
    tie:role==='detective'?'#b23d31':role==='perpetrator'?'#933d38':h%2?'#a34936':'#39625e',
    moustache:!woman&& !holmes&& (stout||/mortimer|henry|hastings|inglethorp/i.test(name)||(!role&&h%3===1)),
    beard:/king|inglethorp|betteredge|sailor/i.test(name),
    size:/gooseberry|boy/i.test(name)?.72:holmes?1.045:/poirot/i.test(name)?.91:woman?.95:1-((h%5)-2)*.018,
    colors:outfits[palette],...profile,...(profile?.coat?{colors:[tone(profile.coat,-.48),profile.coat,tone(profile.coat,.33)]}:{})}
}
export function drawActor(ctx,c,t,pose={}){
  const {phase=0,walk=0,face=1,speaking=false,inspect=0,scale=1}=pose
  const [dark,mid,light]=c.colors
  const skin=c.skin||'#df9b68',shine=c.skin?tone(skin,.36):'#ffda9e',shade=c.skin?tone(skin,-.35):'#995641'
  const sin=Math.sin,cos=Math.cos
  function path(d,fill,stroke=ink,size=2.5){
    if(!pathCache.has(d))pathCache.set(d,new Path2D(d))
    const p=pathCache.get(d)
    if(fill){ctx.fillStyle=fill;ctx.fill(p)}
    if(stroke){ctx.lineWidth=size;ctx.strokeStyle=stroke;ctx.stroke(p)}
  }
  function line(d,s=ink,w=1.7){path(d,null,s,w)}
  function oval(x,y,rx,ry,f,s=null,w=1.7){
    ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2)
    ctx.fillStyle=f;ctx.fill()
    if(s){ctx.lineWidth=w;ctx.strokeStyle=s;ctx.stroke()}
  }
  const breath=sin(2.3*t+c.h)
  const gesture=speaking?(.76+.23*sin(4*t+c.h)):0
  const swing=sin(phase)*walk
  const bob=-walk*cos(phase*2)*4.2
  const pelvis=193-bob+inspect*7
  ctx.save()
  ctx.lineJoin='round';ctx.lineCap='round'
  ctx.scale(face*c.size*scale,c.size*scale)
  ctx.translate(0,-360)
  // Two-link leg solver. One boot stays planted through the support part of a stride.
  function leg(front){
    const side=front?1:-1,p=phase+(front?0:Math.PI)
    const k=(p/(2*Math.PI)%1+1)%1,forward=k<.5
    const stride=forward?1-4*k:-cos(2*Math.PI*(k-.5))
    const lift=forward?0:Math.pow(Math.max(0,sin((k-.5)*Math.PI*2)),1.25)
    const foot=side*16*(1-walk)+stride*56*walk
    const y=345-lift*walk*33
    const x=foot-side*5,dy=y-pelvis
    const distance=Math.hypot(x,dy),length=Math.max(distance/2,76.55+walk*4)
    const hip=Math.atan2(x,dy)+Math.acos(Math.min(1,distance/(2*length)))
    const shin=Math.atan2(x-length*sin(hip),dy-length*cos(hip))
    ctx.save();ctx.translate(side*5,pelvis);ctx.rotate(-hip)
    path('M-16 -7 Q-25 15 -16 44 L-13 78 Q-5 90 12 82 L17 78 13 60 Q22 19 17 -7Z',front?dark:ink)
    path('M12 0 L9 57 14 74 6 70 5 41Z',front?mid:dark,null)
    ctx.translate(0,length);ctx.rotate(hip-shin)
    path('M-13 -9 Q-19 13 -16 27 L-12 66 -17 76 10 79 14 70 10 65 14 1 7 -9',front?dark:'#121722')
    path('M11 0 L9 63 5 53 4 6 -4 -4Z',front?mid:dark,null)
    line('M-12 6 5 0M-13 13 4 7M-10 66 7 62',ink,2)
    line('M12 15 11 57',light,1.2)
    ctx.translate(0,length)
    ctx.rotate(shin+.45*lift*walk)
    path('M-13 -9 10 -9 16 0 34 5Q39 7 37 13L6 14 0 11 -2 14 -15 14Z','#211d22')
    path('M2 -4 Q12 1 30 6L35 9 14 7Z','#925e45',null)
    line('M-12 10 2 9 10 11 35 10','#6b4835',1.7)
    ctx.restore()
  }
  leg(false);leg(true)
  // Frock coat tails, moving with the hips.
  ctx.save();ctx.translate(0,pelvis-193)
  if(c.woman){
    ctx.save();ctx.translate(0,178);ctx.rotate(swing*.04)
    path('M-27 -6 Q-52 14 -47 41 L-63 137 -76 162 Q-15 185 64 162 Q40 119 31 9L22 -8Z',mid,ink,3)
    path('M-28 2Q-16 61 -48 155 L-25 163 Q-1 91 -5 57L2 131 6 101 17 167 Q-37 178 -71 161L-60 139Z',dark,null)
    path('M19 17 Q32 94 53 156L29 157 18 82 13 65Z',light,null)
    line('M-66 154Q-5 174 56 155',gold,1.5)
    ctx.restore()
  }else{
    ctx.save();ctx.translate(-12,167);ctx.rotate(.08+.18*walk-.052*swing)
    path(c.holmes||c.hat==='brim'?'M-23 -6 Q-33 57 -58 113L-21 121 30 107 33 73 28 -5Z':'M-25 0 -39 70 -14 75 31 70 25 2Z',dark,ink,3)
    path('M-19 10 -34 64 -20 57 -18 75 -3 36 3 5',mid,null)
    ctx.restore()
  }
  ctx.translate(0,188);ctx.rotate(.035*walk+.24*inspect-.008*breath);ctx.translate(0,-188+breath*1.6)
  if(c.stout)ctx.scale(1.13,1)
  function arm(front){
    const action=front?Math.max(gesture,inspect):0
    const radial=front?1:-1
    const rotation=-radial*(cos(phase)*.43*walk)-.08*radial+action*.4
    ctx.save();ctx.translate(front?-24:21,100);ctx.rotate(-rotation)
    path('M-13 -3 Q-7 -15 10 -5 Q21 6 15 29L13 55 17 64 1 70 -14 67 -16 57 -17 15Z',front?mid:dark)
    path('M-13 9 -7 26 -8 47 3 59 -6 58 -1 66 -12 64 -15 57Z',dark,null)
    line('M10 8Q13 18 11 40M-13 56 3 63M-8 48 -2 55',front?light:mid,1.5)
    ctx.translate(0,61);ctx.rotate(-.23-.15*walk-action*1.43)
    path('M-14 -2 -10 48 -12 52 13 52 11 43 14 -6 6 -2 0 -6',front?mid:dark)
    path('M-13 2 3 15 -5 14 1 24 -5 20 -3 48 -9 49Z',dark,null)
    line('M-12 41 12 40M-12 44 12 43',ink,1.4)
    line('M9 11 8 38',light,2)
    oval(-6,39,1.6,1.6,gold)
    path('M-9 52 -7 59 10 58 11 52',linen,ink,1.7)
    if(action>.3){
      path('M-6 58 -7 73 1 91 Q9 95 9 87L5 76 Q14 84 16 76L10 67 8 57Z',skin,ink,2.2)
      line('M-2 72 4 87M2 72 6 83',shade)
    }else{
      path('M-7 58 -9 69 -5 80 6 81 12 72 7 58Z',skin,ink,2)
      line('M-6 67 -3 76M-2 65 1 76M2 65 4 74M10 71 6 68',shade,1.3)
    }
    ctx.restore()
  }
  arm(false)
  path('M-12 58 -20 87 15 107 22 75Z',shade)
  path(c.woman?'M-24 80Q-47 93 -32 134L-22 161 -34 192 30 191 24 153Q50 127 29 97L7 80Z':'M-19 79 -37 91Q-45 104 -36 134L-30 170 -42 225Q0 234 22 211L33 227 43 224 33 139Q43 107 25 90L8 81Z',mid,ink,3)
  path('M-30 93 -13 105 -7 138 10 174 21 198 13 213 -37 224 -23 155Z',dark,null)
  path('M-14 82 16 85 25 97 22 141 -2 102Z',linen)
  path('M6 100 18 99 22 107 20 111 26 128 20 141 13 127 15 111Z',c.tie,ink,1.5)
  path('M-19 83 -6 78 12 96 5 111 -11 101Z',linen,ink,2)
  path('M-18 83 1 106 22 155 -9 124 -21 109 -11 105 -27 100Z',light)
  path('M21 89 29 94 35 109 30 110 34 114 24 145 24 115Z',light,ink,1.9)
  line('M22 152 22 184 M-5 173 11 172',ink,2)
  for(let i=0;i<3;i++)oval(17,152+i*14,2.4,2.5,gold,ink,1.3)
  line('M34 121 32 144 39 196',gold,1.3)
  if(!c.woman){
    line('M-7 174 Q6 192 17 166','#d1a354',1.6)
    line('M-7 175 Q5 198 16 169','#d1a354',.9)
  }
  if(c.sailor){
    path('M-17 84 -1 102 15 113 23 102 20 135 -19 101Z',linen)
    line('M-15 90 17 121 21 114',dark,3)
  }
  arm(true)
  if(c.holmes||c.hat==='brim'){
    ctx.save();ctx.translate(-3,85);ctx.rotate(walk*.12+sin(t*2.1)*.022)
    path('M-17 -3 Q-47 7 -47 41 L-65 82Q-31 94 14 72 L22 64Q4 9 -17 -3Z',mid,ink,3)
    path('M-18 4 -32 29 -34 53 -45 67 -60 81Q-21 88 11 73 L-14 76 -10 65 -24 72 -19 48 -37 74 -25 41Z',dark,null)
    line('M-10 7 11 59M-12 9 1 50M-17 11 -22 39M-21 12 -32 35',light,2)
    line('M-58 79Q-13 85 18 63',light,1.5)
    for(let i=0;i<8;i++){ctx.translate(3,0);line('M-48 78 -54 74','#899088',.8)}
    ctx.restore()
    path('M-19 104 -39 66 3 76 12 94 19 103Z',dark,ink,3)
    line('M-34 70 -9 78 1 91',light,2.5)
  }
  ctx.translate(1,85)
  ctx.rotate(.025*breath+.018*swing+.12*inspect+(speaking?.045*sin(t*5):0))
  ctx.translate(0,-85)
  // Individually inked profiles, eye blink and speech articulation.
  const hair=c.hair
  if(c.woman)oval(-22,36,22,22,hair,ink,3)
  path('M-21 52Q-35 19 -4 12 29 8 29 37L27 44 38 58 30 60 31 65 28 68 29 77Q25 84 11 81L-7 71 -12 58Z',skin,ink,2.8)
  path('M-22 29 26 28 28 41 9 39 4 53 0 58 11 71 21 78 8 77 -12 65Z',shade,null)
  path('M28 44 35 56 27 56 25 52 16 61 10 57 18 52Z',shine,null)
  line('M25 56 23 59 29 59 M19 63 22 61',shade,1.6)
  path('M-9 54 -9 67 -16 61 -25 71 -24 63 -31 68 -27 49 -33 41 -27 35Q-35 4 -8 9 18 -4 28 18L34 15Q34 29 19 29L3 27Q-4 35 0 47L-4 52Z',hair,ink,2.6)
  line('M-25 32Q-21 12 2 12M-26 39Q-17 21 -4 22M-21 51 -14 39M-28 56 -23 45',c.old?'#f3d4ae':'#976047',1.6)
  path('M-4 50Q-19 42 -14 56 -12 64 -4 61',skin,ink,1.7)
  line('M-11 56 Q-12 47 -7 55L-9 58',shade,2)
  if(c.woman)oval(-10,64,2.8,4.1,gold,ink,1.1)
  line('M8 39 15 37 26 41',ink,3)
  if((t+(c.h%43)*.2)%3.74>.14){
    path('M11 45 Q16 41 25 45L21 49 15 49Z',linen,ink,1)
    oval(21,46,2.6,3.5,ink);oval(22,45,1,1,linen)
  }else line('M12 45 Q18 50 25 46',ink,1.8)
  line('M10 49 17 52M11 51 14 53',shade,1.1)
  if(c.glasses){
    oval(21,47,8.6,8.6,'#aadfd441',ink,1.9)
    line('M12 47 -6 45M16 47 20 42',linen,1.2)
  }
  if(c.beard)path('M-3 56 10 66 26 71 34 67 32 86 21 96 13 90 10 94 -1 79Z',hair,ink,2)
  if(c.moustache){
    path(c.name.includes('Poirot')?'M26 61Q12 64 3 56Q9 73 26 66L34 67 43 59 33 62Z':'M26 60 Q14 58 11 69L24 66 33 67 31 62Z',hair,ink,1.5)
  }
  if(speaking&&sin(22*t)>.05) oval(26,68,4.8,2.7,'#5a2024',ink,1.2)
  else line('M20 67Q24 66 31 67',c.woman?'#932533':ink,1.7)
  if(!c.beard)line('M22 72 28 71',shine,1.6)
  if(c.hat==='check'){
    path('M-34 35Q-31 5 1 5 30 6 32 32L50 40Q40 45 17 37L-21 36 -43 45Z','#605343',ink,3)
    path('M-30 33Q-24 7 2 7L-6 15 -10 32Z','#3b3530',null)
    line('M-28 24 23 18M-28 28 27 22M-14 12 -6 32M-9 10 0 32M10 9 16 31M15 11 21 31M-28 34 29 33','#211d1e',1.3)
    path('M-22 29Q-23 8 -7 9L-2 33Z','#504936',ink,2)
    line('M-18 23 -6 19M-17 27 -5 23M-14 14 -10 31M3 9Q20 8 28 27M29 34 46 40','#eaba78',1.5)
    path('M-4 7Q-13 -2 -17 4L-10 10 -3 7Q11 0 8 6L3 10Z',mid)
  }else if(c.hat==='plume'){
    path('M-29 32Q-38 -2 -6 -2 26 1 24 20L55 16Q55 33 2 34L-51 41 -54 35Z',dark,ink,3)
    path('M-19 20 Q-52 7 -54 -23 -38 -4 -21 -16L-26 -9 -12 -8Z',light)
    oval(-19,23,12,9,'#bd4036',ink,2);oval(-18,22,5,5,dark)
    line('M-45 36Q-22 37 47 20',gold,2)
  }else if(c.hat==='flat'){
    path('M-33 29Q-42 8 -2 7 26 6 44 29L23 32 -25 38Z',dark)
    line('M-26 30 36 26M-16 16Q9 7 33 23',light,2)
  }else if(['brim','bowler','tall'].includes(c.hat)){
    const tl=c.hat==='tall'
    path(tl?'M-28 32 -35 -14 31 -13 26 32Z':c.hat==='brim'?'M-29 32 -25 4 -15 -1 8 5 22 4 30 34Z':'M-30 34Q-35 -3 -1 1 32 2 28 33Z',dark,ink,3)
    path('M-29 21 26 22 28 32 -28 32Z',mid,ink,1)
    path(c.hat==='brim'?'M-55 26Q-24 34 20 31L53 37 39 41 -18 37Z':'M-42 25Q-28 34 34 29L40 26Q38 41 -27 36Z',dark,ink,2.5)
    line('M-34 31Q-11 35 31 33',light,2)
  }
  ctx.restore()
  ctx.restore()
}
