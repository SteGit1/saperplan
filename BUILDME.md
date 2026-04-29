# SAPER: сборка и запуск проекта

## Требования

- Node.js 20.19.0 или новее
- npm 10.0.0 или новее
- Современный браузер: Chrome, Edge, Firefox или Safari

## Установка зависимостей

```bash
npm install
```

## Запуск в режиме разработки

```bash
npm run dev
```

После запуска Vite откроет локальный адрес вида:

```text
http://127.0.0.1:5173/
```

Основные маршруты для проверки:

```text
/auth/login
/app/dashboard
/app/schedule
/app/dictionaries
/app/workload
/app/constraints
/app/substitutions
/app/users
```

На странице входа доступен demo-блок быстрого входа под разными ролями.

## Production-сборка

```bash
npm run build
```

Команда выполняет проверку TypeScript через `vue-tsc` и собирает приложение Vite в каталог `dist/`.

## Локальный просмотр production-сборки

```bash
npm run preview
```

## Примечания

- Backend не требуется: все данные берутся из mock-сервисов в `src/services/api`.
- Основной контракт данных описан в `src/types/domain.ts` и `src/types/api.ts`.
- Сгенерированные каталоги `node_modules/` и `dist/` не должны попадать в git.
