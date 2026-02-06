import { createRouter, createWebHashHistory } from 'vue-router';
import type { RouteRecordRaw } from 'vue-router';

const AppPlaceholder = { template: '<div />' } as any;
const routes: RouteRecordRaw[] = [
  { path: '/login', name: 'login', component: () => import('../components/views/AuthView.vue') },
  { path: '/register', name: 'register', component: () => import('../components/views/AuthView.vue') },
  // 受保护的应用路由：其内容仍由 App.vue 内的 activeTab 决定
  { path: '/', name: 'home', component: AppPlaceholder, meta: { requiresAuth: true } },
  { path: '/app', name: 'app', component: AppPlaceholder, meta: { requiresAuth: true } },
  { path: '/:pathMatch(.*)*', redirect: '/' }
];

const router = createRouter({
  history: createWebHashHistory(),
  routes
});

router.beforeEach((to, _from, next) => {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  if (to.meta.requiresAuth && !isLoggedIn) {
    return next({ name: 'login' });
  }
  if ((to.name === 'login' || to.name === 'register') && isLoggedIn) {
    return next({ path: '/' });
  }
  next();
});

export default router;
