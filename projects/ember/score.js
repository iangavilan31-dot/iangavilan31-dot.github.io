const $=id=>document.getElementById(id)
const sundown=new URLSearchParams(location.search).get('piece')==='sundown'
document.documentElement.toggleAttribute('data-sundown',sundown)
document.querySelector('[data-piece="'+(sundown?'sundown':'ember')+'"]').setAttribute('aria-current','page')
const player=$('audio'), jump=$('section'), meter=$('measure')
const engine=window.__ember
let bar=0
function timeAt(beat,score){
  let time=0
  const tempi=score.tempoMap || [[0,score.bpm]]
  for(const [i,[start,bpm]] of tempi.entries()){
    const end=tempi[i+1]?.[0]??Infinity
    time+=Math.max(0,Math.min(beat,end)-start)*60/bpm
    if(beat<=end)break
  }
  return time
}
function sync(){
  const score=engine.score()
  if(!score||!engine.state().started)return
  if(!jump.options.length){
    for(const part of score.sections){
      const option=document.createElement('option')
      option.value=timeAt((part.from-1)*score.beatsPerBar,score)
      option.textContent=part.name
      jump.append(option)
    }
    $('transport').hidden=false
  }
  const current=Math.min(score.bars,Math.floor(engine.beat(player.currentTime+0.001)/score.beatsPerBar)+1)
  if(current===bar)return
  bar=current
  meter.textContent='Bar '+bar+' · '+score.plan[bar-1]
  jump.selectedIndex=score.sections.findIndex(s=>bar>=s.from&&bar<=s.to)
}
jump.onchange=()=>{engine.seek(Number(jump.value));bar=0;sync()}
$('pause').onclick=()=>player.paused?player.play():player.pause()
player.addEventListener('play',()=>{$('pause').textContent='Pause';sync()})
player.addEventListener('pause',()=>{$('pause').textContent='Play'})
player.addEventListener('ended',()=>{$('pause').textContent='Replay'})
player.addEventListener('timeupdate',sync)
