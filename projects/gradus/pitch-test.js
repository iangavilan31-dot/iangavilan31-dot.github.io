// Exercise the actual detector using a reproducible signal, outside the practice log.
const run=document.querySelector('#example-run')
const status=document.querySelector('#example-status')
const plot=document.querySelector('#example-notes')
const sample=document.querySelector('#example-audio')
let audio,source,animation
const pitch=[48,50,52,53,55,57,59,60]
const names=['C3','D3','E3','F3','G3','A3','B3','C4']
const rate=44100
function stop(){
 if(source){source.onended=null;source.stop();source=null}
 cancelAnimationFrame(animation)
 for(const el of plot.children)el.removeAttribute('data-active')
 run.textContent='Play pitch test'
}
function test(){
 const a4=Number(document.querySelector('#a4').value)
 const deviation=Number(document.querySelector('#detune').value)
 document.querySelector('#detune-output').textContent=(deviation>0?'+':'')+deviation+'¢'
 const pcm=new Float32Array(Math.ceil(rate*4.4))
 const starts=pitch.map((_,i)=>.2+i*.5)
 for(const [i,midi] of pitch.entries()){
  const f=a4*2**((midi-69+(i===2?deviation:0)/100)/12)
  const first=Math.round(starts[i]*rate)
  for(let j=0;j<rate*.41;j++){
   const t=j/rate,x=t*2*Math.PI*f
   const env=Math.min(t/.012,1,(.41-t)/.05)*Math.exp(-t*1.8)
   pcm[first+j]=env*.27*(Math.sin(x)+.35*Math.sin(2*x)+.21*Math.sin(3*x))
  }
 }
 const detected=window.__gradus.analyseRecording(pcm,rate,{a4}).notes
 plot.replaceChildren()
 let result=''
 pitch.forEach((m,i)=>{
  const note=detected.find(n=>Math.abs(n.onset-starts[i])<.18)
  const cents=note?Math.round((note.midi-m)*100):null
  const label=note?(cents>0?'+':'')+cents+'¢':'—'
  if(i===2)result=label
  const cell=document.createElement('li')
  cell.innerHTML='<strong>'+names[i]+'</strong><span>'+label+'</span>'
  if(i===2)cell.className='target'
  plot.append(cell)
 })
 status.textContent='Measured E3 at '+result+' relative to A = '+a4+' Hz.'
 return pcm
}
function refresh(){stop();test()}
run.onclick=async()=>{
 if(source){stop();return}
 const pcm=test()
 try{
  audio??=new AudioContext()
  await audio.resume()
  const buffer=audio.createBuffer(1,pcm.length,rate)
  buffer.copyToChannel(pcm,0)
  source=audio.createBufferSource();source.buffer=buffer
  source.connect(audio.destination)
  const start=audio.currentTime
  source.onended=stop;source.start(start)
  run.textContent='Stop pitch test'
  function animate(){
   const index=Math.floor((audio.currentTime-start-.2)*2)
   Array.from(plot.children).forEach((el,i)=>el.toggleAttribute('data-active',i===index))
   if(source)animation=requestAnimationFrame(animate)
  }
  animate()
 }catch{stop();status.textContent='Audio playback unavailable. Measurements are shown above.'}
}
document.querySelector('#arm').addEventListener('click',()=>{stop();sample.hidden=true})
document.querySelector('#a4').addEventListener('change',refresh)
document.querySelector('#detune').addEventListener('input',()=>{stop();cancelAnimationFrame(animation);animation=requestAnimationFrame(test)})
window.addEventListener('pagehide',stop)
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
if(window.__gradus){sample.hidden=false;test()}
