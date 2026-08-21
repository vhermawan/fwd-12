// Base URL diambil dari file .env
// Di Vite, env variable harus pakai prefix VITE_
// Akses lewat import.meta.env.VITE_NAMA_VARIABLE
export const FAKESTORE_URL = import.meta.env.VITE_FAKESTORE_URL
export const DUMMYJSON_URL = import.meta.env.VITE_DUMMYJSON_URL
