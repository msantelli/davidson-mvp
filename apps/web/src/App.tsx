import { Link, Outlet, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function App() {
  const { t, i18n } = useTranslation()
  const loc = useLocation()
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur border-b">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="font-semibold">Davidson MVP</div>
          <nav className="flex gap-4 text-sm">
            <Link to="/">{t('tour')}</Link>
            <Link to="/observations">{t('observations')}</Link>
            <Link to="/builder">{t('builder')}</Link>
            <Link to="/restriction">{t('restriction')}</Link>
            <Link to="/tarski">{t('tarski')}</Link>
            <Link to="/t-theory">{t('tTheory')}</Link>
            <Link to="/metaphor">{t('metaphor')}</Link>
          </nav>
          <div className="flex items-center gap-2 text-sm">
            <button onClick={()=>i18n.changeLanguage('es')} aria-current={i18n.language==='es'}>ES</button>
            <span>/</span>
            <button onClick={()=>i18n.changeLanguage('en')} aria-current={i18n.language==='en'}>EN</button>
          </div>
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-4 py-8">
        <Outlet />
      </main>
      <footer className="border-t py-6 text-center text-xs opacity-70">
        {t('footer')}
        <div className="mt-2">{t('route')}: <code>{loc.pathname}</code></div>
      </footer>
    </div>
  )
}
