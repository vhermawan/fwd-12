import { useContext } from 'react'
import { TugasContext } from './context/TugasContext'
import { useToggle } from './hooks/useToggle'
import TugasList from './components/TugasList'

function App() {
  // Ambil state & fungsi dari context (tanpa props drilling)
  const { tugas, teks, setTeks, tambah } = useContext(TugasContext)

  // Custom hook: toggle form input
  const [formBuka, toggleForm] = useToggle(true)

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 py-10 px-4">
      <div className="max-w-lg mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-2 text-center">
          Daftar Tugas
        </h1>
        <p className="text-gray-500 text-center mb-8">
          Kelola tugas harianmu dengan mudah
        </p>

        {/* Custom hook useToggle: buka/tutup form */}
        <div className="text-center mb-4">
          <button
            onClick={toggleForm}
            className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium rounded-lg cursor-pointer transition"
          >
            {formBuka ? 'Sembunyikan Form' : 'Tampilkan Form'}
          </button>
        </div>

        {/* CREATE — dikontrol useToggle */}
        {formBuka && (
          <div className="flex gap-2 mb-6">
            <input
              value={teks}
              onChange={(e) => setTeks(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && tambah()}
              placeholder="Tulis tugas baru..."
              className="flex-1 px-4 py-3 rounded-xl border border-gray-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
            />
            <button
              onClick={tambah}
              className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-xl shadow-sm cursor-pointer transition"
            >
              Tambah
            </button>
          </div>
        )}

        {/* READ + UPDATE + DELETE — tanpa props, TugasList ambil sendiri dari context */}
        {tugas.length === 0 ? (
          <p className="text-center text-gray-400 py-8">
            Belum ada tugas. Yuk tambah!
          </p>
        ) : (
          <TugasList />
        )}

        <p className="text-center text-sm text-gray-400 mt-8">
          {tugas.length} tugas tercatat
        </p>
      </div>
    </div>
  )
}

export default App
