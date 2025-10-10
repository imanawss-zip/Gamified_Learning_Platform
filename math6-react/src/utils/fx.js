// Lightweight FX helpers: sound beeps and simple confetti burst

export function playBeep({ enabled=true, freq=880, duration=120 }={}){
  if (!enabled) return
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    o.type = 'sine'; o.frequency.value = freq
    o.connect(g); g.connect(ctx.destination)
    const now = ctx.currentTime
    g.gain.setValueAtTime(0.0001, now)
    g.gain.exponentialRampToValueAtTime(0.2, now + 0.01)
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration/1000)
    o.start(now); o.stop(now + duration/1000)
    o.onended = ()=> ctx.close()
  } catch {}
}

export function confettiBurst({ enabled=true, x=window.innerWidth/2, y=window.innerHeight/3 }={}){
  if (!enabled) return
  // CSS-based simple burst
  const colors = ['#22c55e','#3b82f6','#f59e0b','#ef4444','#a855f7']
  for (let i=0;i<20;i++){
    const el = document.createElement('div')
    el.style.position='fixed'; el.style.left=`${x}px`; el.style.top=`${y}px`
    el.style.width='8px'; el.style.height='8px'; el.style.borderRadius='2px'
    el.style.background=colors[i%colors.length]
    el.style.pointerEvents='none'; el.style.zIndex=9999
    const dx = (Math.random()*2-1)*200
    const dy = (Math.random()*-1)*240 - 40
    const rot = (Math.random()*360)|0
    el.animate([
      { transform: 'translate(0,0) rotate(0deg)', opacity: 1 },
      { transform: `translate(${dx}px, ${dy}px) rotate(${rot}deg)`, opacity: 0 }
    ], { duration: 900 + Math.random()*400, easing: 'cubic-bezier(.2,.6,.2,1)' })
    document.body.appendChild(el)
    setTimeout(()=> el.remove(), 1400)
  }
}
