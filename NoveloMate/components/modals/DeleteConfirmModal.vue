<template>
  <div class="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50">
    <div class="bg-white rounded-xl p-6 w-full max-w-md border border-blue-100 shadow-xl">
      <div class="text-center">
        <div class="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-red-100">
          <i class="fas fa-exclamation-triangle text-red-600 text-xl"></i>
        </div>
        <h3 class="text-lg font-semibold text-slate-800 mb-2">确认删除</h3>
        <p class="text-slate-600 mb-6">确定要删除这条灵感记录吗？此操作无法撤销。</p>
        <div class="flex space-x-3">
          <button @click="store.showDeleteConfirm = false" class="flex-1 px-4 py-2 bg-slate-50 text-slate-700 rounded-lg hover:bg-slate-100 border border-slate-200 hover:border-slate-300 transition-colors cursor-pointer !rounded-button whitespace-nowrap">取消</button>
          <button @click="store.confirmDelete" class="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors cursor-pointer !rounded-button whitespace-nowrap">删除</button>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { useAppStore } from '../../store/useAppStore';
const store = useAppStore();
</script>
