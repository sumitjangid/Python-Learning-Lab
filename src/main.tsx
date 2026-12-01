import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { loadProgress } from './lib/progress'
import './index.css'
import App from './App.tsx'

document.documentElement.classList.toggle('dark', loadProgress().theme === 'dark')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
