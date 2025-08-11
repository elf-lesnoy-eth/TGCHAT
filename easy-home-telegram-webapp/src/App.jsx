import React, { useEffect, useMemo, useState } from 'react'
import RepairScreen from './screens/RepairScreen'
import ListingsPage from './screens/ListingsPage'
import ListingDetail from './screens/ListingDetail'
import { useNetIncome } from './hooks/useNetIncome'

const CONFIG = {
  appName: 'Easy Home',
  badgeIcon: '🚀',
  currency: '$',
  cards: [
    { id: 'repair', titleKey: 'repairCardTitle', gradient: 'bg-gradient-to-br from-amber-400/20 to-yellow-300/10' },
    { id: 'apartments_sale', titleKey: 'apartmentsSaleCardTitle', gradient: 'bg-gradient-to-br from-blue-500/20 to-cyan-400/10' },
  ],
}

const QUICK_IDS = ['stats','terms','contract']

const I18N = {
  ru: {
    stats: 'Статистика',
    terms: 'Условия',
    contract: 'Контракт',
    incomeTitle: 'Ваш чистый доход за год',
    repairCardTitle: 'Преврати пустую квартиру в прибыльный бизнес',
    apartmentsSaleCardTitle: 'Купить квартиру в Тбилиси',
    back: '← Назад',
    section: 'Раздел',
  },
  en: {
    stats: 'Stats',
    terms: 'Terms',
    contract: 'Contract',
    incomeTitle: 'Your net yearly income',
    repairCardTitle: 'Turn an empty apartment into a profitable business',
    apartmentsSaleCardTitle: 'Buy an apartment in Tbilisi',
    back: '← Back',
    section: 'Section',
  },
  he: {
    stats: 'סטטיסטיקה',
    terms: 'תנאים',
    contract: 'חוזה',
    incomeTitle: 'ההכנסה השנתית נטו שלך',
    repairCardTitle: 'הפוך דירה ריקה לעסק רווחי',
    apartmentsSaleCardTitle: 'לקנות דירה בטביליסי',
    back: '← חזרה',
    section: 'מדור',
  },
}

const tg = typeof window !== 'undefined' && window.Telegram ? window.Telegram.WebApp : null

export default function App() {
  const [route, setRoute] = useState('home')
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
      <div className="sticky top-0 z-10 flex items-center justify-between px-4 py-3 bg-[#0E0E10]/95 backdrop-blur">
        <div className="flex items-center gap-2">
          <span className="text-xl">{CONFIG.badgeIcon}</span>
          <div className="text-lg font-semibold">{CONFIG.appName}</div>
        </div>
        <div className="flex items-center gap-2 text-xl">
          <button onClick={() => setLang('ru')}>🇷🇺</button>
          <button onClick={() => setLang('en')}>🇬🇧</button>
          <button onClick={() => setLang('he')}>🇮🇱</button>
        </div>
      </div>

      {route === 'home' ? (
        <HomeScreen go={go} t={t} />
      ) : (
        <InnerScreen route={route} back={backHome} t={t} lang={lang} selectedListing={selectedListing} setSelectedListing={setSelectedListing} setRoute={setRoute} />
      )}
    </div>
  )
}

function HomeScreen({ go, t }) {
  const { value, loading } = useNetIncome()
  return (
    <div className="px-4 pb-24">
      {/* Блок дохода */}
      <div className="mt-4 rounded-2xl bg-white/5 border border-white/10 overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="text-[22px] font-semibold">{t('incomeTitle')}</div>
        </div>
        <div className="px-4 pb-3">
          <div className="text-5xl font-bold tracking-tight">
            {loading ? '—' : `${CONFIG.currency}${value.toLocaleString()}`}
          </div>
        </div>
      </div>

      {/* Быстрые кнопки */}
      <div className="mt-4 grid grid-cols-3 gap-3">
        {QUICK_IDS.map((id) => (
          <button
            key={id}
            onClick={go(id)}
            className="rounded-2xl bg-white/5 border border-white/10 py-5 text-center font-semibold"
          >
            {t(id)}
          </button>
        ))}
      </div>

      {/* Плашки с разделами */}
      <div className="grid grid-cols-2 gap-3 mt-6">
        {CONFIG.cards.map((c) => (
          <button
            key={c.id}
            onClick={go(c.id)}
            className={[
              'aspect-[1.1] rounded-xl p-3 flex items-center justify-center text-center shadow-md border border-white/5',
              c.gradient,
            ].join(' ')}
          >
            <div className="font-semibold leading-tight text-[13px]">{t(c.titleKey)}</div>
          </button>
        ))}
      </div>

      <div className="h-8" />
    </div>
  )
}

function InnerScreen({ route, back, t, lang, setRoute, selectedListing, setSelectedListing }) {
  const titles = useMemo(() => {
    const tmap = { stats: t('stats'), terms: t('terms'), contract: t('contract') }
    CONFIG.cards.forEach((c) => (tmap[c.id] = t(c.titleKey).replace(/\n/g, ' ')))
    return tmap
  }, [t])

  if (route === 'apartments_sale_detail') {
    return (
      <ListingDetail item={selectedListing} onBack={() => setRoute('apartments_sale')} />
    )
  }

  return (
    <div className="px-4 pb-24">
      <button onClick={back} className="mt-3 mb-4 inline-flex items-center gap-2 text-sm text-white/80">{t('back')}</button>

      <div className="text-2xl font-semibold mb-2">{titles[route] || t('section')}</div>
      {route === 'repair' ? (
        <RepairScreen lang={lang} />
      ) : route === 'apartments_sale' ? (
        <ListingsPage onOpen={(item) => { setSelectedListing(item); setRoute('apartments_sale_detail'); }} />
      ) : (
        <div className="text-white/70 mb-4">Здесь будет ваш контент. Напишите, что должно быть на этом экране.</div>
      )}
    </div>
  )
}
