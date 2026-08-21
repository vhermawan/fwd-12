import { useFetch } from '../hooks/useFetch'
import { DUMMYJSON_URL } from '../api/config'

// Daftar tugas (assignment) dari DummyJSON
// Semua tugas: GET /todos → { todos: [...] }
// Tugas per siswa: GET /todos/user/{id} → { todos: [...] }
// PENTING: endpoint filter BUKAN ?userId=1, tapi /todos/user/1
function AssignmentList({ userId }) {
  // Kalau ada userId, ambil tugas siswa tertentu
  // Kalau tidak, ambil semua tugas
  const url = userId
    ? `${DUMMYJSON_URL}/todos/user/${userId}`
    : `${DUMMYJSON_URL}/todos`

  const { data, loading, error } = useFetch(url)

  if (loading) return <p className="text-center py-8">Memuat tugas...</p>
  if (error) return <p className="text-center text-red-500 py-8">Gagal: {error}</p>

  // Ambil array dari key "todos"
  const assignments = data?.todos ?? []
  if (assignments.length === 0) return <p className="text-center py-8">Belum ada tugas.</p>

  return (
    <ul className="space-y-2">
      {assignments.map((t) => (
        <li key={t.id} className="flex items-center gap-2 bg-white p-3 rounded-lg">
          <input type="checkbox" checked={t.completed} readOnly />
          {/* Teks tugas ada di field "todo", BUKAN "title" */}
          <span className={t.completed ? 'line-through text-gray-400' : ''}>
            {t.todo}
          </span>
        </li>
      ))}
    </ul>
  )
}

export default AssignmentList
