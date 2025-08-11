import React from 'react';
import { useListings } from '@/hooks/useListings';

export default function ListingsPage({ onOpen }) {
  const { data, loading, err } = useListings();

  if (loading) return <div className="text-white/70">Загрузка объявлений…</div>;
  if (err) return <div className="text-red-400">Ошибка: {err.message}</div>;
  if (!data.length) return <div className="text-white/70">Объявлений пока нет.</div>;

  return (
    <div className="space-y-4">
      {/* панель фильтров — заглушка */}
      <div className="flex items-center gap-2">
        <button className="px-3 py-2 rounded-xl bg-white/5 border border-white/10">Фильтры</button>
      </div>

      {data.map(item => (
        <article key={item.id} className="rounded-2xl border border-white/10 bg-white/5 overflow-hidden">
          {/* Фото */}
          <div className="relative">
            <button onClick={() => onOpen(item)} className="block w-full">
              <img
                src={item.images?.[0] || 'https://placehold.co/800x500/png'}
                alt={item.title}
                className="w-full h-56 object-cover"
                loading="lazy"
              />
            </button>

            {/* бейджи */}
            <div className="absolute left-3 top-3 flex gap-2">
              {item.tags?.[0] && <span className="px-2.5 py-1 text-sm rounded-lg bg-black/70">{item.tags[0]}</span>}
              {item.tags?.[1] && <span className="px-2.5 py-1 text-sm rounded-lg bg-lime-400 text-black font-medium">{item.tags[1]}</span>}
            </div>
          </div>

          {/* Текстовый блок */}
          <div className="p-4">
            <div className="text-white/60 text-sm">Дата публикации: {new Date(item.published_at).toLocaleDateString()}</div>
            <h3 className="mt-1 text-xl font-semibold">{item.title}</h3>
            <div className="text-white/80">{item.address}</div>
            <div className="text-white/50 mt-1">Продажа</div>
            <div className="mt-1 text-2xl font-bold">{Number(item.price_usd).toLocaleString()} USD</div>

            <div className="mt-3 flex gap-2">
              <button onClick={() => onOpen(item)} className="px-4 py-2 rounded-xl bg-blue-500 text-white font-semibold">
                Написать
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
