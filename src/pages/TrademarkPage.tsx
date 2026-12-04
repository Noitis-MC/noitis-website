import { LegalPageLayout } from '../components/LegalPageLayout'
import { useLanguage } from '../i18n/LanguageContext'
import { trademarkContent } from '../content/legalContent'

export function TrademarkPage() {
  const { language } = useLanguage()
  return <LegalPageLayout page="trademarks" content={trademarkContent[language]} />
}
