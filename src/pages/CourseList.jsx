import { useFetch } from '../hooks/useFetch'
import { DUMMYJSON_URL } from '../api/config'

// Materi course dari DummyJSON (pakai endpoint /posts)
// Response: { posts: [...] }
function CourseList() {
  const { data, loading, error } = useFetch(`${DUMMYJSON_URL}/posts`)

  if (loading) return <p className="text-center py-8">Memuat materi...</p>
  if (error) return <p className="text-center text-red-500 py-8">Gagal: {error}</p>

  // Ambil array dari key "posts"
  const courses = data?.posts ?? []

  return (
    <div className="space-y-4">
      {courses.map((m) => (
        <article key={m.id} className="bg-white p-4 rounded-lg">
          <h3 className="font-bold text-lg">{m.title}</h3>
          <p className="text-gray-600 mt-1">{m.body}</p>
          <div className="flex gap-2 mt-2">
            {m.tags.map((tag) => (
              <span key={tag} className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
                {tag}
              </span>
            ))}
          </div>
        </article>
      ))}
    </div>
  )
}

export default CourseList
