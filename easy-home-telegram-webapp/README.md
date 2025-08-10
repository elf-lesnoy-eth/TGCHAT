# Easy Home — Telegram WebApp (Vite + React + Tailwind)

## Быстрый старт
```bash
npm i
npm run dev
```
Откроется `http://localhost:5173`

## Сборка
```bash
npm run build
npm run preview
```

## Развёртывание в Telegram
1. Залейте билд из `dist/` на ваш хостинг (https, без редиректов).
2. В BotFather задайте ссылку на Web App:
   - `/newapp` или через `/setdomain` и меню.
3. SDK Telegram уже подключён в `index.html` — `https://telegram.org/js/telegram-web-app.js`.
