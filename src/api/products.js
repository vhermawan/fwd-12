import { FAKESTORE_URL } from './config'

// CREATE — POST /products
// Kirim data produk baru, server balikin objek dengan id baru
// Catatan: Fake Store cuma simulasi, data tidak benar-benar tersimpan
export async function createProduct(newProduct) {
  const res = await fetch(`${FAKESTORE_URL}/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newProduct), // { title, price, description, category, image }
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json() // { id: 21, ...baru }
}

// UPDATE — PUT /products/:id
export async function updateProduct(id, data) {
  const res = await fetch(`${FAKESTORE_URL}/products/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json()
}

// DELETE — DELETE /products/:id
export async function deleteProduct(id) {
  const res = await fetch(`${FAKESTORE_URL}/products/${id}`, {
    method: 'DELETE',
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json()
}
