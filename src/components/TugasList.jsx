import { useContext } from 'react'
import { TugasContext } from '../context/TugasContext'
import TugasItem from './TugasItem'

// Ambil tugas langsung dari context — tanpa props
function TugasList() {
  const { tugas } = useContext(TugasContext)

  return (
    <ul className="space-y-3">
      {tugas.map((t) => (
        <TugasItem key={t.id} item={t} />
      ))}
    </ul>
  )
}

export default TugasList
