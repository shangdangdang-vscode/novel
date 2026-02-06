<template>
  <!-- 仅作品管理界面 -->
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h2 class="text-2xl font-bold text-slate-800">作品管理</h2>
      <button class="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-4 py-2 rounded-lg transition-all duration-200 cursor-pointer !rounded-button whitespace-nowrap shadow-sm hover:shadow">
        <AppIcon name="加号" size="sm" class="mr-2" /> 新建作品
      </button>
    </div>

    <div class="bg-white/90 backdrop-blur-sm rounded-xl p-4 border border-blue-100 shadow-sm">
      <div class="flex flex-wrap gap-4 items-center">
        <button class="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 hover:text-slate-800 hover:bg-slate-100 hover:border-slate-300 transition-colors cursor-pointer !rounded-button whitespace-nowrap text-sm">
          <i class="fas fa-filter mr-2"></i> 全部状态
        </button>
        <button class="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 hover:text-slate-800 hover:bg-slate-100 hover:border-slate-300 transition-colors cursor-pointer !rounded-button whitespace-nowrap text-sm">
          <i class="fas fa-sort mr-2"></i> 按时间排序
        </button>
        <button class="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 hover:text-slate-800 hover:bg-slate-100 hover:border-slate-300 transition-colors cursor-pointer !rounded-button whitespace-nowrap text-sm">
          <i class="fas fa-th mr-2"></i> 网格视图
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="project in store.projects" :key="project.id"
           class="bg-white/90 backdrop-blur-sm rounded-xl p-6 border border-blue-100 hover:border-blue-300 hover:shadow-md transition-all duration-300">
        <div class="space-y-3">
          <div class="flex items-start justify-between">
            <h3 class="text-lg font-semibold text-slate-800">{{ project.title }}</h3>
            <span :class="project.status === '进行中' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-yellow-50 text-yellow-700 border-yellow-200'"
                  class="px-2 py-1 rounded-full text-xs border">
              {{ project.status }}
            </span>
          </div>
          <p class="text-slate-600 text-sm line-clamp-2">{{ project.description }}</p>
          <div class="flex items-center justify-between text-xs text-slate-500">
            <span>{{ project.wordCount }} 字</span>
            <span>{{ project.lastModified }}</span>
          </div>
          <div class="flex space-x-2 pt-2">
            <button
              @click="onEdit(project)"
              class="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white py-2 rounded-lg transition-colors cursor-pointer !rounded-button whitespace-nowrap text-sm shadow-sm hover:shadow flex items-center justify-center">
              <img src="../../img/bianji_bai.png" alt="编辑" class="w-4 h-4 mr-2" />
              编辑
            </button>
            <button
              @click="store.quickPreview(project)"
              class="px-3 py-2 text-slate-600 hover:text-slate-800 hover:bg-blue-50 rounded-lg border border-transparent hover:border-blue-200 transition-colors cursor-pointer !rounded-button whitespace-nowrap">
              <AppIcon name="下载" />
            </button>
            <button
              @click="store.shareProject(project)"
              class="px-3 py-2 text-slate-600 hover:text-slate-800 hover:bg-blue-50 rounded-lg border border-transparent hover:border-blue-200 transition-colors cursor-pointer !rounded-button whitespace-nowrap">
              <AppIcon name="转发" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAppStore } from '../../store/useAppStore';
import AppIcon from '../base/AppIcon.vue';
import { useRouter } from 'vue-router';

const store = useAppStore();
const router = useRouter();

function onEdit(project: any) {
  if ('setCurrentProject' in store && typeof (store as any).setCurrentProject === 'function') {
    (store as any).setCurrentProject(project);
  } else {
    (store as any).currentProject = project;
    (store as any).currentProjectId = project?.id;
  }

  if ('loadProjectData' in store && typeof (store as any).loadProjectData === 'function') {
    (store as any).loadProjectData(project);
  }

  if ('openProject' in store && typeof (store as any).openProject === 'function') {
    (store as any).openProject(project);
  } else {
    (store as any).activeTab = 'writing';
    try { router.push('/writing'); } catch (e) { /* 无写作路由时忽略 */ }
  }
}
</script>

<style scoped>
/* 可根据需要调整样式 */
</style>
