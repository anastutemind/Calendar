import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './fonts.css'
import './choices.css'
import './index.css'
import './designs/tokens.css'
import './designs/month.css'
import './designs/pages.css'
import './designs/marble.css'
import './designs/flat.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
