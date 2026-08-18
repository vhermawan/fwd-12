import { useState } from 'react'

// Custom hook: toggle boolean value (bisa dipakai ulang di mana saja)
export function useToggle(awal = false) {
  const [nilai, setNilai] = useState(awal)

  const toggle = () => setNilai((v) => !v)

  return [nilai, toggle]
}
