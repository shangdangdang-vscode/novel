<template>
  <!-- 登录注册界面 -->
  <div v-if="!isLoggedIn" class="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-white flex items-center justify-center p-4">
    <div class="w-full max-w-md">
      <!-- Logo 和标题 -->
      <div class="text-center mb-8">
        <div class="flex items-center justify-center space-x-3 mb-4">
          <img src="../../img/yumaobi.png" alt="Logo" class="h-10 w-10 object-contain" />
          <h1 class="text-3xl font-bold text-gray-800">AI 小说创作助手</h1>
        </div>
        <p class="text-gray-600">释放您的创作潜能，开启文学之旅</p>
      </div>

      <div class="bg-white/90 backdrop-blur-sm rounded-2xl p-8 border border-blue-100 shadow-xl">
        <div class="flex mb-6 bg-blue-50 rounded-lg p-1">
          <button @click="authMode = 'login'"
                  :class="{ 'bg-blue-600 text-white': authMode === 'login', 'text-gray-600': authMode !== 'login' }"
                  class="flex-1 py-2 px-4 rounded-md transition-colors cursor-pointer !rounded-button whitespace-nowrap text-sm font-medium">
            登录
          </button>
          <button @click="authMode = 'register'"
                  :class="{ 'bg-blue-600 text-white': authMode === 'register', 'text-gray-600': authMode !== 'register' }"
                  class="flex-1 py-2 px-4 rounded-md transition-colors cursor-pointer !rounded-button whitespace-nowrap text-sm font-medium">
            注册
          </button>
        </div>

        <!-- 登录表单 -->
        <form v-if="authMode === 'login'" @submit.prevent="handleLogin" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">邮箱或用户名</label>
            <div class="relative">
              <input v-model="loginForm.email" type="text" required
                     class="w-full px-4 py-3 pl-10 bg-white border border-blue-200 rounded-lg text-gray-700 placeholder-gray-500 focus:outline-none focus:border-blue-500 text-sm"
                     placeholder="输入您的邮箱或用户名">
              <img src="../../img/youxiang.png" alt="邮箱" class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 object-contain opacity-70" />
            </div>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">密码</label>
            <div class="relative">
              <input v-model="loginForm.password" :type="showPassword ? 'text' : 'password'" required
                     class="w-full px-4 py-3 pl-10 pr-10 bg-white border border-blue-200 rounded-lg text-gray-700 placeholder-gray-500 focus:outline-none focus:border-blue-500 text-sm"
                     placeholder="输入您的密码">
              <img src="../../img/mima.png" alt="密码" class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 object-contain opacity-70" />
              <button type="button" @click="showPassword = !showPassword"
                      class="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 cursor-pointer">
                <i :class="showPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
              </button>
            </div>
          </div>
          <div class="flex items-center justify-between text-sm">
            <label class="flex items-center cursor-pointer">
              <input v-model="loginForm.remember" type="checkbox" class="w-4 h-4 text-blue-600 bg-transparent border-gray-400 rounded focus:ring-blue-500 focus:ring-2 mr-2">
              <span class="text-gray-600">记住我</span>
            </label>
            <a href="#" class="text-blue-600 hover:text-blue-500 cursor-pointer">忘记密码？</a>
          </div>
          <button type="submit" :disabled="loggingIn"
                  class="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg transition-colors cursor-pointer !rounded-button whitespace-nowrap font-medium disabled:opacity-50 disabled:cursor-not-allowed">
            <span v-if="loggingIn"><i class="fas fa-spinner fa-spin mr-2"></i> 登录中...</span>
            <span v-else><i class="fas fa-sign-in-alt mr-2"></i> 立即登录</span>
          </button>
        </form>

        <!-- 注册表单 -->
        <form v-if="authMode === 'register'" @submit.prevent="handleRegister" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">用户名</label>
            <div class="relative">
              <input v-model="registerForm.username" type="text" required
                     class="w-full px-4 py-3 pl-10 bg-white border border-blue-200 rounded-lg text-gray-700 placeholder-gray-500 focus:outline-none focus:border-blue-500 text-sm"
                     placeholder="设置您的用户名">
              <img src="../../img/yonghu_hui.png" alt="用户" class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 object-contain opacity-70" />
            </div>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">邮箱</label>
            <div class="relative">
              <input v-model="registerForm.email" type="email" required
                     class="w-full px-4 py-3 pl-10 bg-white border border-blue-200 rounded-lg text-gray-700 placeholder-gray-500 focus:outline-none focus:border-blue-500 text-sm"
                     placeholder="输入您的邮箱地址">
              <img src="../../img/youxiang.png" alt="邮箱" class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 object-contain opacity-70" />
            </div>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">密码</label>
            <div class="relative">
              <input v-model="registerForm.password" :type="showPassword ? 'text' : 'password'" required minlength="6"
                     class="w-full px-4 py-3 pl-10 pr-10 bg-white border border-blue-200 rounded-lg text-gray-700 placeholder-gray-500 focus:outline-none focus:border-blue-500 text-sm"
                     placeholder="设置登录密码（至少6位）">
              <img src="../../img/mima.png" alt="密码" class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 object-contain opacity-70" />
              <button type="button" @click="showPassword = !showPassword"
                      class="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 cursor-pointer">
                <i :class="showPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
              </button>
            </div>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">确认密码</label>
            <div class="relative">
              <input v-model="registerForm.confirmPassword" :type="showPassword ? 'text' : 'password'" required
                     class="w-full px-4 py-3 pl-10 bg-white border border-blue-200 rounded-lg text-gray-700 placeholder-gray-500 focus:outline-none focus:border-blue-500 text-sm"
                     placeholder="再次输入密码确认">
              <img src="../../img/mima.png" alt="密码" class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 object-contain opacity-70" />
            </div>
            <div v-if="registerForm.password && registerForm.confirmPassword && registerForm.password !== registerForm.confirmPassword"
                 class="text-red-500 text-xs mt-1">
              密码不一致，请重新输入
            </div>
          </div>
          <div class="text-sm">
            <label class="flex items-start cursor-pointer">
              <input v-model="registerForm.agree" type="checkbox" required
                     class="w-4 h-4 text-blue-600 bg-transparent border-gray-400 rounded focus:ring-blue-500 focus:ring-2 mr-2 mt-0.5">
              <span class="text-gray-600">
                我已阅读并同意
                <a href="#" class="text-blue-600 hover:text-blue-500">用户协议</a>
                和
                <a href="#" class="text-blue-600 hover:text-blue-500">隐私政策</a>
              </span>
            </label>
          </div>
          <button type="submit" :disabled="registering || !isRegisterFormValid"
                  class="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg transition-colors cursor-pointer !rounded-button whitespace-nowrap font-medium disabled:opacity-50 disabled:cursor-not-allowed">
            <span v-if="registering"><i class="fas fa-spinner fa-spin mr-2"></i> 注册中...</span>
            <span v-else><i class="fas fa-user-plus mr-2"></i> 创建账户</span>
          </button>
        </form>

        <!-- 访客模式 -->
        <div class="mt-6 text-center">
          <button @click="handleGuestLogin" class="text-blue-600 hover:text-blue-500 text-sm cursor-pointer">
            <i class="fas fa-eye mr-1"></i> 访客体验模式
          </button>
        </div>
      </div>

      <!-- 功能特色展示 -->
      <div class="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
        <div class="bg-white/80 rounded-lg p-4 border border-blue-100">
          <img src="../../img/huabi_lan.png" alt="AI 智能创作" class="w-8 h-8 mx-auto mb-2 object-contain" />
          <h3 class="text-sm font-medium text-gray-800 mb-1">AI 智能创作</h3>
          <p class="text-xs text-gray-600">AI 辅助灵感生成和内容创作</p>
        </div>
        <div class="bg-white/80 rounded-lg p-4 border border-blue-100">
          <img src="../../img/jueseguanxitu.png" alt="角色关系图" class="w-8 h-8 mx-auto mb-2 object-contain" />
          <h3 class="text-sm font-medium text-gray-800 mb-1">角色关系图</h3>
          <p class="text-xs text-gray-600">可视化角色关系和剧情脉络</p>
        </div>
        <div class="bg-white/80 rounded-lg p-4 border border-blue-100">
          <img src="../../img/yunduan.png" alt="云端同步" class="w-8 h-8 mx-auto mb-2 object-contain" />
          <h3 class="text-sm font-medium text-gray-800 mb-1">云端同步</h3>
          <p class="text-xs text-gray-600">多设备实时同步，随时创作</p>
        </div>
      </div>
    </div>
  </div>

  <!-- 登录后占位（将立即跳转到 /inspiration） -->
  <div v-else class="min-h-screen flex items-center justify-center text-slate-600">
    已登录，正在进入应用...
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const emit = defineEmits<{ (e: 'logged-in'): void }>();

// 登录注册相关状态
const isLoggedIn = ref(false);
const authMode = ref<'login' | 'register'>('login');
const showPassword = ref(false);
const loggingIn = ref(false);
const registering = ref(false);

// 登录表单数据
const loginForm = ref({
  email: '',
  password: '',
  remember: false
});

// 注册表单数据
const registerForm = ref({
  username: '',
  email: '',
  password: '',
  confirmPassword: '',
  agree: false
});

// 注册表单验证
const isRegisterFormValid = computed(() => {
  return registerForm.value.username.trim() &&
    registerForm.value.email.trim() &&
    registerForm.value.password.length >= 6 &&
    registerForm.value.password === registerForm.value.confirmPassword &&
    registerForm.value.agree;
});

// 登录/注册行为：成功后跳转主页并设置登录状态
const handleLogin = () => {
  if (!loginForm.value.email || !loginForm.value.password) return;
  loggingIn.value = true;
  setTimeout(() => {
    isLoggedIn.value = true;
    loggingIn.value = false;
    // 设置 localStorage 登录状态
    localStorage.setItem('isLoggedIn', 'true');
    emit('logged-in');
    router.push('/'); // 跳转主页
  }, 1000);
};

const handleRegister = () => {
  if (!isRegisterFormValid.value) return;
  registering.value = true;
  setTimeout(() => {
    authMode.value = 'login';
    loginForm.value.email = registerForm.value.email;
    registering.value = false;
  }, 1200);
};

const handleGuestLogin = () => {
  isLoggedIn.value = true;
  // 设置 localStorage 登录状态
  localStorage.setItem('isLoggedIn', 'true');
  emit('logged-in');
  router.push('/'); // 跳转主页
};
</script>
