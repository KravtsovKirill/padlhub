# Расписание первых тренировок по паделу

Пользователь выбирает день, город, клуб и уровень, после чего может открыть подробности подходящего слота. Оплата и запись не входят в реализованный сценарий.

## Возможности

- расписание на ближайшие семь дней;
- количество доступных слотов для каждой даты;
- фильтры по городу, клубу и уровню;
- карточки со временем, площадкой, тренером и свободными местами;
- подробности тренировки в модальном окне;
- загрузка данных из MongoDB через REST API;
- состояния загрузки, ошибки, пустого результата и повторного запроса;
- адаптивная вёрстка и доступная клавиатурная навигация.

## Стек

### Frontend

- React 19;
- TypeScript;
- Vite;
- CSS Modules.

### Backend

- NestJS 11;
- MongoDB и Mongoose;
- REST API;
- валидация query-параметров.


## Архитектура

```text
Браузер
        │
        ▼
React-приложение
        │  GET /api/trainings
        ▼
NestJS REST API
        │
        ▼
MongoDB
```

При первом запуске API заполняет пустую коллекцию `trainings` расписанием на ближайшие семь дней. Повторный запуск не создаёт дубликаты.

## Локальная разработка

Требуются Node.js 22.13+ и запущенная MongoDB.

Установите зависимости:

```bash
npm ci
npm --prefix server ci
```

При необходимости создайте `server/.env` на основе `server/.env.example`:

```env
PORT=3001
MONGODB_URI=mongodb://localhost:27017/padel_schedule
FRONTEND_ORIGIN=http://localhost:5173
```

Запустите backend и frontend в разных терминалах:

```bash
npm run api:dev
```

```bash
npm run dev
```

Vite проксирует запросы `/api` на `http://localhost:3001`.

## REST API

### Получить тренировки

```http
GET /api/trainings
```

Поддерживаются необязательные query-параметры:

| Параметр | Пример | Назначение |
| --- | --- | --- |
| `from` | `2026-07-27` | начало диапазона дат |
| `to` | `2026-08-02` | конец диапазона дат |
| `city` | `Москва` | город |
| `club` | `Лужники Padel` | клуб |
| `level` | `С нуля` | уровень |

Пример:

```http
GET /api/trainings?from=2026-07-27&to=2026-08-02&city=Москва
```

### Проверить API

```http
GET /api/health
```

## Команды

```bash
npm run dev        # frontend в режиме разработки
npm run api:dev    # backend в режиме разработки
npm run build      # production-сборка frontend
npm run api:build  # production-сборка backend
npm run preview    # просмотр собранного frontend
npm run lint       # статический анализ frontend и backend
npm test           # сборка обеих частей и автоматические проверки
```

## Публикация frontend на Netlify

Файл `netlify.toml` уже содержит:

```text
Build command: npm run build
Publish directory: dist
Node.js: 22.13.0
```

Netlify размещает только frontend. NestJS API и MongoDB нужно разместить отдельно, после чего добавить в настройках Netlify переменную:

```env
VITE_API_URL=https://api.example.com/api
```

Без доступного API frontend корректно покажет состояние ошибки и кнопку повторного запроса.

## Публикация backend

Backend запускается как обычное Node.js-приложение из каталога `server`:

```text
Build command: npm ci && npm run build
Start command: npm start
```

Для опубликованного API необходимо задать:

```env
PORT=3001
MONGODB_URI=mongodb+srv://...
FRONTEND_ORIGIN=https://your-site.netlify.app
```

В `MONGODB_URI` передаётся строка подключения к MongoDB Atlas или другому доступному экземпляру MongoDB. После публикации адрес API нужно указать в `VITE_API_URL` на Netlify.

## Структура

```text
src/                     React-приложение
  api/                   REST-клиент
  lib/                   работа с датами
  types/                 общие frontend-типы
server/                  NestJS API
  src/trainings/         схема, seed, controller и service
netlify.toml             настройки frontend-деплоя
tests/                   автоматические проверки сборки и API
```
