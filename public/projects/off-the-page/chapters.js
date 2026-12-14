const chapters = ['Overture','Bach','Mozart & Clementi','Beethoven','The written cadenza','Buddy Bolden','Early recordings','Louis Armstrong','Bessie Smith','Classical & jazz','Bebop','John Coltrane','Finale']
const panels = [...document.querySelectorAll('.panel')]
const nav = document.querySelector('#chapters')
if(panels.length) {
  nav.hidden=false
  const select=nav.querySelector('select')
  const prev=nav.querySelector('#previous'),next=nav.querySelector('#next')
  panels.forEach((p,i)=>select.add(new Option(String(i+1).padStart(2,'0')+'   '+chapters[i],p.id)))
  const locate=()=>{
    const n=Math.max(0,panels.findLastIndex(p=>p.getBoundingClientRect().top<=innerHeight*.45))
    select.selectedIndex=n
    prev.disabled=n===0
    next.disabled=n===panels.length-1
  }
  function jump(i){
    const el=panels[i]
    if(!el)return
    el.setAttribute('tabindex','-1')
    el.scrollIntoView({behavior:'instant'})
    el.focus({preventScroll:true})
    history.replaceState(null,'','#'+el.id)
    locate()
  }
  select.onchange=()=>jump(select.selectedIndex)
  prev.onclick=()=>jump(select.selectedIndex-1)
  next.onclick=()=>jump(select.selectedIndex+1)
  addEventListener('scroll',locate,{passive:true})
  addEventListener('resize',locate)
  const first=panels.findIndex(p=>p.id===location.hash.slice(1))
  if(first!==-1)jump(first)
  locate()
}
