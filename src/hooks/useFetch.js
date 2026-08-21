import { useState, useEffect } from 'react'

// Custom hook untuk fetch data (GET)
// Menangani 3 state: loading, error, dan data
export function useFetch(url) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // Flag untuk cegah update state setelah komponen unmount
    let isActive = true

    // Buat fungsi async di dalam useEffect
    async function fetchData() {
      try {
        const res = await fetch(url)

        // Cek apakah response OK (status 200-299)
        if (!res.ok) throw new Error(`HTTP ${res.status}`)

        const json = await res.json()

        if (isActive) {
          setData(json)
          setError(null)
          setLoading(false)
        }
      } catch (err) {
        if (isActive) {
          setError(err.message)
          setData(null)
          setLoading(false)
        }
      }
    }

    fetchData()

    // Cleanup: kalau url berubah sebelum fetch selesai, data lama tidak di-set
    return () => {
      isActive = false
    }
  }, [url]) // useEffect jalan ulang kalau url berubah

  return { data, loading, error }
}
