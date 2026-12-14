// The demo plays a score already bundled with Ember. No device access on this path.
window.connectVisualizer = function ({connect, show, hide}) {
  const byId = id => document.getElementById(id)
  const player = byId('demo-track'), menu=byId('overlay'), toolbar=byId('hud')
  const open=byId('music-demo'), stop=byId('back-menu'), err=byId('err')
  const share=byId('use-tab'), silent=byId('silent')
  if (!navigator.mediaDevices?.getDisplayMedia) share.hidden=true
  if (!document.fullscreenEnabled) byId('fsBtn').hidden=true
  let ctx, source, capture, version=0
  function reset(){
    version++
    player.pause()
    capture?.getTracks().forEach(track=>track.stop())
    capture=null
    source?.disconnect()
    source=null
    hide()
    toolbar.inert=true
    stop.hidden=true
    menu.classList.remove('gone')
    menu.inert=false
    open.focus({preventScroll:true})
    err.textContent=''
  }
  function enter(mode){
    menu.inert=true
    menu.classList.add('gone')
    toolbar.inert=false
    toolbar.classList.remove('hide')
    stop.hidden=false
    show(mode)
    stop.focus({preventScroll:true})
  }
  function attach(node, size){
    source=node
    const analyser=ctx.createAnalyser()
    analyser.fftSize=size
    analyser.smoothingTimeConstant=.81
    source.connect(analyser)
    connect(analyser,ctx.sampleRate)
  }
  toolbar.inert=true
  let fileNode
  open.onclick=async()=>{
    const current=++version
    try{
      ctx??=new AudioContext()
      ctx.resume()
      fileNode??=ctx.createMediaElementSource(player)
      attach(fileNode,4096)
      fileNode.connect(ctx.destination)
      player.currentTime=0
      enter('score')
      await player.play()
    }catch{
      if(current!==version)return
      reset()
      err.textContent='The score could not play. Try the silent preview.'
    }
  }
  share.onclick=async()=>{
    const current=++version
    try{
      ctx??=new AudioContext()
      ctx.resume()
      const stream=await navigator.mediaDevices.getDisplayMedia({video:{frameRate:1},audio:true})
      if(current!==version){stream.getTracks().forEach(t=>t.stop());return}
      capture=stream
      stream.getVideoTracks().forEach(t=>t.stop())
      const [track]=stream.getAudioTracks()
      if(!track){reset();err.textContent='Select a tab with audio sharing enabled, or play Sundown.';return}
      track.onended=()=>{if(current===version)reset()}
      attach(ctx.createMediaStreamSource(new MediaStream([track])),4096)
      enter('shared')
    }catch{
      if(current!==version)return
      reset()
      err.textContent='Audio sharing unavailable. You can still play Sundown.'
    }
  }
  silent.onclick=()=>{version++;enter('silent')}
  stop.onclick=reset
  player.onended=reset
  addEventListener('pagehide',reset)
  addEventListener('keydown',event=>{if(event.key==='Escape'&&menu.inert&&!document.fullscreenElement)reset()})
}
