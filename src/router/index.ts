import { createRouter, createWebHistory, type RouteRecordInfo, type RouteRecordRaw } from 'vue-router'
import BoardView from '@/views/BoardView.vue'
import type { Task } from '@/types'

type NoParams = Record<never, never>

// Карта не связана с массивом routes: при переименовании маршрута обнови оба места
interface RouteNamedMap {
  board: RouteRecordInfo<'board', '/', NoParams, NoParams>
  task: RouteRecordInfo<'task', '/tasks/:id', { id: Task['id'] }, { id: string }>
  stats: RouteRecordInfo<'stats', '/stats', NoParams, NoParams>
  // `*` в конце делает параметр повторяемым (0 и более сегментов): в URL это массив
  'not-found': RouteRecordInfo<
    'not-found',
    '/:pathMatch(.*)*',
    { pathMatch?: string[] },
    { pathMatch: string[] }
  >
}

declare module 'vue-router' {
  interface RouteMeta {
    title?: string
  }

  interface TypesConfig {
    RouteNamedMap: RouteNamedMap
  }
}

const routes = [
  {
    path: '/',
    name: 'board',
    component: BoardView,
    meta: { title: 'Доска' },
  },
  {
    path: '/tasks/:id',
    name: 'task',
    component: () => import('@/views/TaskDetailsView.vue'),
    props: true,
    meta: { title: 'Задача' },
  },
  {
    path: '/stats',
    name: 'stats',
    component: () => import('@/views/StatsView.vue'),
    meta: { title: 'Статистика' },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
    meta: { title: 'Страница не найдена' },
  },
] satisfies RouteRecordRaw[]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})

router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} · TaskFlow` : 'TaskFlow'
})

export default router

interface RouteNamedMap {
  board: RouteRecordInfo<
    "board",
    "/",
    Record<never, never>,
    Record<never, never>
  >
  "task": RouteRecordInfo<
    "task",
    "/tasks/:id",
    {
      id: Task["id"]
    },
    {
      id: string
    }
  >
  "stats": RouteRecordInfo<
    "stats",
    "/stats",
    Record<never, never>,
    Record<never, never>
  >
  "not-found": RouteRecordInfo<
    "not-found",
    "/:pathMatch(.*)*"
  >
}

declare module 'vue-router' {
  interface TypesConfig {
    RouteNamedMap: RouteNamedMap
  }
}
