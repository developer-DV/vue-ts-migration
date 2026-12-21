import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import BoardView from '@/views/BoardView.vue'

declare module 'vue-router' {
  interface RouteMeta {
    title?: string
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
