<template>
  <nav class="bg-white/90 backdrop-blur-sm border-b border-blue-100 sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-6">
      <div class="flex items-center justify-between h-16">
        <div class="flex items-center space-x-8">
          <div class="flex items-center space-x-3">
            <AppIcon name="羽毛笔" size="xl" />
            <h1 class="text-xl font-bold text-gray-800">AI 小说创作助手</h1>
          </div>
          <div class="hidden md:flex items-center space-x-6">
            <button
              v-for="(nav, index) in store.navigation"
              :key="index"
              @click="store.activeTab = nav.key"
              :class="{
                'text-blue-600 border-b-2 border-blue-600': store.activeTab === nav.key,
                'text-gray-600 hover:text-gray-800': store.activeTab !== nav.key
              }"
              class="px-3 py-2 text-sm font-medium transition-colors cursor-pointer !rounded-button whitespace-nowrap"
            >
              <i :class="nav.icon" class="mr-2"></i>
              {{ nav.name }}
            </button>
          </div>
        </div>
        <div class="flex items-center space-x-4">
          <button class="p-2 text-gray-600 hover:text-gray-800 transition-colors cursor-pointer !rounded-button whitespace-nowrap">
            <i class="fas fa-bell"></i>
          </button>
          <div class="relative">
            <div @click.stop="store.showUserMenu = !store.showUserMenu" class="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-blue-700 transition-colors overflow-hidden">
              <AppIcon name="用户" size="sm" />
            </div>
            <div v-if="store.showUserMenu" class="absolute right-0 top-full mt-2 w-56 bg-white border border-blue-200 rounded-xl shadow-lg z-50 overflow-hidden">
              <div class="p-4 border-b border-blue-100">
                <div class="flex items-center space-x-3">
                  <div class="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                    <i class="fas fa-user text-white"></i>
                  </div>
                  <div>
                    <h4 class="text-sm font-semibold text-gray-800">创作者</h4>
                    <p class="text-xs text-gray-600">writer@example.com</p>
                  </div>
                </div>
              </div>
              <!-- 精简后的菜单，仅保留个人资料与退出登录 -->
              <div class="py-2">
                <button @click="store.openProfile" class="w-full flex items-center px-4 py-3 text-sm text-gray-700 hover:text-gray-900 hover:bg-blue-50 transition-colors">
                  <i class="fas fa-user-circle mr-3 w-4 text-center"></i>个人资料
                </button>
              </div>
              <div class="py-2 border-t border-blue-200">
                <button @click="store.logout" class="w-full flex items-center px-4 py-3 text-sm text-red-600 hover:text-red-700 hover:bg-red-50 transition-colors">
                  <i class="fas fa-sign-out-alt mr-3 w-4 text-center"></i>退出登录
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { useAppStore } from '../store/useAppStore';
import AppIcon from './base/AppIcon.vue';
const store = useAppStore();
</script>
