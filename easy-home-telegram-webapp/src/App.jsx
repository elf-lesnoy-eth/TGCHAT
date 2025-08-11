import React, { useEffect, useMemo, useState } from 'react'
import RepairScreen from './screens/RepairScreen'
import ListingsPage from './screens/ListingsPage'
import ListingDetail from './screens/ListingDetail'

const CONFIG = {
  appName: 'Easy Home',
  badgeIcon: '🚀',
  currency: '$',
  cards: [
    { id: 'new', title: 'Новые\nобъекты' },
    { id: 'repair', title: 'Ремонт' },
    { id: 'staging', title: 'Стейджин' },
    { id: 'apartments_sale', title: 'Квартиры\nна продажу' },
  ],
}

const QUICK_IDS = ['payouts','stats','payment','terms','contract','language']

const I18N = {
  ru: {
    payouts: 'Выплаты',
    stats: 'Статистика',
    payment: 'Оплата',
    terms: 'Условия',
    contract: 'Контракт',
    language: 'Язык',
    incomeTitle: 'Ваш частый доход за год',
    back: '← Назад',
    section: 'Раздел',
    languageTitle: 'Выберите язык',
    lang_ru: 'Русский',
    lang_en: 'Английский',
    lang_he: 'Иврит',
    lang_es: 'Испанский',
  },
  en: {
    payouts: 'Payouts',
    stats: 'Stats',
    payment: 'Pay',
    terms: 'Terms',
    contract: 'Contract',
    language: 'Language',
    incomeTitle: 'Your average yearly income',
    back: '← Back',
    section: 'Section',
    languageTitle: 'Choose language',
    lang_ru: 'Russian',
    lang_en: 'English',
    lang_he: 'Hebrew',
    lang_es: 'Spanish',
  },
  he: {
    payouts: 'תשלומים',
    stats: 'סטטיסטיקה',
    payment: 'תשלום',
    terms: 'תנאים',
    contract: 'חוזה',
    language: 'שפה',
    incomeTitle: 'ההכנסה הממוצעת השנתית שלך',
    back: '← חזרה',
    section: 'מדור',
    languageTitle: 'בחר שפה',
    lang_ru: 'רוסית',
    lang_en: 'אנגלית',
    lang_he: 'עברית',
    lang_es: 'ספרדית',
  },
  es: {
    payouts: 'Pagos',
    stats: 'Estadísticas',
    payment: 'Pago',
    terms: 'Términos',
    contract: 'Contrato',
    language: 'Idioma',
    incomeTitle: 'Su ingreso promedio anual',
    back: '← Atrás',
    section: 'Sección',
    languageTitle: 'Elige idioma',
    lang_ru: 'Ruso',
    lang_en: 'Inglés',
    lang_he: 'Hebreo',
    lang_es: 'Español',
  },
}

const tg = typeof window !== 'undefined' && window.Telegram ? window.Telegram.WebApp : null

export default function App() {
  const [route, setRoute] = useState('home')
  const [income, setIncome] = useState(0)
  const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'ru')
  const [selectedListing, setSelectedListing] = useState(null)

  useEffect(() => {
    try {
      tg?.ready?.()
      tg?.expand?.()
      tg?.setHeaderColor?.('#111111')
      tg?.setBackgroundColor?.('#000000')
    } catch (_) {}
  }, [])

  useEffect(() => {
    localStorage.setItem('lang', lang)
    if (lang === 'he') {
      document.documentElement.dir = 'rtl'
    } else {
      document.documentElement.dir = 'ltr'
    }
  }, [lang])

  const t = (key) => (I18N[lang] && I18N[lang][key]) || key

  const go = (r) => () => setRoute(r)
  const backHome = () => setRoute('home')

  return (
    <div className="min-h-screen w-full bg-[#0E0E10] text-white font-sans">
      <div className="sticky top-0 z-10 flex items-center gap-3 px-4 py-3 bg-[#0E0E10]/95 backdrop-blur">
        <div className="flex items-center gap-2">
          <span className="text-xl">{CONFIG.badgeIcon}</span>
          <div className="text-lg font-semibold">{CONFIG.appName}</div>
        </div>
      </div>

      {route === 'home' ? (
        <HomeScreen income={income} setIncome={setIncome} go={go} t={t} />
      ) : route === 'language' ? (
        <LanguageScreen t={t} onPick={(l)=>{ setLang(l); backHome() }} back={backHome} />
      ) : (
        <InnerScreen
          route={route}
          back={backHome}
          t={t}
          lang={lang}
          setRoute={setRoute}
          selectedListing={selectedListing}
          setSelectedListing={setSelectedListing}
        />
      )}
    </div>
  )
}

function HomeScreen({ income, setIncome, go, t }) {
  return (
    <div className="px-4 pb-24">
      {/* Блок дохода */}
      <div className="mt-4 rounded-2xl bg-white/5 border border-white/10 overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="text-[22px] font-semibold">{t('incomeTitle')}</div>
        </div>
        <div className="px-4 pb-3">
          <div className="text-5xl font-bold tracking-tight">{income}{CONFIG.currency}</div>
        </div>
      </div>

      {/* Быстрые кнопки */}
      <div className="mt-4 grid grid-cols-3 gap-3">
        {QUICK_IDS.map((id) => (
          <button
            key={id}
            onClick={() => (id === 'payment' ? window.open('https://tbconline.ge/MB/TT/GE62TB7286445061200004', '_blank') : go(id)())}
            className="rounded-2xl bg-white/5 border border-white/10 py-5 text-center font-semibold"
          >
            {t(id)}
          </button>
        ))}
      </div>

      {/* 4 плашки опущены в самый низ */}
      <div className="grid grid-cols-2 gap-3 mt-6">
        {CONFIG.cards.map((c, i) => (
          <button
            key={c.id}
            onClick={go(c.id)}
            className={[
              'aspect-[1.1] rounded-xl p-3 text-left shadow-md border border-white/5',
              i === 0 && 'bg-gradient-to-br from-sky-500/15 to-sky-300/10',
              i === 1 && 'bg-gradient-to-br from-amber-400/20 to-yellow-300/10',
              i === 2 && 'bg-gradient-to-br from-fuchsia-500/20 to-purple-400/10',
              i === 3 && 'bg-gradient-to-br from-blue-500/20 to-cyan-400/10',
            ].join(' ')}
          >
            <div className="whitespace-pre-line font-semibold leading-tight text-[13px]">{c.title}</div>
          </button>
        ))}
      </div>

      <div className="h-8" />
    </div>
  )
}

function InnerScreen({ route, back, t, lang, setRoute, selectedListing, setSelectedListing }) {
  const titles = useMemo(() => {
    const tmap = { payouts: t('payouts'), stats: t('stats'), terms: t('terms'), contract: t('contract'), language: t('language') }
    CONFIG.cards.forEach((c) => (tmap[c.id] = c.title.replace(/\n/g, ' ')))
    return tmap
  }, [t])

  return (
    <div className="px-4 pb-24">
      {route === 'apartments_sale_detail' ? (
        <ListingDetail item={selectedListing} onBack={() => setRoute('apartments_sale')} t={t} />
      ) : (
        <>
          <button onClick={back} className="mt-3 mb-4 inline-flex items-center gap-2 text-sm text-white/80">{t('back')}</button>

          <div className="text-2xl font-semibold mb-2">{titles[route] || t('section')}</div>
          {route === 'repair' ? (
            <RepairScreen lang={lang} />
          ) : route === 'apartments_sale' ? (
            <ListingsPage onOpen={(item) => { setSelectedListing(item); setRoute('apartments_sale_detail') }} />
          ) : (
            <div className="text-white/70 mb-4">Здесь будет ваш контент. Напишите, что должно быть на этом экране.</div>
          )}
        </>
      )}
    </div>
  )
}

function LanguageScreen({ t, onPick, back }) {
  return (
    <div className="px-4 pb-24">
      <button onClick={back} className="mt-3 mb-4 inline-flex items-center gap-2 text-sm text-white/80">{t('back')}</button>
      <div className="text-2xl font-semibold mb-3">{t('languageTitle')}</div>
      <div className="grid grid-cols-1 gap-3">
        <button onClick={() => onPick('ru')} className="rounded-2xl bg-white text-black font-semibold py-3 px-4 text-left">{t('lang_ru')}</button>
        <button onClick={() => onPick('en')} className="rounded-2xl bg-white text-black font-semibold py-3 px-4 text-left">{t('lang_en')}</button>
        <button onClick={() => onPick('he')} className="rounded-2xl bg-white text-black font-semibold py-3 px-4 text-left">{t('lang_he')}</button>
        <button onClick={() => onPick('es')} className="rounded-2xl bg-white text-black font-semibold py-3 px-4 text-left">{t('lang_es')}</button>
      </div>
    </div>
  )
}
