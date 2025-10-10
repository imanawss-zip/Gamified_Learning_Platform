import { useEffect, useRef } from 'react'

export function useModalA11y(onClose){
  const ref = useRef(null)
  useEffect(()=>{
    const node = ref.current
    if (!node) return
    const focusable = node.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    const onKey = (e)=>{
      if (e.key === 'Escape') { e.stopPropagation(); onClose?.() }
      if (e.key === 'Tab'){
        if (focusable.length===0) return
        if (e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', onKey, true)
    first?.focus()
    return ()=> document.removeEventListener('keydown', onKey, true)
  }, [onClose])
  return ref
}
