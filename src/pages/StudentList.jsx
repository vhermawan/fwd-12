import { useState } from 'react'
import { useFetch } from '../hooks/useFetch'
import { DUMMYJSON_URL } from '../api/config'
import { createStudent } from '../api/students'

// Daftar siswa dari DummyJSON
// PENTING: DummyJSON membungkus response dalam key
// Response: { users: [...], total, skip, limit }
// Jadi harus ambil data.users, BUKAN data langsung
function StudentList() {
  const { data, loading, error } = useFetch(`${DUMMYJSON_URL}/users`)

  // State lokal untuk menyimpan siswa (karena API cuma simulasi)
  const [localStudents, setLocalStudents] = useState([])
  const [isLoaded, setIsLoaded] = useState(false)

  // Form state untuk tambah siswa
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '' })

  // Sinkronkan data API ke state lokal (sekali saja)
  const students = data?.users ?? []
  if (students.length > 0 && !isLoaded) {
    setLocalStudents(students)
    setIsLoaded(true)
  }

  // CREATE — tambah siswa baru
  // PENTING: DummyJSON pakai /users/add (ada "/add"), bukan POST /users
  async function handleCreate() {
    if (!form.firstName || !form.email) {
      alert('Nama depan dan Email wajib diisi')
      return
    }

    try {
      const result = await createStudent(form)
      // Tambah ke state lokal agar langsung muncul di UI
      setLocalStudents([result, ...localStudents])
      setForm({ firstName: '', lastName: '', email: '' })
      setShowForm(false)
      alert('Siswa berhasil ditambah (simulasi)')
    } catch (err) {
      alert('Gagal menambah siswa: ' + err.message)
    }
  }

  if (loading) return <p className="text-center py-8">Memuat siswa...</p>
  if (error) return <p className="text-center text-red-500 py-8">Gagal: {error}</p>

  return (
    <div>
      {/* Tombol tambah siswa */}
      <button
        onClick={() => setShowForm(!showForm)}
        className="mb-4 px-4 py-2 bg-blue-500 text-white rounded-lg cursor-pointer hover:bg-blue-600"
      >
        {showForm ? 'Batal' : '+ Tambah Siswa'}
      </button>

      {/* Form tambah siswa */}
      {showForm && (
        <div className="bg-white p-4 rounded-lg mb-4 space-y-2">
          <input
            placeholder="Nama depan"
            value={form.firstName}
            onChange={(e) => setForm({ ...form, firstName: e.target.value })}
            className="w-full border rounded px-3 py-2"
          />
          <input
            placeholder="Nama belakang"
            value={form.lastName}
            onChange={(e) => setForm({ ...form, lastName: e.target.value })}
            className="w-full border rounded px-3 py-2"
          />
          <input
            placeholder="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full border rounded px-3 py-2"
          />
          <button
            onClick={handleCreate}
            className="px-4 py-2 bg-green-500 text-white rounded cursor-pointer hover:bg-green-600"
          >
            Simpan
          </button>
        </div>
      )}

      {/* Daftar siswa */}
      {localStudents.length === 0 ? (
        <p className="text-center py-8">Belum ada siswa.</p>
      ) : (
        <ul className="space-y-2">
          {localStudents.map((u) => (
            <li key={u.id} className="flex items-center gap-3 bg-white p-3 rounded-lg">
              <img src={u.image} alt={u.firstName} className="w-10 h-10 rounded-full" />
              <div>
                <p className="font-medium">{u.firstName} {u.lastName}</p>
                <p className="text-sm text-gray-500">{u.email}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default StudentList
