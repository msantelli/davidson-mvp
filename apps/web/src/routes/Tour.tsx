import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function Tour(){
  const { t } = useTranslation()
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">{t('welcome_title')}</h1>
      <p className="opacity-80">{t('welcome_body')}</p>
      <div className="flex gap-3">
        <Link to="/observations" className="px-3 py-2 rounded-lg border">{t('cta_observe')}</Link>
        <Link to="/builder" className="px-3 py-2 rounded-lg border">{t('cta_build')}</Link>
      </div>
    </div>
  )
}
