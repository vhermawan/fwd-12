import { DUMMYJSON_URL } from './config'

// CREATE — POST /users/add
// PENTING: DummyJSON pakai /users/add (ada "/add"), bukan POST /users
// Catatan: DummyJSON cuma simulasi, data tidak benar-benar tersimpan
export async function createStudent(newStudent) {
  const res = await fetch(`${DUMMYJSON_URL}/users/add`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newStudent), // { firstName, lastName, email, ... }
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json() // { id: 209, ...baru }
}
