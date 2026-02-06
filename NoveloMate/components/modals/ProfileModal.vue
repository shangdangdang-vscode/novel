<template>
  <!-- 个人资料弹窗 -->
  <div v-if="show" class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
    <div class="bg-white rounded-xl w-full max-w-4xl max-h-[90vh] flex flex-col border border-blue-200 shadow-2xl">
      <!-- 头部 -->
      <div class="flex items-center justify-between p-6 border-b border-blue-100 flex-shrink-0">
        <h3 class="text-xl font-semibold text-gray-800">个人资料</h3>
        <button @click="$emit('close')" class="text-gray-400 hover:text-gray-600 cursor-pointer">
          <i class="fas fa-times"></i>
        </button>
      </div>
      <div class="flex flex-1 min-h-0">
        <!-- 左侧个人信息 -->
        <div class="w-1/3 p-6 border-r border-blue-100 overflow-y-auto flex-shrink-0 bg-blue-50/30">
          <!-- 头像和基本信息 -->
          <div class="text-center mb-6">
            <div class="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl text-white">
              <i v-if="!profileData.avatar" class="fas fa-user"></i>
              <img v-else :src="profileData.avatar" class="w-full h-full rounded-full object-cover" alt="Avatar">
            </div>
            <button class="text-sm text-blue-600 hover:text-blue-500 cursor-pointer mb-3">
              <i class="fas fa-camera mr-1"></i>
              更换头像
            </button>
            <h4 class="text-lg font-semibold text-gray-800 mb-1">{{ profileData.username }}</h4>
            <p class="text-sm text-gray-600 mb-3">{{ profileData.email }}</p>
            <p class="text-sm text-gray-700 leading-relaxed">{{ profileData.bio }}</p>
          </div>
          <!-- 统计信息 -->
          <div class="mb-6">
            <h5 class="text-sm font-medium text-gray-700 mb-3">创作统计</h5>
            <div class="grid grid-cols-2 gap-3">
              <div class="bg-white rounded-lg p-3 text-center border border-blue-100">
                <div class="text-lg font-semibold text-gray-800">{{ profileData.statistics.totalWorks }}</div>
                <div class="text-xs text-gray-600">作品数</div>
              </div>
              <div class="bg-white rounded-lg p-3 text-center border border-blue-100">
                <div class="text-lg font-semibold text-gray-800">{{ profileData.statistics.totalWords.toLocaleString() }}</div>
                <div class="text-xs text-gray-600">总字数</div>
              </div>
              <div class="bg-white rounded-lg p-3 text-center border border-blue-100">
                <div class="text-lg font-semibold text-gray-800">{{ profileData.statistics.followers }}</div>
                <div class="text-xs text-gray-600">关注者</div>
              </div>
              <div class="bg-white rounded-lg p-3 text-center border border-blue-100">
                <div class="text-lg font-semibold text-gray-800">{{ profileData.statistics.likes }}</div>
                <div class="text-xs text-gray-600">获赞数</div>
              </div>
            </div>
          </div>
          <!-- 成就徽章 -->
          <div class="mb-6">
            <h5 class="text-sm font-medium text-gray-700 mb-3">成就徽章</h5>
            <div class="space-y-2">
              <div v-for="achievement in profileData.achievements" :key="achievement.id"
                   class="flex items-center p-2 bg-white rounded-lg border border-blue-100">
                <div class="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center mr-3">
                  <i :class="achievement.icon" class="text-yellow-600 text-sm"></i>
                </div>
                <div class="flex-1">
                  <div class="text-sm font-medium text-gray-800">{{ achievement.name }}</div>
                  <div class="text-xs text-gray-600">{{ achievement.description }}</div>
                </div>
              </div>
            </div>
          </div>
          <!-- 加入信息 -->
          <div class="text-xs text-gray-500">
            <p class="mb-1">
              <i class="fas fa-calendar mr-2"></i>
              加入时间：{{ new Date(profileData.joinDate).toLocaleDateString() }}
            </p>
            <p v-if="profileData.location" class="mb-1">
              <i class="fas fa-map-marker-alt mr-2"></i>
              位置：{{ profileData.location }}
            </p>
            <p v-if="profileData.website">
              <i class="fas fa-link mr-2"></i>
              网站：<a :href="profileData.website" class="text-blue-600 hover:text-blue-500" target="_blank">{{ profileData.website }}</a>
            </p>
          </div>
        </div>
        <!-- 右侧编辑表单 -->
        <div class="flex-1 p-6 overflow-y-auto min-h-0">
          <div class="space-y-6">
            <!-- 基本信息编辑 -->
            <div>
              <h5 class="text-lg font-semibold text-gray-800 mb-4">基本信息</h5>
              <div class="space-y-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">用户名</label>
                  <input
                    v-model="profileData.username"
                    type="text"
                    class="w-full px-3 py-2 bg-white border border-blue-200 rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:border-blue-500 text-sm"
                  >
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">邮箱</label>
                  <input
                    v-model="profileData.email"
                    type="email"
                    class="w-full px-3 py-2 bg-white border border-blue-200 rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:border-blue-500 text-sm"
                  >
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">个人简介</label>
                  <textarea
                    v-model="profileData.bio"
                    rows="3"
                    class="w-full px-3 py-2 bg-white border border-blue-200 rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:border-blue-500 resize-none text-sm"
                    placeholder="介绍一下自己..."
                  ></textarea>
                </div>
                <div class="grid grid-cols-2 gap-4">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">所在地区</label>
                    <input
                      v-model="profileData.location"
                      type="text"
                      class="w-full px-3 py-2 bg-white border border-blue-200 rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:border-blue-500 text-sm"
                    >
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">个人网站</label>
                    <input
                      v-model="profileData.website"
                      type="url"
                      class="w-full px-3 py-2 bg-white border border-blue-200 rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:border-blue-500 text-sm"
                    >
                  </div>
                </div>
              </div>
            </div>
            <!-- 社交媒体 -->
            <div>
              <h5 class="text-lg font-semibold text-gray-800 mb-4">社交媒体</h5>
              <div class="space-y-3">
                <div class="flex items-center space-x-3">
                  <div class="w-8 text-center">
                    <i class="fab fa-twitter text-blue-400"></i>
                  </div>
                  <input
                    v-model="profileData.social.twitter"
                    type="text"
                    placeholder="Twitter 用户名"
                    class="flex-1 px-3 py-2 bg-white border border-blue-200 rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:border-blue-500 text-sm"
                  >
                </div>
                <div class="flex items-center space-x-3">
                  <div class="w-8 text-center">
                    <i class="fab fa-weibo text-red-400"></i>
                  </div>
                  <input
                    v-model="profileData.social.weibo"
                    type="text"
                    placeholder="微博 用户名"
                    class="flex-1 px-3 py-2 bg-white border border-blue-200 rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:border-blue-500 text-sm"
                  >
                </div>
                <div class="flex items-center space-x-3">
                  <div class="w-8 text-center">
                    <i class="fas fa-book text-green-400"></i>
                  </div>
                  <input
                    v-model="profileData.social.douban"
                    type="text"
                    placeholder="豆瓣 用户名"
                    class="flex-1 px-3 py-2 bg-white border border-blue-200 rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:border-blue-500 text-sm"
                  >
                </div>
              </div>
            </div>
            <!-- 偏好设置 -->
            <div>
              <h5 class="text-lg font-semibold text-gray-800 mb-4">偏好设置</h5>
              <div class="space-y-4">
                <div class="flex items-center justify-between">
                  <div>
                    <div class="text-sm font-medium text-gray-800">自动保存</div>
                    <div class="text-xs text-gray-600">自动保存创作内容</div>
                  </div>
                  <label class="relative inline-flex items-center cursor-pointer">
                    <input v-model="profileData.preferences.autoSave" type="checkbox" class="sr-only peer">
                    <div class="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
                <div class="space-y-3">
                  <div class="text-sm font-medium text-gray-800 mb-2">通知设置</div>
                  <div class="space-y-2">
                    <label class="flex items-center justify-between">
                      <span class="text-sm text-gray-700">新关注者通知</span>
                      <input v-model="profileData.preferences.notifications.newFollower" type="checkbox" class="w-4 h-4 text-blue-600 bg-transparent border-gray-400 rounded focus:ring-blue-500 focus:ring-2">
                    </label>
                    <label class="flex items-center justify-between">
                      <span class="text-sm text-gray-700">新评论通知</span>
                      <input v-model="profileData.preferences.notifications.newComment" type="checkbox" class="w-4 h-4 text-blue-600 bg-transparent border-gray-400 rounded focus:ring-blue-500 focus:ring-2">
                    </label>
                    <label class="flex items-center justify-between">
                      <span class="text-sm text-gray-700">系统更新通知</span>
                      <input v-model="profileData.preferences.notifications.systemUpdate" type="checkbox" class="w-4 h-4 text-blue-600 bg-transparent border-gray-400 rounded focus:ring-blue-500 focus:ring-2">
                    </label>
                  </div>
                </div>
              </div>
            </div>
            <!-- 账户安全 -->
            <div>
              <h5 class="text-lg font-semibold text-gray-800 mb-4">账户安全</h5>
              <div class="space-y-3">
                <button class="w-full flex items-center justify-between p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors cursor-pointer">
                  <div class="flex items-center">
                    <i class="fas fa-key text-blue-600 mr-3"></i>
                    <div class="text-left">
                      <div class="text-sm font-medium text-gray-800">修改密码</div>
                      <div class="text-xs text-gray-600">更新您的登录密码</div>
                    </div>
                  </div>
                  <i class="fas fa-chevron-right text-gray-400"></i>
                </button>
                <button class="w-full flex items-center justify-between p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors cursor-pointer">
                  <div class="flex items-center">
                    <i class="fas fa-shield-alt text-green-600 mr-3"></i>
                    <div class="text-left">
                      <div class="text-sm font-medium text-gray-800">两步验证</div>
                      <div class="text-xs text-gray-600">增强账户安全性</div>
                    </div>
                  </div>
                  <i class="fas fa-chevron-right text-gray-400"></i>
                </button>
                <button class="w-full flex items-center justify-between p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors cursor-pointer">
                  <div class="flex items-center">
                    <i class="fas fa-download text-blue-600 mr-3"></i>
                    <div class="text-left">
                      <div class="text-sm font-medium text-gray-800">数据导出</div>
                      <div class="text-xs text-gray-600">导出您的所有数据</div>
                    </div>
                  </div>
                  <i class="fas fa-chevron-right text-gray-400"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- 底部操作按钮 -->
      <div class="flex justify-between items-center p-6 border-t border-blue-100 bg-blue-50/30">
        <button class="px-4 py-2 text-sm text-red-600 hover:text-red-700 cursor-pointer">
          <i class="fas fa-trash mr-2"></i>
          删除账户
        </button>
        <div class="flex space-x-3">
          <button @click="$emit('close')" class="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors cursor-pointer !rounded-button whitespace-nowrap">
            取消
          </button>
          <button @click="saveProfile" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer !rounded-button whitespace-nowrap">
            保存更改
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

defineProps<{
  show: boolean;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
  (e: 'save', data: any): void;
}>();

const profileData = ref({
  username: '创作者',
  email: 'writer@example.com',
  bio: '热爱文学创作的小说家，专注于科幻和奇幻题材的作品创作。',
  avatar: '',
  joinDate: '2023-06-15',
  location: '上海',
  website: 'https://writer-blog.com',
  social: {
    twitter: '@writer2024',
    weibo: '@创作者小说',
    douban: 'writer_novels'
  },
  statistics: {
    totalWorks: 12,
    totalWords: 234567,
    followers: 1543,
    likes: 8923
  },
  achievements: [
    { id: 1, name: '新人作家', icon: 'fas fa-seedling', description: '发布第一部作品' },
    { id: 2, name: '高产作家', icon: 'fas fa-pen', description: '累计创作超过10万字' },
    { id: 3, name: '人气作家', icon: 'fas fa-heart', description: '获得1000+关注者' }
  ],
  preferences: {
    theme: 'light',
    language: 'zh-CN',
    autoSave: true,
    notifications: {
      newFollower: true,
      newComment: true,
      systemUpdate: false
    }
  }
});

const saveProfile = () => {
  console.log('保存个人资料:', profileData.value);
  emit('save', profileData.value);
  emit('close');
};
</script>
