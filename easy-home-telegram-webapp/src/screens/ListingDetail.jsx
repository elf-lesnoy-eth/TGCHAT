import React, { useState } from 'react'

export default function ListingDetail({ item, onBack, t = (s) => s }) {
  const [index, setIndex] = useState(0)
  if (!item) return null

  const next = () => setIndex((i) => (i + 1) % item.images.length)
  const prev = () => setIndex((i) => (i - 1 + item.images.length) % item.images.length)

  return (
    <div>
      <button
        onClick={onBack}
        className="mt-3 mb-4 inline-flex items-center gap-2 text-sm text-white/80"
      >
        {t('back')}
      </button>

      <div className="space-y-4">
        <div className="relative">
          <img
            src={item.images[index]}
            alt={item.title}
            className="w-full h-60 object-cover rounded-xl"
          />
          <button
            onClick={prev}
            className="absolute inset-y-0 left-0 flex items-center px-2 text-2xl text-white/80"
          >
            ‹
          </button>
          <button
            onClick={next}
            className="absolute inset-y-0 right-0 flex items-center px-2 text-2xl text-white/80"
          >
            ›
          </button>
        </div>

        <div className="flex gap-2">
          {item.tags.map((tag, i) => (
            <span
              key={tag}
              className={`px-2 py-1 rounded-lg text-xs font-medium ${
                i === 0 ? 'bg-black/70' : 'bg-blue-600'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="text-xs text-white/70">{item.publishedAt}</div>
        <div className="text-xl font-semibold leading-tight">{item.title}</div>
        <div className="text-sm text-white/80">{item.address}</div>
        <div className="text-sm text-white/50">Продажа</div>
        <div className="text-2xl font-bold">{item.priceUSD} USD</div>

        <div>
          <h3 className="mt-4 text-lg font-semibold">Удобства</h3>
          <ul className="mt-1 list-disc list-inside text-sm text-white/80">
            {item.heating.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mt-4 text-lg font-semibold">Описание</h3>
          <div className="mt-1 text-sm text-white/80">{item.description}</div>
        </div>

        <button
          onClick={() => {}}
          className="mt-4 w-full rounded-xl bg-white text-black py-3 font-semibold"
        >
          Написать
        </button>
      </div>
    </div>
  )
}

// TODO: заменить LISTINGS на данные из БД/API.
// TODO: добавить фильтры (цена/район/кол-во комнат) после подключения БД.
// TODO: заменить «Написать» на deeplink TG-бота/чат.
