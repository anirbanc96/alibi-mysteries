import {prop} from './props.mjs'
import {cast,drawActor} from './actors.mjs?v=3'
import {atmosphere} from './ambience.mjs'
import {clamp} from './journey.mjs?v=3'

const images=new Map()
function picture(url){
  if(!images.has(url)){
    const img=new Image()
    img.src=url
    images.set(url,img)
  }
  return images.get(url)
}
const inventory=new Map()
function object(id){
  if(!inventory.has(id)){
    const xml=prop(id).replace('width="100%" height="100%"','width="480" height="400"')
    inventory.set(id,picture('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(xml)))
  }
  return inventory.get(id)
}
const backgrounds=['study','hall','chamber','office','street','moor','garden','water']
function roomArt(room){
  const n=backgrounds.indexOf(room)
  return [picture(new URL(n<4?'./assets/indoors.jpg':'./assets/outdoors.jpg',import.meta.url).href),n%2,Math.floor(n%4/2)]
}
const ellipse=(ctx,x,y,rx,ry,color)=>{
  ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fillStyle=color;ctx.fill()
}
function shadow(ctx,x,y,r){
  ctx.save()
  ctx.translate(x,y);ctx.scale(1,.19)
  let g=ctx.createRadialGradient(0,0,0,0,0,r)
  g.addColorStop(0,'#05050be6');g.addColorStop(.5,'#04041080');g.addColorStop(1,'#00000000')
  ctx.fillStyle=g;ctx.fillRect(-r,-r,r*2,r*2)
  ctx.restore()
}
const wood=new Path2D('M-11 0 -16 7 -12 19 -7 21 -9 28 -4 67 -7 78 -4 84 -7 90 -7 99 7 99 7 90 4 84 7 78 4 67 9 28 7 21 12 19 16 7 11 0Z')
function table(ctx,a){
  ctx.save()
  ctx.translate(a.x,a.y)
  const w=a.i?84:109
  shadow(ctx,0,-5,w*1.4)
  ctx.scale(w/100,a.stand/143)
  ctx.strokeStyle='#160f16';ctx.lineWidth=4
  for(const x of [-74,74]){
    ctx.save();ctx.translate(x,-99)
    const g=ctx.createLinearGradient(-11,0,11,0)
    ;['#241722','#8c5036','#4d241f','#261721','#c58445'].forEach((v,i)=>g.addColorStop(.25*i,v))
    ctx.fillStyle=g;ctx.fill(wood);ctx.stroke(wood)
    ctx.fillStyle='#d49851';ctx.fillRect(-7,21,14,3);ctx.fillRect(-5,83,10,3)
    ctx.restore()
  }
  ctx.fillStyle='#352026';ctx.fillRect(-91,-136,182,36);ctx.strokeRect(-91,-136,182,36)
  ctx.fillStyle='#6d3625';ctx.fillRect(-62,-128,124,23);ctx.lineWidth=2.5;ctx.strokeRect(-62,-128,124,23)
  ctx.fillStyle='#a55d37';ctx.fillRect(-60,-126,120,2)
  ellipse(ctx,0,-116,9,6,'#1b1720');ellipse(ctx,0,-117,6,5,'#be854e');ellipse(ctx,-1,-118,4,2,'#ffcf78')
  ctx.fillStyle='#603523';ctx.fillRect(-99,-143,198,11);ctx.strokeRect(-99,-143,198,11)
  ctx.fillStyle='#de9259';ctx.fillRect(-99,-142,198,3)
  const top=new Path2D('M-99 -143 -80 -162 80 -162 99 -143Z')
  ctx.fillStyle='#9d5e3b';ctx.fill(top);ctx.stroke(top)
  ctx.restore()
}
function drawObject(ctx,a,t,examining){
  if(a.stand)table(ctx,a)
  const img=object(a.id)
  if(!img.naturalWidth)return
  const H=a.height,W=H*1.2
  const y=a.y-a.stand-(a.stand?6:0)
  shadow(ctx,a.x,y,W*.66)
  ctx.save()
  ctx.translate(a.x,y)
  if(examining&&!['dog','window','footprint','stone','ash'].includes(a.id))ctx.translate(0,-17+Math.sin(t*4)*3)
  if(a.id==='cane'){ctx.rotate(-.61);ctx.translate(58,9)}
  if(a.id==='dog')ctx.translate(Math.sin(t*1.8)*19,0)
  if(a.id==='candle'||a.id==='lantern'){
    const glow=ctx.createRadialGradient(0,-H*.63,1,0,-H*.63,H)
    glow.addColorStop(0,'#ffc36888');glow.addColorStop(1,'#ff8a2900')
    ctx.fillStyle=glow;ctx.fillRect(-H,-H*1.63,2*H,H*2)
  }
  ctx.drawImage(img,-W*.5,-H*.94,W,H)
  if(!a.found){
    const s=5+4*Math.sin(t*3+a.x)
    ctx.fillStyle='#ffe8aa'
    ctx.translate(W*.22,-H*.78);ctx.scale(s,s)
    ctx.beginPath()
    for(let i=0;i<8;i++){
      const r=i%2===0?1.35:.22
      ctx.lineTo(Math.cos(i*Math.PI/4)*r,Math.sin(i*Math.PI/4)*r)
    }
    ctx.fill()
  }
  ctx.restore()
}
export function mugshot(canvas,name,role,face=1,c){
  const g=canvas.getContext('2d')
  g.save();g.translate(112,744);drawActor(g,cast(name,role,c),.65,{scale:2,face});g.restore()
}
export function createCamera(canvas,room,background,tint) {
  const ctx=canvas.getContext('2d',{alpha:false})
  const backdrop=background?picture(background):null
  const [sheet,col,row]=roomArt(room)
  let zoom=1,cx,cy=450
  const outer=canvas.parentElement
  const frame={width:0,height:0,x:0,y:0,ratio:1}
  function resize(){
    const dpr=Math.min(devicePixelRatio||1,2)
    frame.width=outer.clientWidth
    frame.height=outer.clientHeight
    frame.dpr=dpr
    canvas.width=Math.round(frame.width*dpr)
    canvas.height=Math.round(frame.height*dpr)
    cx=null
  }
  const observer=new ResizeObserver(resize)
  observer.observe(outer)
  resize()
  function render(t,dt,player,targets,mode,focus,talking){
    const {width:w,height:h,dpr}=frame
    if(!h||!w)return
    const close=!!mode&&mode!=='ending'
    const f=1-Math.exp(-7*dt)
    zoom+=((close?1.25:1)-zoom)*f
    const ratio=Math.max(w/1600,h/900)*zoom
    const viewW=w/ratio,viewH=h/ratio
    const aim=close&&focus?(player.x+focus.x)*.5:player.x
    const mid=clamp(aim,viewW*.5,1600-viewW*.5)
    cx=cx==null?mid:cx+(mid-cx)*f
    cx=clamp(cx,viewW*.5,1600-viewW*.5)
    // On a tall screen the conversation occupies the lower half of the frame.
    const dialogue=mode==='decide'&&w<700&&h>w
    const eye=dialogue?Math.min(focus?.y||player.y,player.y)-416+viewH*.5:
      close?player.y-476+viewH*.5:player.y-226
    const floor=dialogue?1100:900
    const targetY=clamp(eye,viewH*.5,floor-viewH*.5)
    cy=clamp(cy+(targetY-cy)*f,viewH*.5,floor-viewH*.5)
    frame.x=cx-viewW*.5;frame.y=cy-viewH*.5;frame.ratio=ratio
    ctx.setTransform(dpr*ratio,0,0,dpr*ratio,-frame.x*ratio*dpr,-frame.y*ratio*dpr)
    if(dialogue){ctx.fillStyle='#0b111a';ctx.fillRect(0,899,1600,260)}
    if(backdrop?.naturalWidth){
      const factor=Math.max(1600/backdrop.naturalWidth,900/backdrop.naturalHeight)
      const bw=backdrop.naturalWidth*factor,bh=backdrop.naturalHeight*factor
      ctx.drawImage(backdrop,(1600-bw)/2,900-bh,bw,bh)
    }else if(sheet.naturalWidth){
      const sw=sheet.naturalWidth/2,sh=sheet.naturalHeight/2
      ctx.drawImage(sheet,col*sw+1,row*sh+1,sw-2,sh-2,0,0,1600,900)
    }else{
      ctx.fillStyle='#10141d';ctx.fillRect(0,0,1600,900)
    }
    if(!backdrop?.naturalWidth)atmosphere(ctx,room,t)
    if(tint&&!backdrop?.naturalWidth){ctx.fillStyle=tint+'38';ctx.fillRect(0,0,1600,900)}
    ctx.fillStyle=close?'#0b111a3f':'#0b111a17'
    ctx.fillRect(0,0,1600,900)
    const actors=[player,...targets.filter(x=>x.type!=='exit')].sort((a,b)=>a.y-b.y)
    for(const a of actors){
      if(a.type==='item'){drawObject(ctx,a,t,a===focus&&mode==='look');continue}
      const scale=1+(a.y-700)*.0009
      a.top=a.y-(360*a.model.size)*scale
      shadow(ctx,a.x,a.y+1,119*scale)
      if(a===player&&!mode){
        ctx.save();ctx.lineWidth=3
        ctx.strokeStyle='rgba(255,211,126,'+(.75+Math.sin(t*3)*.17)+')'
        ctx.beginPath();ctx.ellipse(a.x,a.y+1,81*scale,14*scale,0,0,2*Math.PI);ctx.stroke()
        ctx.restore()
      }
      ctx.save()
      ctx.translate(a.x,a.y)
      drawActor(ctx,a.model,t,{phase:a.phase,walk:a.walk,face:a.face,scale,speaking:talking===a,inspect:a===player&&mode==='look'?.88:0})
      ctx.restore()
    }
  }
  return {frame,render,dispose:()=>observer.disconnect()}
}
