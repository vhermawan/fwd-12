import { useState } from 'react'
import { useFetch } from '../hooks/useFetch'
import { createStudent } from '../api/students'

const DUMMYJSON_URL = 'https://dummyjson.com';

function StudentList() {
  const { data, loading, error } = useFetch(`${DUMMYJSON_URL}/users`)
  console.log(data)

  const [localStudents, setLocalStudents] = useState([])
  const [isLoaded, setIsLoaded] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '' })

  const students = data?.users ?? [] // kalo yang fake store const student = data ?? []
  if(students.length > 0 && !isLoaded) {
    setLocalStudents(students)
    setIsLoaded(true)
  }

  if (loading) return <p className="text-center py-8">Memuat siswa...</p>
  if (error) return <p className="text-center text-red-500 py-8">Gagal: {error}</p>

  return (
    <>
      <button 
        onClick={() => setShowForm(!showForm)}
      >{showForm ? 'Batal' : 'Tambah Siswa'}</button>

      {showForm && (
        <div>
          <input
            type="text"
            value={form.firstName}
            onChange={(e) => setForm({ ...form, firstName: e.target.value })}
            placeholder="Nama Depan"
          />
          <input
            type="text"
            value={form.lastName}
            onChange={(e) => setForm({ ...form, lastName: e.target.value })}
            placeholder="Nama Belakang"
          />
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="Email"
          />
          <button onClick={() => createStudent(form)}>Simpan</button>
        </div>
      )}

      {localStudents.length > 0 ? (
        <ul>
          {localStudents.map((s) => (
            <li key={s.id}>
              {s.firstName} {s.lastName}
            </li>
          ))}
        </ul>  
      ) : (<p className="text-center py-8">Belum ada siswa.</p>)}
    </>
  )
}

export default StudentList

