import { createApp } from 'vue';
import { createPinia } from 'pinia';
import router from './router';
import App from './App.vue';
import './styles/tailwind.css';

// 开发模式下，每次启动清除登录状态（方便测试）
// 如果不需要这个功能，可以注释掉下面这行
if (import.meta.env.DEV) {
  localStorage.removeItem('isLoggedIn');
}

createApp(App)
  .use(createPinia())
  .use(router)
  .mount('#app');
