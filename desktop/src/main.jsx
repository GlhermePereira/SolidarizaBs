import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import App from './App'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <App />
      <Toaster position="top-right" toastOptions={{ duration: 3000, style: { fontFamily: 'Poppins, sans-serif', fontSize: '13px', borderRadius: '12px' } }} />
    </HashRouter>
  </StrictMode>
)
