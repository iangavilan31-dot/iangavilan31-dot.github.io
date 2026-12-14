import {details,player} from './render.js'
import projects from 'virtual:catalog'
const all=JSON.parse(projects)
const byId=new Map(all.map(p=>[p.id,p]))
const $=s=>document.querySelector(s)
const $$=s=>[...document.querySelectorAll(s)]
const dialog=$('#details')
const query=$('#search')
const filters=$('#filters')
const rows=$$('.row')
const more=$('.more')
let category='All', expanded=false
function update(){
  const terms=query.value.trim().toLowerCase().split(/\s+/)
  let count=0
  for(const row of rows){
    const p=byId.get(row.dataset.id)
    const text=[p.title,p.category,p.summary,...p.tags].join(' ').toLowerCase()
    const match=(category==='All'||p.category===category)&&terms.every(t=>text.includes(t))
    if(match)count++
    row.hidden=!match||(!expanded&&count>8)
  }
  $('#counter').textContent=count+(count===1?' project':' projects')
  more.hidden=expanded||count<=8
  more.textContent='Show all '+count+' projects ↓'
  $('#empty').hidden=count!==0
}
for(const cat of ['All','Web','Apps','Creative','Games']){
 const b=document.createElement('button')
 b.textContent=({Web:'Websites',Apps:'Tools',Creative:'Visuals'})[cat]||cat
 b.setAttribute('aria-pressed',String(cat===category))
 b.onclick=()=>{
   category=cat
   expanded=false
   for(const other of filters.children)other.setAttribute('aria-pressed',String(other===b))
   update()
 }
 filters.append(b)
}
$('.controls').hidden=false
query.oninput=()=>{expanded=false;update()}
$('#clear').onclick=()=>{query.value='';filters.firstChild.click();query.focus()}
more.onclick=()=>{expanded=true;update();$$('.row:not([hidden])')[8]?.firstElementChild.focus({preventScroll:true})}
document.addEventListener('keydown',e=>{
 if(e.key==='/'&&e.target!==query&&!dialog.open&&!e.metaKey&&!e.ctrlKey&&!e.altKey){
  e.preventDefault();query.focus();query.select()
 }
})
update()

function silence(){
 $$('video').forEach(v=>v.pause())
 if(!$('#recording').hidden)toggleRecording()
}
for(const link of $$('.track')){
 link.onclick=e=>{
   if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
   e.preventDefault()
   silence()
   const p=byId.get(link.dataset.video)
   $$('.track').forEach(el=>el.removeAttribute('aria-current'))
   link.setAttribute('aria-current','true')
   $('#screen').innerHTML=player(p)
   const video=$('#screen video')
   if(matchMedia('(max-width:760px)').matches)video.scrollIntoView({block:'center'})
   video.play().catch(()=>{})
 }
}
const listen=$('#listen'),recording=$('#recording')
function toggleRecording(){
 const opening=recording.hidden
 if(opening){
  $$('video').forEach(v=>v.pause())
  const frame=document.createElement('iframe')
  frame.src='https://www.youtube-nocookie.com/embed/issbFnuFc2g?autoplay=1&rel=0'
  frame.title='Kenji Bunch, Blue Hour Duo'
  frame.allow='autoplay; encrypted-media; fullscreen; picture-in-picture'
  frame.allowFullscreen=true
  recording.replaceChildren(frame)
 }else recording.replaceChildren()
 recording.hidden=!opening
 listen.setAttribute('aria-expanded',String(opening))
 listen.querySelector('.playmark').textContent=opening?'×':''
}
listen.hidden=false
listen.onclick=toggleRecording
$('#screen').addEventListener('play',()=>{if(!recording.hidden)toggleRecording()},true)
let opener,returnHash=''
function route(){
 const p=byId.get(location.hash.split('#project=')[1])
 if(!p){if(dialog.open)dialog.close();return}
 silence()
 $('#detail-body').innerHTML=details(p)
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
document.addEventListener('click',e=>{
 const a=e.target.closest('[data-info]')
 if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
 e.preventDefault();opener=a;returnHash=location.hash
 history.pushState({note:true},'',a.hash);route()
})
dialog.addEventListener('click',e=>{
 if(e.target!==dialog)return
 const rect=dialog.getBoundingClientRect()
 if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close()
})
dialog.addEventListener('close',()=>{
 $('#detail-body').replaceChildren()
 if(location.hash.startsWith('#project=')){
   if(history.state?.note)history.back()
   else history.replaceState(null,'',location.pathname+location.search+(returnHash||'#work'))
 }
 opener?.focus({preventScroll:true})
})
addEventListener('hashchange',route)
route()
const motion=$('#motion'),pref=matchMedia('(prefers-reduced-motion:reduce)')
let reduce=false
try{reduce=localStorage.getItem('ig-reduce')==='yes'}catch{}
function setMotion(){
 document.documentElement.classList.toggle('still',pref.matches||reduce)
 motion.hidden=pref.matches
 motion.setAttribute('aria-pressed',String(reduce))
 motion.textContent=reduce?'Enable motion':'Reduce motion'
}
motion.onclick=()=>{reduce=!reduce;setMotion();try{localStorage.setItem('ig-reduce',reduce?'yes':'no')}catch{}}
pref.addEventListener('change',setMotion);setMotion()

// Four open strings, low to high. Sound only follows an intentional press.
const garden=$('#gardener')
let ctx
garden.addEventListener('click',async()=>{
 if(garden.classList.contains('playing'))return
 garden.classList.add('playing')
 setTimeout(()=>garden.classList.remove('playing'),1950)
 try{
   ctx??=new AudioContext()
   await ctx.resume()
   ;[48,55,62,69].forEach((m,i)=>{
    const t=ctx.currentTime+i*.29
    ;[1,.32,.21,.13,.06].forEach((volume,j)=>{
      const n=ctx.createOscillator(),g=ctx.createGain()
      n.frequency.value=440*2**((m-69)/12)*(j+1)
      g.gain.setValueAtTime(0,t)
      g.gain.linearRampToValueAtTime(.115*volume,t+.006)
      g.gain.exponentialRampToValueAtTime(.00001,t+1.2/(1+j*.25))
      n.connect(g).connect(ctx.destination);n.start(t);n.stop(t+1.22)
    })
   })
 }catch{garden.title='The open strings of a viola'}
})
