import { useState } from 'react'
import { useFetch } from '../hooks/useFetch'
import { FAKESTORE_URL } from '../api/config'
import { createProduct, deleteProduct } from '../api/products'

// Daftar semua produk dari Fake Store API
// Fake Store mengembalikan ARRAY LANGSUNG (bukan dibungkus key)
function ProductList({ onDetail }) {
  const { data: fetchedProducts, loading, error } = useFetch(`${FAKESTORE_URL}/products`)

  // State lokal untuk menyimpan produk (karena API cuma simulasi, tidak benar-benar simpan)
  const [localProducts, setLocalProducts] = useState([])
  // Flag: apakah data dari API sudah di-load ke state lokal
  const [isLoaded, setIsLoaded] = useState(false)

  // Form state untuk tambah produk
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', price: '', description: '', category: '' })

  // Sinkronkan data API ke state lokal (sekali saja)
  if (fetchedProducts && !isLoaded) {
    setLocalProducts(fetchedProducts)
    setIsLoaded(true)
  }

  // CREATE — tambah produk baru
  async function handleCreate() {
    if (!form.title || !form.price) {
      alert('Title dan Price wajib diisi')
      return
    }

    try {
      // Kirim ke API (simulasi, server balikin objek dengan id baru)
      const result = await createProduct({
        ...form,
        price: Number(form.price),
        image: 'https://via.placeholder.com/150',
      })

      // Tambah ke state lokal agar langsung muncul di UI
      setLocalProducts([result, ...localProducts])
      setForm({ title: '', price: '', description: '', category: '' })
      setShowForm(false)
      alert('Produk berhasil ditambah (simulasi)')
    } catch (err) {
      alert('Gagal menambah produk: ' + err.message)
    }
  }

  // DELETE — hapus produk
  async function handleDelete(id) {
    if (!confirm('Yakin hapus produk ini?')) return

    try {
      await deleteProduct(id)
      // Hapus dari state lokal
      setLocalProducts(localProducts.filter((p) => p.id !== id))
      alert('Produk berhasil dihapus (simulasi)')
    } catch (err) {
      alert('Gagal menghapus: ' + err.message)
    }
  }

  if (loading) return <p className="text-center py-8">Memuat produk...</p>
  if (error) return <p className="text-center text-red-500 py-8">Gagal memuat: {error}</p>

  return (
    <div>
      {/* Tombol tambah produk */}
      <button
        onClick={() => setShowForm(!showForm)}
        className="mb-4 px-4 py-2 bg-blue-500 text-white rounded-lg cursor-pointer hover:bg-blue-600"
      >
        {showForm ? 'Batal' : '+ Tambah Produk'}
      </button>

      {/* Form tambah produk */}
      {showForm && (
        <div className="bg-white p-4 rounded-lg mb-4 space-y-2">
          <input
            placeholder="Nama produk"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full border rounded px-3 py-2"
          />
          <input
            placeholder="Harga"
            type="number"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            className="w-full border rounded px-3 py-2"
          />
          <input
            placeholder="Kategori"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="w-full border rounded px-3 py-2"
          />
          <textarea
            placeholder="Deskripsi"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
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

      {/* Daftar produk */}
      {localProducts.length === 0 ? (
        <p className="text-center py-8">Belum ada produk.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {localProducts.map((p) => (
            <div key={p.id} className="border rounded-lg p-4 bg-white">
              <img
                src={p.image}
                alt={p.title}
                onClick={() => onDetail(p.id)}
                className="h-32 mx-auto object-contain cursor-pointer"
              />
              <h3 className="text-sm font-medium mt-2 line-clamp-2">{p.title}</h3>
              <p className="text-blue-600 font-bold mt-1">${p.price}</p>
              <button
                onClick={() => handleDelete(p.id)}
                className="mt-2 text-sm text-red-500 cursor-pointer hover:text-red-700"
              >
                Hapus
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default ProductList
