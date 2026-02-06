<template>
  <div class="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
    <div class="bg-white rounded-xl w-full max-w-4xl max-h-[90vh] flex flex-col border border-blue-100 shadow-xl">
      <div class="flex items-center justify-between p-6 border-b border-blue-100 flex-shrink-0">
        <h3 class="text-lg font-semibold text-slate-800">{{ store.currentInspiration.id ? '编辑灵感' : '新建灵感' }}</h3>
        <button @click="store.closeInspirationEditor" class="text-slate-500 hover:text-slate-700 cursor-pointer"><i class="fas fa-times"></i></button>
      </div>

      <div class="p-6 overflow-y-auto flex-1 min-h-0">
        <div class="space-y-6">
          <!-- 标题 -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">标题</label>
            <input v-model="store.currentInspiration.title" type="text" placeholder="输入灵感标题..."
                   class="w-full px-4 py-3 bg-white border border-blue-200 rounded-lg text-slate-700 placeholder-slate-400 focus:outline-none focus:border-blue-500 text-sm">
          </div>

          <!-- 标签 -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">分类标签</label>
            <div class="flex flex-wrap gap-2 mb-3">
              <span v-for="(tag, index) in store.currentInspiration.tags" :key="index"
                    class="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm flex items-center border border-blue-200">
                {{ tag }}
                <button @click="store.removeTag(index)" class="ml-2 text-slate-500 hover:text-red-600 cursor-pointer"><i class="fas fa-times text-xs"></i></button>
              </span>
            </div>
            <div class="flex gap-2">
              <input v-model="store.newTag" @keyup.enter="store.addTag" type="text" placeholder="输入标签后按回车添加..."
                     class="flex-1 px-4 py-2 bg-white border border-blue-200 rounded-lg text-slate-700 placeholder-slate-400 focus:outline-none focus:border-blue-500 text-sm">
              <button @click="store.addTag" class="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-lg transition-colors cursor-pointer !rounded-button whitespace-nowrap shadow-sm">添加</button>
            </div>
            <div class="mt-2">
              <p class="text-xs text-slate-500 mb-2">常用标签：</p>
              <div class="flex flex-wrap gap-2">
                <button v-for="commonTag in store.commonTags" :key="commonTag" @click="store.addCommonTag(commonTag)"
                        class="px-2 py-1 bg-white border border-blue-200 rounded text-slate-700 hover:text-slate-800 hover:border-blue-300 transition-colors cursor-pointer text-xs">
                  {{ commonTag }}
                </button>
              </div>
            </div>
          </div>

          <!-- 富文本编辑器 -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">内容</label>
            <div class="bg-white border border-blue-200 rounded-lg overflow-hidden">
              <div class="flex items-center gap-1 p-2 border-b border-blue-100 bg-slate-50">
                <button @click="formatText('bold')" class="p-2 text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded cursor-pointer"><i class="fas fa-bold"></i></button>
                <button @click="formatText('italic')" class="p-2 text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded cursor-pointer"><i class="fas fa-italic"></i></button>
                <button @click="formatText('underline')" class="p-2 text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded cursor-pointer"><i class="fas fa-underline"></i></button>
                <div class="w-px h-6 bg-blue-100 mx-1"></div>
                <button @click="formatText('insertUnorderedList')" class="p-2 text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded cursor-pointer"><i class="fas fa-list-ul"></i></button>
                <button @click="formatText('insertOrderedList')" class="p-2 text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded cursor-pointer"><i class="fas fa-list-ol"></i></button>
                <div class="w-px h-6 bg-blue-100 mx-1"></div>
                <button @click="insertLink" class="p-2 text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded cursor-pointer"><i class="fas fa-link"></i></button>
                <button @click="insertQuote" class="p-2 text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded cursor-pointer"><i class="fas fa-quote-right"></i></button>
              </div>
              <div ref="editor" contenteditable="true" @input="updateContent" @paste="handlePaste"
                   class="p-4 min-h-64 text-slate-700 focus:outline-none text-sm leading-relaxed" style="white-space: pre-wrap;"></div>
            </div>
            <div class="flex items-center justify-between mt-2 text-xs text-slate-500">
              <span>字数：{{ contentLength }}</span>
              <span>支持 Ctrl+B（粗体）、Ctrl+I（斜体）等快捷键</span>
            </div>
          </div>

          <!-- 快速模板 -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">快速模板</label>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-2">
              <button v-for="template in store.inspirationTemplates" :key="template.name" @click="applyTemplate(template)"
                      class="p-3 bg-white border border-blue-200 rounded-lg text-slate-700 hover:text-slate-800 hover:border-blue-300 transition-colors cursor-pointer text-sm">
                <i :class="template.icon" class="mr-2"></i> {{ template.name }}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="flex space-x-3 p-6 border-t border-blue-100 flex-shrink-0">
        <button @click="store.closeInspirationEditor" class="flex-1 px-4 py-3 bg-slate-50 text-slate-700 rounded-lg hover:bg-slate-100 border border-slate-200 hover:border-slate-300 transition-colors cursor-pointer !rounded-button whitespace-nowrap">取消</button>
        <button @click="store.saveInspiration" class="flex-1 px-4 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-colors cursor-pointer !rounded-button whitespace-nowrap shadow-sm">
          {{ store.currentInspiration.id ? '更新' : '保存' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed, nextTick } from 'vue';
import { useAppStore } from '../../store/useAppStore';
const store = useAppStore();

const editor = ref<HTMLDivElement | null>(null);
const contentLength = computed(() => editor.value?.textContent?.length || 0);

onMounted(async () => {
  await nextTick();
  if (editor.value) editor.value.innerHTML = store.currentInspiration.content || '';
});

const formatText = (command: string) => {
  document.execCommand(command, false, null);
  editor.value?.focus();
};
const insertLink = () => {
  const url = prompt('请输入链接地址：');
  if (url) document.execCommand('createLink', false, url);
};
const insertQuote = () => {
  const sel = window.getSelection();
  if (!sel || sel.rangeCount === 0) return;
  const range = sel.getRangeAt(0);
  const quote = document.createElement('blockquote');
  quote.style.borderLeft = '4px solid #8b5cf6';
  quote.style.paddingLeft = '16px';
  quote.style.margin = '16px 0';
  quote.style.fontStyle = 'italic';
  try { range.surroundContents(quote); }
  catch { quote.appendChild(range.extractContents()); range.insertNode(quote); }
};
const updateContent = () => {
  if (editor.value) store.currentInspiration.content = editor.value.innerHTML;
};
const handlePaste = (e: ClipboardEvent) => {
  e.preventDefault();
  const text = (e.clipboardData || (window as any).clipboardData).getData('text/plain');
  document.execCommand('insertText', false, text);
};
const applyTemplate = (template: any) => {
  if (!editor.value) return;
  editor.value.innerHTML = template.content.replace(/\n/g, '<br>');
  store.currentInspiration.content = editor.value.innerHTML;
};
</script>
