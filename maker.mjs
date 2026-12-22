import {$,esc,icon,pop} from './ui.mjs?v=3'
import {readBook} from './bookfiles/books.mjs'
import {quickRead} from './quickread.mjs?v=3'
import {authorize,exchange,generate,parseCase,promptForChat} from './adapt.mjs?v=3'
let source,token,controller,save,existing,openCase
export function clearSource(){
  source=null
  controller?.abort()
  controller=null
  token=''
}
export function createCase(onSave,cases,details){
  clearSource()
  save=onSave;existing=cases;openCase=details
  source={title:'',story:'',filename:'',mode:'title'}
  setup()
}
const button=(id,name,cls='outline')=>`<button class="btn ${cls}" type="button" id="${id}">${name}</button>`
function show(title,content){
  pop(`<div class="kicker">${icon('sparkle',17)}Case studio</div><h2 id="dialog-title">${title}</h2>
    ${content}<div id="problem" class="error" role="alert"></div>`,'studio')
}
function error(e){
  const p=$('#problem')
  if(!p)return
  p.textContent=e.message||'Something went wrong. Please try again.'
  p.scrollIntoView({block:'nearest'})
}
const back=button('back','Back')
const clean=s=>s.toLowerCase().replace(/[^\p{L}\d]/gu,'')
function setup(){
  const upload=source.mode==='book'
  show('Create a case',`<p>Choose a book or film to adapt, or use a story of your own.</p>
    <div class="tabs"><button id="byTitle" aria-pressed="${!upload}">${icon('search',17)} By title</button><button id="byFile" aria-pressed="${upload}">${icon('file',17)} Upload book</button></div>
    <form id="newcase">${upload?`<label class="drop">${icon('book',26)}
      <strong>${esc(source.filename)||'Choose a file or drop it here'}</strong>
      <span class="fine">TXT, MD, EPUB, DOCX or text PDF · Up to 20 MB</span>
      <input type="file" accept=".txt,.md,.epub,.docx,.pdf" aria-label="Choose a book" id="book"></label>`:''}
      <label class="field">${upload?'Case title':'Book or movie title'}
        <input type="text" id="title" maxlength="140" required placeholder="${upload?'Name your case':'e.g. The Red-Headed League, Arthur Conan Doyle'}" value="${esc(source.title)}"></label>
      ${upload?`<label class="field">Or paste a story<textarea placeholder="Paste a chapter, short story or synopsis" id="story" maxlength="3000000">${esc(source.filename?'':source.story)}</textarea></label>`:''}
      <p class="fine">${upload?'Choose material you can use. Alibi reads the file in your browser.':'AI will look for a public-domain source. For other titles, upload your own material.'}</p>
      <div id="match"></div>
      <div class="actions"><button type="submit" id="proceed" class="btn gold">Continue</button>
      <button type="button" class="text" id="import">Import case JSON</button></div></form>`)
  $('#byTitle').onclick=()=>{source.mode='title';setup()}
  $('#byFile').onclick=()=>{source.mode='book';setup()}
  $('#import').onclick=()=>paste(false)
  $('#title').oninput=e=>{source.title=e.target.value;matches()}
  function matches(){
    const val=clean(source.title)
    const matches=upload||val.length<3?[]:existing.filter(c=>clean(c.title).includes(val)).slice(0,3)
    $('#match').innerHTML=matches.map((c,i)=>`<button class="found" type="button" data-case="${i}">${icon('book',18)} ${esc(c.title)}<span>Play now</span></button>`).join('')
    $('#match').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{const c=matches[i];clearSource();openCase(c)})
  }
  matches()
  if(upload){
    const read=async file=>{
      if(!file)return
      const state=source,field=$('#book')
      const title=source.title||file.name.replace(/\.[^.]+$/,'').replaceAll('_',' ')
      $('#problem').textContent=''
      $('#proceed').disabled=true
      field.disabled=true
      $('.drop strong').textContent='Reading book…'
      try{
        const text=await readBook(file)
        if(state!==source||field!==$('#book'))return
        Object.assign(source,{title:title.slice(0,140),story:text,filename:file.name})
        setup()
      }catch(e){
        if(field!==$('#book'))return
        field.disabled=false;field.value=''
        $('#proceed').disabled=false
        $('.drop strong').textContent=source.filename||'Choose another book'
        error(e)
      }
    }
    $('#book').onchange=e=>read(e.target.files[0])
    $('.drop').ondragover=e=>e.preventDefault()
    $('.drop').ondrop=e=>{e.preventDefault();if(!$('#book').disabled)read(e.dataTransfer.files[0])}
    $('#story').oninput=e=>{
      source.story=e.target.value;source.filename=''
      $('.drop strong').textContent='Choose a file or drop it here'
      $('#book').value=''
    }
  }
  $('#newcase').onsubmit=e=>{
    e.preventDefault()
    source.title=$('#title').value.trim()
    if(!source.title)return error(Error('Enter a title.'))
    if(upload&&!source.story.trim())return error(Error('Choose a file or paste your story first.'))
    if(!upload)source.story=source.filename=''
    methods()
  }
}
function done(c){clearSource();save(c)}
function methods(){
  const story=source.story
  const option=(id,ico,name,desc)=>`<button type="button" class="method" id="${id}">${icon(ico,24)}<span><strong>${name}</strong><small>${desc}</small></span></button>`
  show('Choose how to play',`<p>${esc(source.title)}${story?' · '+story.length.toLocaleString()+' characters':''}</p>
    ${option('chat','copy','Use my AI subscription','Generate a voiced prologue, playable scenes and a shared cast. Import the reply, then add images in Art Studio.')}
    ${option('direct','sparkle','Generate in Alibi','Create both playable roles and their scenes here with your own OpenRouter credits.')}
    ${story?option('quick','book','Quick Read','A simpler word puzzle. Explore a scene and put English passages in order on your device. No AI needed.'):''}
    <div class="actions">${back}</div>`)
  $('#back').onclick=setup
  if(story)$('#quick').onclick=()=>{try{done(quickRead(story,source.title))}catch(e){error(e)}}
  $('#chat').onclick=chat
  $('#direct').onclick=direct
}
function chat(){
  const large=source.story.length>20000
  const prompt=promptForChat(source.title,large?'Use the attached story file as the supplied source.':source.story)
  show('Use your AI chat',`<p>Copy this prompt into a new chat with your preferred AI. ${large?'Attach your book or the text file below.':source.story?'The prompt includes your story text.':'Use a chat with web search to find the original work.'}</p>
    <textarea readonly id="prompt" aria-label="Case prompt"></textarea>
    <div class="actions">${button('copy',icon('copy',18)+'Copy prompt','gold')}${large?button('download','Save story text'):''}
    <a href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">Open ChatGPT</a></div>
    <hr><p>Import the complete JSON file or paste the whole reply. If it cuts off, ask for a downloadable JSON file. Open Art Studio from the case to generate and reuse portraits and scenery with your chat.</p>
    <div class="actions">${button('paste','Import response','gold')}${back}</div>`)
  $('#prompt').value=prompt
  $('#copy').onclick=async e=>{
    const b=e.currentTarget
    try{await navigator.clipboard.writeText(prompt);b.textContent='Copied'}
    catch{$('#prompt')?.select();b.textContent='Press Ctrl/Cmd + C'}
  }
  if(large)$('#download').onclick=()=>{
    const a=document.createElement('a')
    a.href=URL.createObjectURL(new Blob([source.story],{type:'text/plain'}))
    a.download='story.txt';a.click()
    setTimeout(()=>URL.revokeObjectURL(a.href),1000)
  }
  $('#paste').onclick=()=>paste(true)
  $('#back').onclick=methods
}
function paste(fromAI){
  show('Import case',`<label class="field">Case JSON<textarea id="json" placeholder="Paste your complete AI response here" maxlength="1000000"></textarea></label>
    <label class="field">Or choose a JSON file<input id="jsonFile" type="file" accept=".json,application/json"></label>
    <p class="fine">Alibi checks the case format and saves both roles in this browser.</p>
    <div class="actions">${button('load','Import case','gold')}${back}</div>`)
  $('#back').onclick=fromAI?chat:setup
  $('#jsonFile').onchange=async e=>{
    const f=e.target.files[0],target=$('#json')
    if(!f)return
    if(f.size>1000000)return error(Error('Choose a case file up to 1 MB.'))
    try{target.value=await f.text()}catch{error(Error('Could not read this file.'))}
  }
  $('#load').onclick=()=>{try{done(parseCase($('#json').value,fromAI&&!source.story))}catch(e){error(e)}}
}
async function direct(){
  const state=source
  const big=source.story.length>550000
  const about=`<p>${esc(source.title)}</p><p class="fine">Generating sends ${source.story?'your title and extracted text':'your title and a public web search request'} to OpenRouter and its providers for Gemini 2.5 Flash. It uses your paid credits. Review the source and story for AI errors.</p>`
  show('Generate with AI',about+(big?`<p class="error">Use a shorter excerpt of up to 550,000 characters or choose the AI chat option for a longer book.</p>`:
    token?`<p>OpenRouter is connected for this case.</p>`:
    `<p>Open OpenRouter and authorize a temporary key. Return with the one-time code. Alibi keeps access in memory until you finish or close this window.</p>
      <a id="connect" target="_blank" rel="noopener noreferrer">Preparing sign-in…</a>
      <label class="field">One-time code<input type="password" id="code" autocomplete="off" placeholder="Paste authorization code" maxlength="256"></label>`)+
    `<div class="actions">${big?'':button('generate','Generate case','gold')}${back}</div><p role="status" id="wait" class="fine"></p>`)
  $('#back').onclick=methods
  if(big)return
  const b=$('#generate')
  let auth
  if(!token){
    b.disabled=true
    try{auth=await authorize()}catch{return error(Error('Secure sign-in is unavailable. Use your AI chat instead.'))}
    if(b!==$('#generate'))return
    $('#connect').href=auth.url
    $('#connect').textContent='Authorize OpenRouter'
    b.disabled=false
  }
  b.onclick=async()=>{
    b.disabled=true
    $('#problem').textContent=''
    controller=new AbortController()
    const ctrl=controller
    const timeout=setTimeout(()=>ctrl.abort(),180000)
    $('#back').textContent='Cancel'
    $('#back').onclick=()=>{ctrl.abort();methods()}
    try{
      if(!token){
        $('#wait').textContent='Connecting to OpenRouter…'
        const k=await exchange(auth.verifier,$('#code').value,ctrl.signal)
        if(ctrl.signal.aborted||source!==state)return
        token=k;$('#code').value=''
      }
      $('#wait').textContent=source.story?'Reading your story and building both roles…':'Looking up the original and building both roles…'
      const c=await generate(token,source.title,source.story,ctrl.signal)
      if(!ctrl.signal.aborted&&source===state)done(c)
    }catch(e){
      if(source!==state||b!==$('#generate'))return
      if(e.message.includes('expired'))token=''
      await direct()
      error(ctrl.signal.aborted?Error('Generation timed out. Try a shorter source.'):e)
    }finally{clearTimeout(timeout)}
  }
}
