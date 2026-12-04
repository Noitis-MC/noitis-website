import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HomePage } from '../pages/HomePage'
import { LanguageProvider } from '../i18n/LanguageContext'
import '../styles/index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <HomePage />
    </LanguageProvider>
  </StrictMode>,
)
