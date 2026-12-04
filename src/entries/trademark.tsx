import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { TrademarkPage } from '../pages/TrademarkPage'
import { LanguageProvider } from '../i18n/LanguageContext'
import '../styles/index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <TrademarkPage />
    </LanguageProvider>
  </StrictMode>,
)
