import { useState } from 'react'
import { TugasContext } from './TugasContext'

// Provider berisi semua state + fungsi CRUD tugas
export function TugasProvider({ children }) {
  const [tugas, setTugas] = useState([
    { id: 1, teks: 'Belajar React' },
    { id: 2, teks: 'Ngoding CRUD' },
    { id: 3, teks: 'Ngoding CRUD' },
  ])

  const [teks, setTeks] = useState('')
  const [editId, setEditId] = useState(null)
  const [editTeks, setEditTeks] = useState('')

  function tambah() {
    if (teks.trim() === '') {
      alert('Tugas tidak boleh kosong')
      return
    }
    const baru = { id: Date.now(), teks: teks }
    setTugas([...tugas, baru])
    setTeks('')
  }

  function mulaiEdit(item) {
    setEditId(item.id)
    setEditTeks(item.teks)
  }

  function simpanEdit(id) {
    setTugas(
      tugas.map((t) => (t.id === id ? { ...t, teks: editTeks } : t))
    )
    setEditId(null)
    setEditTeks('')
  }

  function batalEdit() {
    setEditId(null)
  }

  function hapus(id) {
    setTugas(tugas.filter((t) => t.id !== id))
  }

  // 3. Sediakan semua nilai lewat value
  return (
    <TugasContext.Provider
      value={{
        tugas,
        teks,
        setTeks,
        editId,
        editTeks,
        setEditTeks,
        tambah,
        mulaiEdit,
        simpanEdit,
        batalEdit,
        hapus,
      }}
    >
      {children}
    </TugasContext.Provider>
  )
}
