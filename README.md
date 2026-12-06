# TaskFlow

Канбан-трекер задач на **Vue 3**: доска с drag & drop, фильтры, детальная страница задачи с комментариями и историей изменений, страница статистики.

## Возможности

- Доска из трёх колонок (К выполнению / В работе / Готово), задачи перетаскиваются между колонками
- Создание и редактирование задач в модальном окне с валидацией
- Фильтры: поиск, приоритет, тег, исполнитель, «только просроченные», сортировка
- Детальная страница: смена статуса/приоритета/исполнителя, комментарии, история изменений
- Статистика: процент выполнения, распределение по статусам и приоритетам, нагрузка на исполнителей
- Исполнители загружаются из API ([JSONPlaceholder](https://jsonplaceholder.typicode.com/users))
- Данные сохраняются в `localStorage`, некорректные данные проверяются при чтении

## Стек

- Vue 3 (Composition API, `<script setup>`, `defineModel`)
- Pinia (setup stores)
- Vue Router (lazy-loaded routes, route props, meta)
- Vite

## Запуск

```bash
npm install
npm run dev      # dev-сервер
npm run build    # production-сборка
npm run preview  # просмотр сборки
```

## Структура

```
src/
├── api/            # HTTP-клиент и запросы к API
├── assets/         # глобальные стили
├── components/     # переиспользуемые компоненты (Base*, Task*)
├── composables/    # useLocalStorage, useAsync, useTaskFilters, useNotifications
├── constants/      # статусы, приоритеты, подписи
├── router/         # маршруты
├── stores/         # Pinia-сторы: tasks, users
├── utils/          # даты, валидация, type guards, история изменений, демо-данные
└── views/          # страницы
```

## Миграция на TypeScript

Проект написан на JavaScript и последовательно переводится на TypeScript в режиме `strict`.
План и чек-лист: [TS_MIGRATION.md](./TS_MIGRATION.md).
