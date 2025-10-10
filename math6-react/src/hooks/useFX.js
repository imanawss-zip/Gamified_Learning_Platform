import { useEffect, useState } from 'react'

const KEY = 'eq_fx_enabled'

export function useFX(){
  const [enabled, setEnabled] = useState(()=>{
    const v = localStorage.getItem(KEY)
    return v === null ? true : v === 'true'
  })
  useEffect(()=>{ localStorage.setItem(KEY, String(enabled)) }, [enabled])
  return { enabled, setEnabled }
}
