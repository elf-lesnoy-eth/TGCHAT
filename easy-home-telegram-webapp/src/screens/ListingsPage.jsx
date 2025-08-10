import React from 'react'
import { LISTINGS } from '../mock/listings'

export default function ListingsPage({ onOpen }) {
  return (
    <div>
      <button
        onClick={() => {}}
        className="w-full rounded-xl bg-white/5 border border-white/10 py-2 text-sm font-semibold"
      >
        Фильтры
      </button>

      <div className="mt-4 space-y-4">
        {LISTINGS.map((item) => (
          <ListingCard key={item.id} item={item} onOpen={onOpen} />
        ))}
      </div>
    </div>
  )
}

function ListingCard({ item, onOpen }) {
  return (
    <div className="rounded-2xl overflow-hidden bg-white/5 border border-white/10 p-3">
      <div className="relative">
        <img
          src={item.images[0]}
          alt={item.title}
          className="w-full h-48 object-cover rounded-xl cursor-pointer"
          onClick={() => onOpen(item)}
        />
        <div className="absolute inset-y-0 left-0 flex items-center px-2 text-2xl text-white/80">
          ‹
        </div>
        <div className="absolute inset-y-0 right-0 flex items-center px-2 text-2xl text-white/80">
          ›
        </div>
        <div className="absolute top-2 left-2 flex gap-2">
          {item.tags.slice(0, 2).map((tag, i) => (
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
      </div>
      <div className="mt-2 text-xs text-white/70">{item.publishedAt}</div>
      <div className="text-lg font-semibold leading-tight">{item.title}</div>
      <div className="text-sm text-white/80">{item.address}</div>
      <div className="text-sm text-white/50">Продажа</div>
      <div className="mt-1 text-xl font-bold">{item.priceUSD} USD</div>
      <button
        onClick={() => {}}
        className="mt-3 w-full rounded-xl bg-white text-black py-2 font-semibold"
      >
        Написать
      </button>
    </div>
  )
}

// TODO: заменить LISTINGS на данные из БД/API.
// TODO: добавить фильтры (цена/район/кол-во комнат) после подключения БД.
// TODO: заменить «Написать» на deeplink TG-бота/чат.
