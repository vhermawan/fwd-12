import { useState } from 'react'
import ProductList from './pages/ProductList'
import ProductDetail from './pages/ProductDetail'
import StudentList from './pages/StudentList'
import AssignmentList from './pages/AssignmentList'
import CourseList from './pages/CourseList'
import QuizBank from './pages/QuizBank'

// Daftar menu navigasi
const MENU = [
  { key: 'produk', label: 'Produk' },
  { key: 'siswa', label: 'Siswa' },
  { key: 'tugas', label: 'Tugas' },
  { key: 'materi', label: 'Materi' },
  { key: 'quiz', label: 'Quiz' },
]

function App() {
  // State untuk navigasi halaman
  const [activePage, setActivePage] = useState('produk')
  // State untuk detail produk (null = tampilkan list)
  const [productId, setProductId] = useState(null)

  // Render halaman sesuai menu yang dipilih
  function renderPage() {
    switch (activePage) {
      case 'produk':
        // Kalau productId ada, tampilkan detail. Kalau tidak, tampilkan list.
        if (productId) {
          return (
            <ProductDetail
              id={productId}
              onBack={() => setProductId(null)}
            />
          )
        }
        return <ProductList onDetail={(id) => setProductId(id)} />

      case 'siswa':
        return <StudentList />

      case 'tugas':
        return <AssignmentList />

      case 'materi':
        return <CourseList />

      case 'quiz':
        return <QuizBank />

      default:
        return <p>Halaman tidak ditemukan</p>
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-800">Belajar Integrasi API</h1>
          <p className="text-gray-500 text-sm">Marketplace + LMS</p>
        </div>
      </header>

      {/* Navigasi */}
      <nav className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 flex gap-1 overflow-x-auto">
          {MENU.map((m) => (
            <button
              key={m.key}
              onClick={() => {
                setActivePage(m.key)
                setProductId(null) // Reset detail saat pindah menu
              }}
              className={`px-4 py-3 text-sm font-medium cursor-pointer ${
                activePage === m.key
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Konten */}
      <main className="max-w-4xl mx-auto px-4 py-6">
        {renderPage()}
      </main>
    </div>
  )
}

export default App
