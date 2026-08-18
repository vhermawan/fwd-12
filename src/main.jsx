import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { TugasProvider } from './context/TugasProvider'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TugasProvider>
      <App />
    </TugasProvider>
  </StrictMode>,
)
