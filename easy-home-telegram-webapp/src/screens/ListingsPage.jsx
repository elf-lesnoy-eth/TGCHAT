import React from 'react'
import { LISTINGS } from '../mock/listings'

export default function ListingsPage({ onOpen }) {
  return (
    <div>
      <div className="mt-3">
        <button
          onClick={() => {}}
          className="rounded-xl bg-white/5 border border-white/10 px-4 py-2 text-sm font-medium"
        >
          Фильтры
        </button>
      </div>

      <div className="mt-4 space-y-4">
        {LISTINGS.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl overflow-hidden border border-white/10 bg-white/5"
          >
            <div className="relative">
              <img
                src={item.images[0]}
                alt={item.title}
                className="w-full h-40 object-cover cursor-pointer"
                onClick={() => onOpen(item)}
              />
              <div className="absolute inset-0 flex items-center justify-between px-2">
                <button className="bg-black/40 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm">
                  ‹
                </button>
                <button className="bg-black/40 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm">
                  ›
                </button>
              </div>
              <div className="absolute top-2 left-2 flex gap-1">
                {item.tags.slice(0, 2).map((tag, i) => (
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
            </div>
            <div className="p-3 space-y-1">
              <div className="text-xs text-white/60">{item.publishedAt}</div>
              <div className="font-semibold">{item.title}</div>
              <div className="text-sm">{item.address}</div>
              <div className="text-xs text-white/50">Продажа</div>
              <div className="text-lg font-bold">{item.priceUSD} USD</div>
              <button
                onClick={() => {}}
                className="mt-2 w-full rounded-lg bg-white text-black py-2 text-sm font-semibold"
              >
                Написать
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// TODO: заменить LISTINGS на данные из БД/API.
// TODO: добавить фильтры (цена/район/кол-во комнат) после подключения БД.
// TODO: заменить «Написать» на deeplink TG-бота/чат.
