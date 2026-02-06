<template>
  <div class="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50">
    <div class="bg-white rounded-xl w-full max-w-6xl max-h-[90vh] overflow-hidden border border-blue-100 shadow-xl">
      <div class="flex items-center justify-between p-6 border-b border-blue-100">
        <h3 class="text-lg font-semibold text-slate-800">{{ store.viewingInspiration.title }}</h3>
        <div class="flex items-center space-x-2">
          <button @click="store.editInspiration(store.viewingInspiration)" class="p-2 hover:bg-blue-50 rounded-lg cursor-pointer">
            <AppIcon name="编辑" />
          </button>
          <!-- 使用本地关闭图标 -->
          <button
            @click="store.showInspirationDetail = false"
            class="p-2 hover:bg-slate-100 rounded-lg cursor-pointer"
            title="关闭"
            aria-label="关闭">
            <img src="../../img/guanbi.png" alt="关闭" class="w-5 h-5 object-contain" />
          </button>
        </div>
      </div>

      <div class="flex h-[calc(90vh-120px)]">
        <!-- 左侧内容 -->
        <div class="w-1/2 p-6 overflow-y-auto border-r border-blue-100">
          <div class="space-y-4">
            <div class="flex flex-wrap gap-2 mb-4">
              <span v-for="tag in store.viewingInspiration.tags" :key="tag" class="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm border border-blue-200">{{ tag }}</span>
            </div>
            <div class="prose max-w-none">
              <div v-html="store.viewingInspiration.description || store.viewingInspiration.content" class="text-slate-700 leading-relaxed"></div>
            </div>
            <div class="flex items-center justify-between text-sm text-slate-500 pt-4 border-t border-blue-100">
              <span>创建时间：{{ store.viewingInspiration.date }}</span>
              <span>最后修改：{{ store.viewingInspiration.lastModified || store.viewingInspiration.date }}</span>
            </div>

            <div class="mt-6 pt-6 border-t border-blue-100">
              <h4 class="text-md font-semibold text-slate-800 mb-4 flex items-center">
                <i class="fas fa-magic mr-2 text-blue-600"></i> AI 扩展选项
              </h4>
              <div class="grid grid-cols-2 gap-3">
                <button v-for="expansion in store.expansionTypes" :key="expansion.type"
                        @click="store.expandContent(expansion.type)" :disabled="store.expandingContent"
                        class="p-3 bg-white border border-blue-200 rounded-lg text-slate-700 hover:text-slate-800 hover:border-blue-300 transition-colors cursor-pointer !rounded-button whitespace-nowrap text-sm disabled:opacity-50 disabled:cursor-not-allowed">
                  <i :class="expansion.icon" class="mr-2"></i> {{ expansion.title }}
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- 右侧 AI 扩展内容 -->
        <div class="w-1/2 flex flex-col">
          <div class="p-6 border-b border-blue-100">
            <div class="flex items-center justify-between">
              <h4 class="text-md font-semibold text-slate-800 flex items-center"><i class="fas fa-robot mr-2 text-blue-600"></i> AI 扩展内容</h4>
              <div v-if="store.aiExpandedContent" class="flex space-x-2">
                <button @click="store.regenerateContent" class="p-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg cursor-pointer" title="重新生成"><i class="fas fa-redo"></i></button>
                <button @click="store.copyExpandedContent" class="p-2 hover:bg-blue-50 rounded-lg cursor-pointer" title="复制内容"><AppIcon name="复制" /></button>
                <button @click="store.saveExpandedContent" class="p-2 hover:bg-indigo-50 rounded-lg cursor-pointer" title="保存到原灵感"><AppIcon name="保存" /></button>
              </div>
            </div>
          </div>

          <div class="flex-1 overflow-y-auto">
            <div v-if="store.expandingContent" class="flex items-center justify-center h-full">
              <div class="text-center">
                <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                <p class="text-slate-600">AI 正在生成扩展内容...</p>
              </div>
            </div>
            <div v-else-if="store.aiExpandedContent" class="p-6">
              <div class="prose max-w-none">
                <div v-html="store.aiExpandedContent" class="text-slate-700 leading-relaxed"></div>
              </div>
            </div>
            <div v-else class="flex items-center justify-center h-full">
              <div class="text-center">
                <i class="fas fa-magic text-4xl text-slate-500 mb-4"></i>
                <p class="text-slate-600">选择左侧的扩展选项</p>
                <p class="text-sm text-slate-500 mt-2">AI 将基于原始内容生成更详细的设定</p>
              </div>
            </div>
          </div>

          <div v-if="store.expandHistory.length > 0" class="p-4 border-t border-blue-100">
            <h5 class="text-sm font-medium text-slate-700 mb-3">扩展历史</h5>
            <div class="space-y-2 max-h-32 overflow-y-auto">
              <button v-for="(history, index) in store.expandHistory" :key="index"
                      @click="store.loadHistoryContent(history)"
                      class="w-full text-left p-2 bg-blue-50/50 border border-blue-200 rounded text-xs text-slate-600 hover:bg-blue-100 hover:border-blue-300 transition-colors cursor-pointer">
                <div class="flex items-center justify-between">
                  <span class="font-medium text-slate-700">{{ history.type }}</span>
                  <span class="text-blue-600">{{ history.timestamp }}</span>
                </div>
                <div class="mt-1 text-slate-500">{{ history.preview }}</div>
              </button>
            </div>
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
</script>
