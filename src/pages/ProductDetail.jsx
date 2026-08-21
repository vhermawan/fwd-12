import { useState } from 'react'
import { useFetch } from '../hooks/useFetch'
import { FAKESTORE_URL } from '../api/config'
import { updateProduct } from '../api/products'

// Detail satu produk + fitur UPDATE
// Endpoint: GET /products/:id → mengembalikan objek langsung
function ProductDetail({ id, onBack }) {
  const { data: product, loading, error } = useFetch(`${FAKESTORE_URL}/products/${id}`)

  const [isEditing, setIsEditing] = useState(false)
  const [form, setForm] = useState(null)

  // Isi form dengan data produk saat mulai edit
  function startEdit() {
    setForm({
      title: product.title,
      price: product.price,
      description: product.description,
      category: product.category,
    })
    setIsEditing(true)
  }

  // UPDATE — kirim perubahan ke API
  async function handleUpdate() {
    try {
      const result = await updateProduct(id, form)
      alert('Produk berhasil diupdate (simulasi). Response: ' + JSON.stringify(result))
      setIsEditing(false)
    } catch (err) {
      alert('Gagal update: ' + err.message)
    }
  }

  if (loading) return <p className="text-center py-8">Memuat...</p>
  if (error) return <p className="text-center text-red-500 py-8">Gagal: {error}</p>
  if (!product) return null

  return (
    <div className="bg-white rounded-lg p-6">
      <button onClick={onBack} className="text-blue-500 mb-4 cursor-pointer">
        &larr; Kembali
      </button>

      <img src={product.image} alt={product.title} className="h-48 mx-auto object-contain" />

      {isEditing ? (
        // Form edit produk
        <div className="mt-4 space-y-2">
          <input
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full border rounded px-3 py-2"
          />
          <input
            type="number"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
            className="w-full border rounded px-3 py-2"
          />
          <input
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="w-full border rounded px-3 py-2"
          />
          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full border rounded px-3 py-2"
          />
          <div className="flex gap-2">
            <button
              onClick={handleUpdate}
              className="px-4 py-2 bg-green-500 text-white rounded cursor-pointer hover:bg-green-600"
            >
              Simpan
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="px-4 py-2 bg-gray-300 rounded cursor-pointer hover:bg-gray-400"
            >
              Batal
            </button>
          </div>
        </div>
      ) : (
        // Tampilan detail produk
        <div className="mt-4">
          <h2 className="text-xl font-bold">{product.title}</h2>
          <p className="text-blue-600 text-lg font-bold">${product.price}</p>
          <p className="text-gray-500 text-sm mt-1">Kategori: {product.category}</p>
          <p className="text-gray-700 mt-3">{product.description}</p>
          <button
            onClick={startEdit}
            className="mt-4 px-4 py-2 bg-yellow-500 text-white rounded cursor-pointer hover:bg-yellow-600"
          >
            Edit Produk
          </button>
        </div>
      )}
    </div>
  )
}

export default ProductDetail
