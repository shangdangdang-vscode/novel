<template>
  <div class="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50">
    <div class="bg-white rounded-xl p-6 w-full max-w-md border border-blue-100 shadow-xl">
      <div class="flex items-center justify-between mb-4">
        <h3 class="text-lg font-semibold text-slate-800">导出作品</h3>
        <button @click="store.showExportModal = false" class="text-slate-500 hover:text-slate-700 cursor-pointer"><i class="fas fa-times"></i></button>
      </div>

      <div class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-2">导出格式</label>
          <div class="space-y-2">
            <label class="flex items-center"><input type="radio" name="format" value="markdown" class="mr-2 text-blue-600"><span class="text-sm text-slate-700">Markdown (.md)</span></label>
            <label class="flex items-center"><input type="radio" name="format" value="word" class="mr-2 text-blue-600"><span class="text-sm text-slate-700">Word 文档 (.docx)</span></label>
            <label class="flex items-center"><input type="radio" name="format" value="json" class="mr-2 text-blue-600"><span class="text-sm text-slate-700">JSON 数据 (.json)</span></label>
          </div>
        </div>

        <div>
          <label class="block text-sm font-medium text-slate-700 mb-2">导出内容</label>
          <div class="space-y-2">
            <label class="flex items-center"><input type="checkbox" checked class="mr-2 text-blue-600"><span class="text-sm text-slate-700">章节内容</span></label>
            <label class="flex items-center"><input type="checkbox" class="mr-2 text-blue-600"><span class="text-sm text-slate-700">角色设定</span></label>
            <label class="flex items-center"><input type="checkbox" class="mr-2 text-blue-600"><span class="text-sm text-slate-700">世界观设定</span></label>
          </div>
        </div>

        <div class="flex space-x-3 pt-4">
          <button @click="store.showExportModal = false" class="flex-1 px-4 py-2 bg-slate-50 text-slate-700 rounded-lg hover:bg-slate-100 border border-slate-200 hover:border-slate-300 transition-colors cursor-pointer !rounded-button whitespace-nowrap">取消</button>
          <button class="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-colors cursor-pointer !rounded-button whitespace-nowrap shadow-sm">导出</button>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { useAppStore } from '../../store/useAppStore';
const store = useAppStore();
</script>
