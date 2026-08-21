import { useState } from 'react'
import ProductList from './pages/ProductList'
import ProductDetail from './pages/ProductDetail'
import AssignmentList from './pages/AssignmentList'
import CourseList from './pages/CourseList'
import QuizBank from './pages/QuizBank'
import StudentList from './pages/StudentList'

// Daftar menu navigasi
const MENU = [
  { key: 'produk', label: 'Produk' },
  { key: 'siswa', label: 'Siswa' },
  { key: 'tugas', label: 'Tugas' },
  { key: 'materi', label: 'Materi' },
  { key: 'quiz', label: 'Quiz' },
]

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-10">
      {/* Header */}
      <StudentList />


    </div>
  )
}

export default App
