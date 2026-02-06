<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-white">
    <!-- 顶部导航栏（仅在非鉴权路由显示） -->
    <TopNav v-if="!isAuthRoute" />

    <!-- 鉴权路由：仅显示路由页面 -->
    <div v-if="isAuthRoute" class="p-6">
      <router-view />
    </div>

    <!-- 主内容区域（非鉴权路由） -->
    <div v-else class="flex" @click="store.showUserMenu = false">
      <!-- 侧边栏 -->
      <Sidebar />

      <!-- 主内容 -->
      <main class="flex-1 p-6">
        <!-- 视图切换：与原 activeTab 一致 -->
        <InspirationView v-if="store.activeTab === 'inspiration'" />
        <WorldbuildingView v-if="store.activeTab === 'worldbuilding'" />
        <WritingView v-if="store.activeTab === 'writing'" />
        <VisualizationView v-if="store.activeTab === 'visualization'" />
        <ProjectsView v-if="store.activeTab === 'projects'" />
        <RecentProjectsView v-if="store.activeTab === 'recent-projects'" />
        <FavoritesView v-if="store.activeTab === 'favorites'" />
        <!-- 其他侧边栏项如 trash/settings 原版即无内容，这里保持一致 -->
      </main>
    </div>

    <!-- 弹窗（保持与原一致的控制变量） -->
    <InspirationEditorModal v-if="store.showInspirationEditor" />
    <InspirationDetailModal v-if="store.showInspirationDetail" />
    <DeleteConfirmModal v-if="store.showDeleteConfirm" />
    <ExportModal v-if="store.showExportModal" />
    <ProfileModal :show="store.showProfileModal" @close="store.showProfileModal = false" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useAppStore } from './store/useAppStore';
import TopNav from './components/TopNav.vue';
import Sidebar from './components/Sidebar.vue';
import InspirationView from './components/views/InspirationView.vue';
import WorldbuildingView from './components/views/WorldbuildingView.vue';
import WritingView from './components/views/WritingView.vue';
import VisualizationView from './components/views/VisualizationView.vue';
import RecentProjectsView from './components/views/RecentProjectsView.vue';
import FavoritesView from './components/views/FavoritesView.vue';
import ProjectsView from './components/views/ProjectsView.vue';
import InspirationEditorModal from './components/modals/InspirationEditorModal.vue';
import InspirationDetailModal from './components/modals/InspirationDetailModal.vue';
import DeleteConfirmModal from './components/modals/DeleteConfirmModal.vue';
import ExportModal from './components/modals/ExportModal.vue';
import ProfileModal from './components/modals/ProfileModal.vue';

const store = useAppStore();
const route = useRoute();
const isAuthRoute = computed(() => ['login', 'register'].includes((route.name as string) || ''));
</script>

<style>
/* 全局通用样式（来自原文件） */
.line-clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.line-clamp-3 { display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
.line-clamp-4 { display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical; overflow: hidden; }
.prose { max-width: none; }
.prose h4 { margin-top: 0; margin-bottom: 0.5rem; }
.prose p { margin-top: 0; margin-bottom: 1rem; }
.prose strong { font-weight: 600; }
input[type="number"]::-webkit-outer-spin-button, input[type="number"]::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
input[type="number"] { -moz-appearance: textfield; }
</style>
