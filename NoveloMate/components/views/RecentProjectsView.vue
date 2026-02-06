<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h2 class="text-2xl font-bold text-slate-800">最近项目</h2>
      <button class="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-4 py-2 rounded-lg transition-all duration-200 cursor-pointer !rounded-button whitespace-nowrap shadow-sm hover:shadow">
        <i class="fas fa-plus mr-2"></i> 新建作品
      </button>
    </div>

    <!-- 快速统计 -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
      <div class="bg-white/90 backdrop-blur-sm rounded-xl p-4 border border-blue-100 shadow-sm">
        <div class="flex items-center">
          <div class="p-2 bg-blue-100 rounded-lg border border-blue-200"><i class="fas fa-book text-blue-600"></i></div>
          <div class="ml-3">
            <p class="text-2xl font-semibold text-slate-800">{{ store.projects.length }}</p>
            <p class="text-sm text-slate-600">总项目数</p>
          </div>
        </div>
      </div>
      <div class="bg-white/90 backdrop-blur-sm rounded-xl p-4 border border-blue-100 shadow-sm">
        <div class="flex items-center">
          <div class="p-2 bg-green-100 rounded-lg border border-green-200"><i class="fas fa-pen text-green-700"></i></div>
          <div class="ml-3">
            <p class="text-2xl font-semibold text-slate-800">{{ store.projectsInProgress.length }}</p>
            <p class="text-sm text-slate-600">进行中</p>
          </div>
        </div>
      </div>
      <div class="bg-white/90 backdrop-blur-sm rounded-xl p-4 border border-blue-100 shadow-sm">
        <div class="flex items-center">
          <div class="p-2 bg-blue-100 rounded-lg border border-blue-200"><i class="fas fa-check-circle text-blue-600"></i></div>
          <div class="ml-3">
            <p class="text-2xl font-semibold text-slate-800">{{ store.completedProjects.length }}</p>
            <p class="text-sm text-slate-600">已完成</p>
          </div>
        </div>
      </div>
      <div class="bg-white/90 backdrop-blur-sm rounded-xl p-4 border border-blue-100 shadow-sm">
        <div class="flex items-center">
          <div class="p-2 bg-yellow-100 rounded-lg border border-yellow-200"><i class="fas fa-file-alt text-yellow-600"></i></div>
          <div class="ml-3">
            <p class="text-2xl font-semibold text-slate-800">{{ store.totalWordCount }}</p>
            <p class="text-sm text-slate-600">总字数</p>
          </div>
        </div>
      </div>
    </div>

    <!-- 项目列表 -->
    <div class="bg-white/90 backdrop-blur-sm rounded-xl p-6 border border-blue-100 shadow-sm">
      <div class="flex items-center justify-between mb-6">
        <h3 class="text-lg font-semibold text-slate-800">最近编辑</h3>
        <div class="flex space-x-2">
          <button class="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 hover:text-slate-800 hover:bg-slate-100 hover:border-slate-300 transition-colors cursor-pointer !rounded-button whitespace-nowrap text-sm">
            <i class="fas fa-filter mr-2"></i> 筛选
          </button>
          <button class="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 hover:text-slate-800 hover:bg-slate-100 hover:border-slate-300 transition-colors cursor-pointer !rounded-button whitespace-nowrap text-sm">
            <i class="fas fa-sort mr-2"></i> 排序
          </button>
        </div>
      </div>

      <div class="space-y-4">
        <div v-for="project in store.sortedRecentProjects" :key="project.id"
             class="flex items-center p-4 bg-blue-50/50 rounded-lg border border-blue-200 hover:bg-blue-100 hover:border-blue-300 transition-colors">
          <!-- 移除缩略图容器与 <img>，让内容区占满 -->
          <div class="flex-1">
            <div class="flex items-start justify-between">
              <div>
                <h4 class="text-base font-semibold text-slate-800 mb-1">{{ project.title }}</h4>
                <p class="text-sm text-slate-600 mb-2 line-clamp-1">{{ project.description }}</p>
                <div class="flex items-center space-x-4 text-xs text-slate-500">
                  <span class="flex items-center"><i class="fas fa-file-alt mr-1"></i>{{ project.wordCount }} 字</span>
                  <span class="flex items-center"><i class="fas fa-clock mr-1"></i>{{ store.formatDate(project.lastModified) }}</span>
                  <span :class="{
                    'bg-green-50 text-green-700 border-green-200': project.status === '进行中',
                    'bg-blue-50 text-blue-700 border-blue-200': project.status === '已完成',
                    'bg-yellow-50 text-yellow-700 border-yellow-200': project.status === '草稿'
                  }" class="px-2 py-1 rounded-full border">{{ project.status }}</span>
                </div>
              </div>
              <div class="flex items-center space-x-2">
                <button @click="store.openProject(project)" class="px-3 py-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-lg transition-colors cursor-pointer !rounded-button whitespace-nowrap text-sm shadow-sm hover:shadow">
                  <i class="fas fa-edit mr-1"></i> 编辑
                </button>
                <button @click="store.quickPreview(project)" class="p-2 text-slate-500 hover:text-slate-700 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"><i class="fas fa-eye"></i></button>
                <button @click="store.shareProject(project)" class="p-2 text-slate-500 hover:text-slate-700 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"><i class="fas fa-share"></i></button>
                <button @click="store.showProjectMenu(project)" class="p-2 text-slate-500 hover:text-slate-700 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"><i class="fas fa-ellipsis-v"></i></button>
              </div>
            </div>
          </div>
        </div>

        <div v-if="store.sortedRecentProjects.length === 0" class="text-center py-12">
          <i class="fas fa-folder-open text-4xl text-slate-500 mb-4"></i>
          <p class="text-slate-600">暂无最近编辑的项目</p>
          <button class="mt-4 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-4 py-2 rounded-lg transition-colors cursor-pointer !rounded-button whitespace-nowrap shadow-sm hover:shadow">
            <i class="fas fa-plus mr-2"></i> 创建第一个项目
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { useAppStore } from '../../store/useAppStore';
const store = useAppStore();
</script>
