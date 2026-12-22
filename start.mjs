const shell=document.getElementById('loading')
const button=shell.querySelector('button')
button.onclick=()=>location.reload()
const slow=setTimeout(()=>{
  shell.querySelector('p').textContent='The library is taking longer to open than usual.'
  button.hidden=false
},10000)
try{
  await import('./app.mjs?v=4')
}catch{
  shell.querySelector('p').textContent='Couldn’t load all the case files. Check your connection and try again.'
  button.hidden=false
}finally{
  clearTimeout(slow)
}
