import { useFetch } from '../hooks/useFetch'
import { DUMMYJSON_URL } from '../api/config'

// Bank soal quiz dari DummyJSON (pakai endpoint /quotes)
// Response: { quotes: [...] }
function QuizBank() {
  const { data, loading, error } = useFetch(`${DUMMYJSON_URL}/quotes`)

  if (loading) return <p className="text-center py-8">Memuat quiz...</p>
  if (error) return <p className="text-center text-red-500 py-8">Gagal: {error}</p>

  // Ambil array dari key "quotes"
  const quizzes = data?.quotes ?? []

  return (
    <ol className="space-y-3">
      {quizzes.map((q) => (
        <li key={q.id} className="bg-white p-4 rounded-lg">
          <p className="italic">"{q.quote}"</p>
          <p className="text-sm text-gray-500 mt-1">— {q.author}</p>
        </li>
      ))}
    </ol>
  )
}

export default QuizBank
