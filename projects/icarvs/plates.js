const stops=[0,.22,.44,.66,.88,1]
const controls=document.querySelector('#plates')
const keys=[...controls.querySelectorAll('button')]
function current(){
 const progress=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)
 return stops.reduce((best,v,i)=>Math.abs(v-progress)<Math.abs(stops[best]-progress)?i:best,0)
}
function go(i){
 const height=document.documentElement.scrollHeight-innerHeight
 scrollTo({top:Math.round(height*stops[Math.max(0,Math.min(stops.length-1,i))]),behavior:'instant'})
}
function highlight(){const n=current();keys.forEach((b,i)=>b.setAttribute('aria-pressed',String(n===i)))}
keys.forEach((b,i)=>b.onclick=()=>go(i))
addEventListener('scroll',highlight,{passive:true})
addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowRight','ArrowLeft'].includes(e.key))return
 e.preventDefault()
 const i=current()+(e.key==='ArrowRight'?1:-1)
 go(i)
 if(controls.contains(e.target))keys[i]?.focus({preventScroll:true})
})
highlight()
const screen=document.querySelector('#stage')
function fallback(){
 document.querySelector('#msg').textContent='Interactive view unavailable. Showing the opening frame.'
 document.body.classList.add('unavailable')
}
if(!document.createElement('canvas').getContext('webgl2'))fallback()
screen.addEventListener('webglcontextlost',fallback)
