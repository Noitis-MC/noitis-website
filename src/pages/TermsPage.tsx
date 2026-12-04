import { LegalPageLayout } from '../components/LegalPageLayout'
import { useLanguage } from '../i18n/LanguageContext'
import { termsContent } from '../content/legalContent'

export function TermsPage() {
  const { language } = useLanguage()
  return <LegalPageLayout page="terms" content={termsContent[language]} />
}
