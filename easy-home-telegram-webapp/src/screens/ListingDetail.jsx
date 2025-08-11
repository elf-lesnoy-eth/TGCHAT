import React, { useState } from 'react'

export default function ListingDetail({ item, onBack }) {
  const [index, setIndex] = useState(0)
  if (!item) return null

  const prev = () => setIndex((index - 1 + item.images.length) % item.images.length)
  const next = () => setIndex((index + 1) % item.images.length)

  return (
    <div className="px-4 pb-24">
      <button
        onClick={onBack}
        className="mt-3 mb-4 inline-flex items-center gap-2 text-sm text-white/80"
      >
        ← Назад
      </button>

      <div className="relative mb-4">
        <img
          src={item.images[index]}
          alt={item.title}
          className="w-full h-48 object-cover rounded-xl"
        />
        <div className="absolute inset-0 flex items-center justify-between px-2">
          <button
            onClick={prev}
            className="bg-black/40 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm"
          >
            ‹
          </button>
          <button
            onClick={next}
            className="bg-black/40 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm"
          >
            ›
          </button>
        </div>
      </div>

      <div className="flex gap-1 mb-2">
        {item.tags.map((tag, i) => (
          <span
            key={i}
            className={`px-2 py-1 text-xs rounded-full ${
              i === 0 ? 'bg-black/70 text-white' : 'bg-blue-500 text-black'
            }`}
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="text-xs text-white/60 mb-1">{item.publishedAt}</div>
      <div className="font-semibold text-lg">{item.title}</div>
      <div className="text-sm">{item.address}</div>
      <div className="text-xs text-white/50 mt-1">Продажа</div>
      <div className="text-xl font-bold mt-1 mb-4">{item.priceUSD} USD</div>

      <div className="mb-4">
        <h3 className="font-semibold mb-1">Удобства</h3>
        <ul className="list-disc list-inside text-sm text-white/90">
          {item.heating.map((h, i) => (
            <li key={i}>{h}</li>
          ))}
        </ul>
      </div>

      <div className="mb-6">
        <h3 className="font-semibold mb-1">Описание</h3>
        <div className="text-sm text-white/90">{item.description}</div>
      </div>

      <button
        onClick={() => {}}
        className="w-full rounded-xl bg-white text-black py-3 font-semibold"
      >
        Написать
      </button>
    </div>
  )
}

// TODO: заменить LISTINGS на данные из БД/API.
// TODO: добавить фильтры (цена/район/кол-во комнат) после подключения БД.
// TODO: заменить «Написать» на deeplink TG-бота/чат.
