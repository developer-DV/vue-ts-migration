# TaskFlow

Канбан-трекер задач на **Vue 3 + TypeScript**: доска с drag & drop, фильтры, детальная страница задачи с комментариями и историей изменений, страница статистики.

## Возможности

- Доска из трёх колонок (К выполнению / В работе / Готово), задачи перетаскиваются между колонками
- Создание и редактирование задач в модальном окне с валидацией
- Фильтры: поиск, приоритет, тег, исполнитель, «только просроченные», сортировка
- Детальная страница: смена статуса/приоритета/исполнителя, комментарии, история изменений
- Статистика: процент выполнения, распределение по статусам и приоритетам, нагрузка на исполнителей
- Исполнители загружаются из API ([JSONPlaceholder](https://jsonplaceholder.typicode.com/users))
- Данные сохраняются в `localStorage`, некорректные данные проверяются при чтении

## Стек

- TypeScript (`strict`, `noUncheckedIndexedAccess`, `verbatimModuleSyntax`, `erasableSyntaxOnly`)
- Vue 3 (Composition API, `<script setup lang="ts">`, `defineModel`, generic-компоненты)
- Pinia (setup stores)
- Vue Router (lazy-loaded routes, route props, meta, типизированные маршруты)
- Zod (схемы данных, проверка `localStorage`)
- Vite, vue-tsc

## Запуск

```bash
npm install
npm run dev         # dev-сервер
npm run build       # проверка типов + production-сборка
npm run type-check  # только проверка типов (vue-tsc)
npm run preview     # просмотр сборки
```

## Структура

```
src/
├── api/            # HTTP-клиент и запросы к API
├── assets/         # глобальные стили
├── components/     # переиспользуемые компоненты (Base*, Task*)
├── composables/    # useLocalStorage, useAsync, useTaskFilters, useNotifications
├── constants/      # статусы, приоритеты, подписи
├── router/         # маршруты и типизированная карта маршрутов
├── schemas/        # Zod-схемы задачи
├── stores/         # Pinia-сторы: tasks, users
├── types/          # доменные типы: Task, User, HistoryEntry, ...
├── utils/          # даты, валидация, type guards, история изменений, демо-данные
└── views/          # страницы
```

## Миграция на TypeScript

Проект был написан на JavaScript и переведён на TypeScript в режиме `strict`. Переводил по одному модулю, снизу вверх: типы → utils → api → composables → stores → router → компоненты → страницы. После каждого шага `vue-tsc` проходил без ошибок, а приложение работало как раньше.
План и чек-лист: [TS_MIGRATION.md](./TS_MIGRATION.md).

### Что было сделано при миграции

- **Окружение.** Подключены `typescript`, `vue-tsc` и `@vue/tsconfig`. На время перехода включён `allowJs`, настроен алиас `@/*`. `npm run build` сначала проверяет типы, а потом собирает проект.
- **Доменная модель.**
  - Типы `Task`, `HistoryEntry` и `TaskComment` выводятся из Zod-схемы через `z.infer`, поэтому схема и типы не расходятся.
  - `HistoryEntry` — discriminated union по полю `type`.
  - Даты — branded types `ISODate` и `ISODateTime`.
  - `TaskStatus`, `TaskPriority` и `SortKey` выводятся из констант `as const`.
- **Константы.** Словари подписей и весов проверяются через `satisfies Record<TaskStatus, string>`. Если добавить новый статус, компилятор покажет все места, которые нужно дополнить.
- **Данные извне.**
  - Результат `JSON.parse` из `localStorage` имеет тип `unknown` и проверяется type guard'ом на основе Zod (`isTaskList`). Повреждённые данные заменяются демо-данными, и приложение не падает.
  - HTTP-клиент стал generic (`request<T>`), а ошибки запросов описывает класс `HttpError`.
- **Composables.** `useLocalStorage<T>` и `useAsync<TArgs, TResult>` — generic-функции, типы выводятся из аргументов. В `catch` ошибка сужается из `unknown` через `instanceof Error`.
- **Pinia.** Сторы полагаются на вывод типов, а параметры экшенов описаны через `TaskDraft` и `TaskPatch` (`Pick` / `Partial` от `Task`).
- **Компоненты.**
  - `defineProps`, `defineEmits` и `defineModel` описаны типами.
  - `BaseSelect` — generic-компонент (`generic="TValue"`): `v-model` сохраняет тип значения (`TaskPriority`, `number | null` и т. д.).
  - Обработчики DOM-событий типизированы (`DragEvent`, `KeyboardEvent`).
- **Роутер.**
  - Мета-поля описаны через расширение `RouteMeta`.
  - Включены типизированные маршруты (`RouteNamedMap` + `TypesConfig`): компилятор проверяет имена и параметры в `router.push({ name: 'task', params: { id } })`, а `useRoute('task').params.id` имеет тип `string`.
- **Качество.** В коде нет `any`, а каждое утверждение типа `as` оправдано. Из-за `noUncheckedIndexedAccess` доступ по индексу обрабатывается явно.
