<template>
  <div class="space-y-6" @click="showSortMenu = false">
    <div class="flex items-center justify-between">
      <h2 class="text-2xl font-bold text-slate-800">灵感库</h2>
      <button @click="store.showInspirationEditor = true"
              class="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-6 py-2.5 rounded-lg transition-all duration-200 cursor-pointer !rounded-button whitespace-nowrap font-medium shadow-sm hover:shadow">
        <AppIcon name="加号" size="sm" class="mr-2" /> 新建灵感
      </button>
    </div>

    <!-- 智能搜索和筛选 -->
    <div class="bg-white rounded-xl p-6 border border-blue-200 shadow-sm">
      <div class="flex flex-col gap-4">
        <!-- 主搜索区域 -->
        <div class="flex flex-col md:flex-row gap-4">
          <div class="flex-1 relative">
            <div class="absolute left-3 top-1/2 -translate-y-1/2">
              <AppIcon name="搜索" size="sm" />
            </div>
            <input
              v-model="store.searchQuery"
              @input="store.handleSearch"
              type="text"
              placeholder="智能搜索：输入关键词、描述或主题，支持模糊匹配..."
              class="w-full pl-10 pr-12 py-3 bg-white border border-blue-200 rounded-lg text-slate-700 placeholder-slate-400 focus:outline-none focus:border-blue-500 text-sm"
            >
            <button v-if="store.searchQuery"
                    @click="store.clearSearch"
                    class="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer">
              <i class="fas fa-times"></i>
            </button>
          </div>

          <div class="flex gap-2">
            <button @click.stop="store.toggleAdvancedSearch"
                    :class="{ 'bg-blue-500 text-white': store.showAdvancedSearch, 'bg-white text-slate-700': !store.showAdvancedSearch }"
                    class="px-4 py-3 border border-blue-200 rounded-lg hover:text-slate-800 hover:border-blue-300 transition-colors cursor-pointer !rounded-button whitespace-nowrap text-sm">
              <AppIcon name="高级搜索" size="sm" class="mr-2" /> 高级搜索
            </button>
            <!-- 新增：排序按钮 + 下拉 -->
            <div class="relative">
              <button @click.stop="showSortMenu = !showSortMenu"
                      class="px-4 py-3 bg-white border border-blue-200 rounded-lg text-slate-700 hover:text-slate-800 hover:border-blue-300 transition-colors cursor-pointer !rounded-button whitespace-nowrap text-sm">
                <i class="fas fa-sort mr-2"></i> {{ currentSortLabel }}
                <i class="fas fa-chevron-down ml-2 text-xs"></i>
              </button>
              <div v-if="showSortMenu"
                   class="absolute right-0 top-full mt-2 w-48 bg-white border border-blue-200 rounded-xl shadow-lg z-50 overflow-hidden">
                <div class="py-2">
                  <button v-for="option in sortOptions" :key="option.key"
                          @click.stop="selectSortOption(option)"
                          :class="{ 'bg-blue-50 text-blue-700': currentSortKey === option.key }"
                          class="w-full flex items-center px-4 py-3 text-sm text-slate-700 hover:text-slate-800 hover:bg-blue-50 transition-colors">
                    <i :class="option.icon" class="mr-3 w-4 text-center"></i>
                    {{ option.name }}
                    <i v-if="currentSortKey === option.key" class="fas fa-check ml-auto text-blue-600"></i>
                  </button>
                </div>
              </div>
            </div>
            <!-- /新增：排序按钮 + 下拉 -->
          </div>
        </div>

        <!-- 高级搜索 -->
        <div v-if="store.showAdvancedSearch" class="space-y-4 pt-4 border-t border-blue-200">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-2">标签筛选</label>
              <select v-model="store.selectedTag" class="w-full px-3 py-2 bg-white border border-blue-200 rounded-lg text-slate-700 text-sm focus:outline-none focus:border-blue-500">
                <option value="">所有标签</option>
                <option v-for="tag in store.allTags" :key="tag" :value="tag">{{ tag }}</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-2">时间范围</label>
              <select v-model="store.dateRange" class="w-full px-3 py-2 bg-white border border-blue-200 rounded-lg text-slate-700 text-sm focus:outline-none focus:border-blue-500">
                <option value="">全部时间</option>
                <option value="today">今天</option>
                <option value="week">本周</option>
                <option value="month">本月</option>
                <option value="year">本年</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-2">相似度阈值</label>
              <input v-model="store.similarityThreshold" type="range" min="0.3" max="1.0" step="0.1" class="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer">
              <div class="flex justify-between text-xs text-slate-500 mt-1">
                <span>宽松</span><span>{{ (store.similarityThreshold * 100).toFixed(0) }}%</span><span>严格</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 搜索建议 -->
        <div v-if="store.searchSuggestions.length > 0" class="space-y-2">
          <p class="text-sm text-slate-600">搜索建议：</p>
          <div class="flex flex-wrap gap-2">
            <button v-for="s in store.searchSuggestions" :key="s" @click="store.applySearchSuggestion(s)" class="px-3 py-1 bg-blue-50 border border-blue-200 rounded-full text-slate-700 hover:text-slate-800 hover:border-blue-400 transition-colors cursor-pointer text-xs">
              {{ s }}
            </button>
          </div>
        </div>

        <!-- 搜索状态 -->
        <div v-if="store.searchQuery || store.selectedTag || store.dateRange !== ''" class="flex items-center justify-between text-sm">
          <div class="flex items-center gap-4">
            <span class="text-slate-600">找到 {{ store.filteredInspirations.length }} 条相关灵感</span>
            <div v-if="store.searchLoading" class="flex items-center text-blue-600"><i class="fas fa-spinner fa-spin mr-2"></i>智能分析中...</div>
          </div>
          <button @click="store.clearAllFilters" class="text-blue-600 hover:text-blue-700 cursor-pointer"><i class="fas fa-times mr-1"></i>清除筛选</button>
        </div>
      </div>
    </div>

    <!-- 灵感卡片网格 -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="i in store.filteredInspirations" :key="i.id"
           :class="{ 'ring-2 ring-blue-300': i.isHighlighted }"
           class="bg-white/90 backdrop-blur-sm rounded-xl p-6 border border-blue-100 hover:border-blue-300 hover:shadow-md transition-all duration-300">
        <div @click="store.viewInspiration(i)" class="cursor-pointer mb-4">
          <h3 class="text-lg font-semibold text-slate-800 mb-3">
            {{ i.title }}
            <span v-if="i.matchScore" class="ml-2 text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded-full">{{ (i.matchScore * 100).toFixed(0) }}% 匹配</span>
          </h3>
          <p class="text-slate-600 text-sm mb-4 line-clamp-4 leading-relaxed">{{ i.description }}</p>
          <div class="flex flex-wrap gap-2 mb-4">
            <span v-for="tag in i.tags" :key="tag"
                  :class="{ 'bg-blue-100 text-blue-700 border border-blue-300': store.isTagHighlighted(tag) }"
                  class="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs transition-colors border border-transparent">
              {{ tag }}
            </span>
          </div>
          <div v-if="i.relatedCount > 0" class="mb-2">
            <button @click.stop="store.showRelatedInspirations(i)" class="text-xs text-blue-600 hover:text-blue-700 cursor-pointer bg-blue-50 hover:bg-blue-100 px-2 py-1 rounded-full transition-colors">
              <AppIcon name="转发" size="xs" class="mr-1" />发现 {{ i.relatedCount }} 个相关灵感
            </button>
          </div>
        </div>

        <div class="flex items-center justify-between text-xs text-slate-500">
          <span>{{ i.date }}</span>
          <div class="flex space-x-2">
            <button @click="store.editInspiration(i)" class="p-2 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer">
              <AppIcon name="编辑" />
            </button>
            <button @click="store.deleteInspiration(i.id)" class="p-2 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer">
              <AppIcon name="删除" />
            </button>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useAppStore } from '../../store/useAppStore';
import AppIcon from '../base/AppIcon.vue';
const store = useAppStore();

// 本地排序状态（不影响现有 store 逻辑）
const showSortMenu = ref(false);
const sortOptions = [
  { key: 'recent', name: '最近更新', icon: 'fas fa-clock' },
  { key: 'title',  name: '标题（A→Z）', icon: 'fas fa-sort-alpha-down' },
  { key: 'score',  name: '匹配度', icon: 'fas fa-percentage' },
];
const currentSortKey = ref<'recent' | 'title' | 'score'>('recent');
const currentSortLabel = computed(() => sortOptions.find(o => o.key === currentSortKey.value)?.name || '排序');
function selectSortOption(option: { key: any; name: string }) {
  currentSortKey.value = option.key;
  showSortMenu.value = false;
  // 如需联动 store，可在此调用 store.sortBy?.(currentSortKey.value)
}
</script>
