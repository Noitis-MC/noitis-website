import { LegalPageLayout } from '../components/LegalPageLayout'
import { useLanguage } from '../i18n/LanguageContext'
import { privacyContent } from '../content/legalContent'

export function PrivacyPage() {
  const { language } = useLanguage()
  return <LegalPageLayout page="privacy" content={privacyContent[language]} />
}
