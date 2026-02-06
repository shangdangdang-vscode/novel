<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h2 class="text-2xl font-bold text-slate-800">分段式创作</h2>
      <button class="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-4 py-2 rounded-lg transition-all duration-200 cursor-pointer !rounded-button whitespace-nowrap shadow-sm hover:shadow">
        <AppIcon name="加号" size="sm" class="mr-2" />新建章节
      </button>
    </div>

    <!-- 章节导航 -->
    <div class="bg-white/90 backdrop-blur-sm rounded-xl p-4 border border-blue-100 shadow-sm">
      <div class="flex space-x-2 overflow-x-auto">
        <div v-for="(chapter, index) in store.chapters" :key="index"
             :class="{ 'bg-gradient-to-r from-blue-500 to-blue-600 text-white border-blue-400 shadow-sm': store.activeChapter === index, 'bg-slate-50 text-slate-700 border-blue-200': store.activeChapter !== index }"
             class="relative group rounded-lg whitespace-nowrap transition-colors border">
          <button @click="store.activeChapter = index"
                  class="px-4 py-2 rounded-lg transition-colors cursor-pointer !rounded-button whitespace-nowrap w-full text-left">
            {{ chapter.title }}
          </button>
          <button v-if="store.activeChapter === index"
                  @click="startEditingChapterTitle(index)"
                  class="absolute right-2 top-1/2 transform -translate-y-1/2 p-1 text-white/70 hover:text-white hover:bg-white/20 rounded cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity"
                  title="编辑章节名称">
            <i class="fas fa-edit text-xs"></i>
          </button>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <!-- 侧边栏：历史章节和角色设定 -->
      <div class="lg:col-span-1 space-y-4">
        <div class="bg-white/90 backdrop-blur-sm rounded-xl p-4 border border-blue-100 shadow-sm">
          <h3 class="text-lg font-semibold text-slate-800 mb-4">章节历史</h3>
          <div class="space-y-2 max-h-64 overflow-y-auto">
            <div v-for="(chapter, index) in store.chapters" :key="index"
                 @click="switchToChapter(index)"
                 :class="{ 'bg-gradient-to-r from-blue-100 to-indigo-100 border border-blue-300': store.activeChapter === index, 'bg-slate-50 border-slate-200': store.activeChapter !== index }"
                 class="p-3 rounded-lg cursor-pointer hover:bg-blue-50 hover:border-blue-300 transition-colors border">
              <h4 class="text-sm font-medium text-slate-800">{{ chapter.title }}</h4>
              <p class="text-xs text-slate-600 mt-1">{{ chapter.summary }}</p>
              <div v-if="store.activeChapter === index" class="text-xs text-blue-600 mt-2">
                <i class="fas fa-edit mr-1"></i>当前编辑中
              </div>
            </div>
          </div>
        </div>
        <div class="bg-white/90 backdrop-blur-sm rounded-xl p-4 border border-blue-100 shadow-sm">
          <h3 class="text-lg font-semibold text-slate-800 mb-4">角色设定</h3>
          <div class="space-y-2 max-h-64 overflow-y-auto">
            <div v-for="character in store.characters" :key="character.id"
                 class="p-3 bg-blue-50/50 rounded-lg border border-blue-100">
              <h4 class="text-sm font-medium text-slate-800">{{ character.name }}</h4>
              <p class="text-xs text-slate-600 mt-1">{{ character.role }}</p>
            </div>
          </div>
        </div>
      </div>
      <!-- 主创作区域 -->
      <div class="lg:col-span-3 space-y-4">
        <!-- 剧情输入框 -->
        <div class="bg-white/90 backdrop-blur-sm rounded-xl p-6 border border-blue-100 shadow-sm">
          <h3 class="text-lg font-semibold text-slate-800 mb-4">剧情大纲</h3>
          <textarea
            placeholder="描述本章节的主要剧情发展、人物关系变化、关键事件..."
            rows="4"
            class="w-full px-4 py-3 bg-white border border-blue-200 rounded-lg text-slate-700 placeholder-slate-400 focus:outline-none focus:border-blue-500 resize-none text-sm shadow-sm"
          ></textarea>
          <div class="flex justify-between items-center mt-4">
            <div class="flex space-x-2">
              <button class="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-600 hover:text-slate-800 hover:bg-slate-100 hover:border-slate-300 transition-colors cursor-pointer !rounded-button whitespace-nowrap text-sm">
                <AppIcon name="羽毛笔" size="sm" class="mr-2" />AI 续写
              </button>
              <button class="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-600 hover:text-slate-800 hover:bg-slate-100 hover:border-slate-300 transition-colors cursor-pointer !rounded-button whitespace-nowrap text-sm">
                <AppIcon name="灵感库" size="sm" class="mr-2" />获取灵感
              </button>
            </div>
            <button class="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-6 py-2 rounded-lg transition-colors cursor-pointer !rounded-button whitespace-nowrap shadow-sm hover:shadow">
              生成内容
            </button>
          </div>
        </div>
        <!-- 生成结果编辑区 -->
        <div class="bg-white/90 backdrop-blur-sm rounded-xl p-6 border border-blue-100 shadow-sm">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-lg font-semibold text-slate-800">章节内容</h3>
            <div class="flex items-center space-x-4">
              <span class="text-sm text-slate-600">字数：{{ store.wordCount || 0 }}</span>
              <div class="flex space-x-2">
                <button class="p-2 text-slate-500 hover:text-slate-700 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer !rounded-button whitespace-nowrap">
                  <i class="fas fa-undo"></i>
                </button>
                <button class="p-2 text-slate-500 hover:text-slate-700 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer !rounded-button whitespace-nowrap">
                  <i class="fas fa-redo"></i>
                </button>
                <button class="p-2 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer !rounded-button whitespace-nowrap">
                  <AppIcon name="保存" />
                </button>
              </div>
            </div>
          </div>
          <div class="bg-blue-50/30 rounded-lg p-4 min-h-96 border border-blue-100">
            <textarea
              v-model="store.chapterContent"
              placeholder="AI 生成的章节内容将在这里显示，您可以直接编辑..."
              class="w-full h-full bg-transparent border-none text-slate-700 placeholder-slate-500 focus:outline-none resize-none text-sm leading-relaxed"
              rows="20"
            ></textarea>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAppStore } from '../../store/useAppStore';
import AppIcon from '../base/AppIcon.vue';
const store = useAppStore();

// 新增方法占位（若 store 已实现则调用）
function startEditingChapterTitle(index: number) {
  (store as any)?.startEditingChapterTitle?.(index);
}
function switchToChapter(index: number) {
  if (typeof store.activeChapter === 'number') store.activeChapter = index;
  (store as any)?.switchToChapter?.(index);
}
</script>