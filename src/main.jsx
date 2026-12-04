import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const lang = window.location.pathname.startsWith('/es') ? 'es' : 'en'

document.documentElement.lang = lang

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App lang={lang} />
  </StrictMode>,
)
