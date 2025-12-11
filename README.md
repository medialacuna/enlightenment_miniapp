# HEARTWINS · Telegram Mini App

Мини-приложение для Telegram WebApp:

- Без регистрации по почте.
- Авторизация и контекст — через Telegram (window.Telegram.WebApp).
- Все данные (очки осознанности, выбранная чакра) хранятся локально в `localStorage`.
- Визуальный стиль — HEARTWINS point cloud (двойное сердце, поток частиц на фоне).

## Структура

- `backend/` — простой Node.js + Express сервер, который отдаёт статику (frontend).
- `frontend/` — один экран:
  - Чакровый поток (кнопки чакр, звук по частотам, сутры).
  - Дыхательная медитация 8–2–8 с микрофонным индикатором и начислением HW points.
  - Полноэкранная канвас-анимация HEARTWINS (двойное сердце, поток частиц).

## Локальный запуск

```bash
cd backend
npm install
npm start
```

Откройте `http://localhost:5000` в браузере.

## Деплой на Render

1. Залейте этот проект в GitHub.
2. Создайте **Web Service** на Render, выберите репозиторий.
3. Root Directory: `backend`
4. Build Command: `npm install`
5. Start Command: `npm start`

Полученный URL можно указать в настройках Telegram Bot как WebApp URL.
