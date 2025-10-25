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

## Сервер и данные
Для расчёта дохода сервер читает публичную таблицу Google Sheets в формате CSV.
Укажите ссылку на таблицу в переменной окружения `SHEETS_CSV_URL` и запустите API.

### Вариант на Node.js

```bash
SHEETS_CSV_URL="https://docs.google.com/spreadsheets/d/e/.../output=csv" npm run server
```

### Вариант на Python (Flask)

```bash
pip install -r requirements.txt
SHEETS_CSV_URL="https://docs.google.com/spreadsheets/d/e/.../output=csv" \
  python python_server.py
```

После запуска сумма по колонке `amount` будет доступна по маршруту `/api/net-income`.
