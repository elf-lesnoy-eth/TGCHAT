import React, { useState } from 'react';

export default function ListingDetail({ item, onBack }) {
  if (!item) return <div className="text-white/70">Объявление не найдено</div>;

  const [idx, setIdx] = useState(0);
  const images = item.images?.length ? item.images : ['https://placehold.co/800x500/png'];

  const prev = () => setIdx((i) => (i - 1 + images.length) % images.length);
  const next = () => setIdx((i) => (i + 1) % images.length);

  return (
    <div className="space-y-4">
      {/* Галерея */}
      <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-white/5">
        <img src={images[idx]} alt="" className="w-full h-64 object-cover" />
        {images.length > 1 && (
          <>
            <button onClick={prev} className="absolute left-2 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-black/60">‹</button>
            <button onClick={next} className="absolute right-2 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-black/60">›</button>
          </>
        )}
      </div>

      {/* Чипы */}
      <div className="flex gap-2">
        {item.tags?.map((t, i) => (
          <span key={i} className={`px-2.5 py-1 text-sm rounded-lg ${i === 1 ? 'bg-lime-400 text-black font-medium' : 'bg-black/70'}`}>{t}</span>
        ))}
      </div>

      {/* Основная информация */}
      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="text-white/60 text-sm">Дата публикации: {new Date(item.published_at).toLocaleDateString()}</div>
        <h1 className="text-2xl font-semibold mt-1">{item.title}</h1>
        <div className="text-white/80">{item.address}</div>
        <div className="text-white/50 mt-1">Продажа</div>
        <div className="mt-1 text-3xl font-bold">{Number(item.price_usd).toLocaleString()} USD</div>
      </div>

      {/* Удобства */}
      {item.heating?.length ? (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="text-lg font-semibold mb-2">Удобства</div>
          <ul className="list-disc pl-5 space-y-1 text-white/80">
            {item.heating.map((h, i) => <li key={i}>{h}</li>)}
          </ul>
        </div>
      ) : null}

      {/* Описание */}
      {item.description ? (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="text-lg font-semibold mb-2">Описание</div>
          <p className="text-white/80">{item.description}</p>
        </div>
      ) : null}

      <div className="flex gap-2">
        <button onClick={onBack} className="px-4 py-2 rounded-xl bg-white/10 border border-white/15">← Назад</button>
        <button className="px-4 py-2 rounded-xl bg-blue-500 text-white font-semibold">Написать</button>
      </div>
    </div>
  );
}
