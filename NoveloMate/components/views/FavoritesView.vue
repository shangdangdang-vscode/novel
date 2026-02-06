<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h2 class="text-2xl font-bold text-slate-800">我的收藏夹</h2>
      <div class="flex items-center space-x-3">
        <button v-if="store.selectedFavorites.size > 0"
                @click="store.showBatchActions = !store.showBatchActions"
                class="bg-slate-50 border border-slate-200 text-slate-700 hover:text-slate-800 hover:bg-slate-100 hover:border-slate-300 px-4 py-2 rounded-lg transition-colors cursor-pointer !rounded-button whitespace-nowrap text-sm">
          <i class="fas fa-tasks mr-2"></i> 批量操作 ({{ store.selectedFavorites.size }})
        </button>
        <button class="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-4 py-2 rounded-lg transition-all duration-200 cursor-pointer !rounded-button whitespace-nowrap shadow-sm hover:shadow">
          <i class="fas fa-heart mr-2"></i> 添加收藏
        </button>
      </div>
    </div>

    <!-- 筛选和搜索栏 -->
    <div class="bg-white/90 backdrop-blur-sm rounded-xl p-6 border border-blue-100 shadow-sm">
      <div class="flex flex-col gap-4">
        <div class="flex flex-col md:flex-row gap-4">
          <div class="flex-1 relative">
            <i class="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500"></i>
            <input v-model="store.favoritesSearchQuery" type="text" placeholder="搜索收藏的内容..."
                   class="w-full pl-10 pr-4 py-3 bg-white border border-blue-200 rounded-lg text-slate-700 placeholder-slate-400 focus:outline-none focus:border-blue-500 text-sm">
          </div>

          <div class="flex gap-2">
            <button v-for="filter in store.favoriteFilters" :key="filter.key"
                    @click="store.favoritesFilter = filter.key"
                    :class="{ 'bg-blue-500 text-white': store.favoritesFilter === filter.key, 'bg-white text-slate-700': store.favoritesFilter !== filter.key }"
                    class="px-4 py-3 border border-blue-200 rounded-lg hover:text-slate-800 hover:border-blue-300 transition-colors cursor-pointer !rounded-button whitespace-nowrap text-sm">
              <i :class="filter.icon" class="mr-2"></i> {{ filter.name }}
            </button>
          </div>

          <div class="relative">
            <select v-model="store.favoritesSort"
                    class="px-4 py-3 bg-white border border-blue-200 rounded-lg text-slate-700 text-sm focus:outline-none focus:border-blue-500 cursor-pointer">
              <option value="recent">最近收藏</option>
              <option value="name">按名称排序</option>
              <option value="type">按类型排序</option>
            </select>
          </div>
        </div>

        <div v-if="store.showBatchActions && store.selectedFavorites.size > 0" class="pt-4 border-t border-blue-200">
          <div class="flex items-center justify-between">
            <div class="flex items-center space-x-4">
              <button @click="store.selectAllFavorites" class="text-sm text-blue-600 hover:text-blue-700 cursor-pointer">
                <i class="fas fa-check-square mr-1"></i> 全选 ({{ store.filteredFavorites.length }})
              </button>
              <button @click="store.clearFavoriteSelection" class="text-sm text-slate-600 hover:text-slate-800 cursor-pointer">
                <i class="fas fa-times mr-1"></i> 取消选择
              </button>
            </div>
            <div class="flex space-x-2">
              <button @click="store.batchExportFavorites" class="px-3 py-2 bg-blue-50 border border-blue-200 text-blue-700 rounded-lg hover:bg-blue-100 hover:border-blue-300 transition-colors cursor-pointer !rounded-button whitespace-nowrap text-sm">
                <i class="fas fa-download mr-1"></i> 导出选中
              </button>
              <button @click="store.batchRemoveFavorites" class="px-3 py-2 bg-red-50 border border-red-200 text-red-700 rounded-lg hover:bg-red-100 hover:border-red-300 transition-colors cursor-pointer !rounded-button whitespace-nowrap text-sm">
                <i class="fas fa-heart-broken mr-1"></i> 取消收藏
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>

    <!-- 收藏统计 -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div class="bg-white/90 backdrop-blur-sm rounded-xl p-4 border border-blue-100 shadow-sm">
        <div class="flex items-center">
          <div class="p-2 bg-blue-100 rounded-lg border border-blue-200"><i class="fas fa-heart text-blue-600"></i></div>
          <div class="ml-3"><p class="text-2xl font-semibold text-slate-800">{{ store.favoriteStats.total }}</p><p class="text-sm text-slate-600">总收藏</p></div>
        </div>
      </div>
      <div class="bg-white/90 backdrop-blur-sm rounded-xl p-4 border border-blue-100 shadow-sm">
        <div class="flex items-center">
          <div class="p-2 bg-yellow-100 rounded-lg border border-yellow-200"><i class="fas fa-lightbulb text-yellow-600"></i></div>
          <div class="ml-3"><p class="text-2xl font-semibold text-slate-800">{{ store.favoriteStats.inspirations }}</p><p class="text-sm text-slate-600">灵感</p></div>
        </div>
      </div>
      <div class="bg-white/90 backdrop-blur-sm rounded-xl p-4 border border-blue-100 shadow-sm">
        <div class="flex items-center">
          <div class="p-2 bg-green-100 rounded-lg border border-green-200"><i class="fas fa-user text-green-700"></i></div>
          <div class="ml-3"><p class="text-2xl font-semibold text-slate-800">{{ store.favoriteStats.characters }}</p><p class="text-sm text-slate-600">角色</p></div>
        </div>
      </div>
      <div class="bg-white/90 backdrop-blur-sm rounded-xl p-4 border border-blue-100 shadow-sm">
        <div class="flex items-center">
          <div class="p-2 bg-indigo-100 rounded-lg border border-indigo-200"><i class="fas fa-camera text-indigo-600"></i></div>
          <div class="ml-3"><p class="text-2xl font-semibold text-slate-800">{{ store.favoriteStats.scenes }}</p><p class="text-sm text-slate-600">场景</p></div>
        </div>
      </div>
    </div>

    <!-- 收藏内容网格 -->
    <div v-if="store.filteredFavorites.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="favorite in store.filteredFavorites" :key="favorite.id"
           :class="{ 'ring-2 ring-blue-300': store.selectedFavorites.has(favorite.id) }"
           class="bg-white/90 backdrop-blur-sm rounded-xl border border-blue-100 hover:border-blue-300 hover:shadow-md transition-all duration-300 overflow-hidden">
        <!-- 移除图片与相对定位容器，改为内容区顶部的控制行 -->
        <div class="p-6">
          <div class="flex items-center justify-between mb-3">
            <label class="cursor-pointer">
              <input type="checkbox" :checked="store.selectedFavorites.has(favorite.id)" @change="store.toggleFavoriteSelection(favorite.id)" class="sr-only">
              <div :class="{ 'bg-blue-600 border-blue-600': store.selectedFavorites.has(favorite.id), 'bg-transparent border-slate-400': !store.selectedFavorites.has(favorite.id) }"
                   class="w-5 h-5 border-2 rounded flex items-center justify-center transition-colors">
                <i v-if="store.selectedFavorites.has(favorite.id)" class="fas fa-check text-white text-xs"></i>
              </div>
            </label>
            <span :class="store.getFavoriteTypeColor(favorite.type)" class="px-2 py-1 rounded-full text-xs font-medium">
              {{ store.getFavoriteTypeName(favorite.type) }}
            </span>
          </div>

          <div class="mb-4">
            <h3 class="text-lg font-semibold text-slate-800 mb-2">{{ store.getFavoriteTitle(favorite) }}</h3>
            <p class="text-slate-600 text-sm line-clamp-3 leading-relaxed mb-3">{{ store.getFavoriteDescription(favorite) }}</p>

            <div v-if="store.getFavoriteTags(favorite).length > 0" class="flex flex-wrap gap-2 mb-3">
              <span v-for="tag in store.getFavoriteTags(favorite).slice(0, 3)" :key="tag"
                    class="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs border border-blue-200">{{ tag }}</span>
              <span v-if="store.getFavoriteTags(favorite).length > 3" class="px-2 py-1 bg-slate-100 text-slate-600 rounded-full text-xs border border-slate-200">
                +{{ store.getFavoriteTags(favorite).length - 3 }}
              </span>
            </div>

            <div v-if="favorite.notes" class="mb-3 p-3 bg-blue-50 rounded-lg border border-blue-100">
              <p class="text-xs text-slate-600 mb-1"><i class="fas fa-sticky-note mr-1"></i> 我的备注</p>
              <p class="text-sm text-slate-700">{{ favorite.notes }}</p>
            </div>
          </div>

          <div class="flex items-center justify-between text-xs text-slate-500 pt-4 border-t border-blue-100">
            <span>收藏于 {{ store.formatDate(favorite.favoriteDate) }}</span>
            <div class="flex space-x-2">
              <button @click="store.viewFavoriteItem(favorite)" class="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors cursor-pointer" title="查看详情">
                <i class="fas fa-eye"></i>
              </button>
              <button @click="store.editFavoriteNotes(favorite)" class="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors cursor-pointer" title="编辑备注">
                <i class="fas fa-edit"></i>
              </button>
              <button @click="store.shareFavorite(favorite)" class="p-1.5 text-slate-500 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors cursor-pointer" title="分享">
                <i class="fas fa-share"></i>
              </button>
              <button @click="store.removeFavorite(favorite.id)" class="p-1.5 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors cursor-pointer" title="取消收藏">
                <i class="fas fa-heart-broken"></i>
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>

    <!-- 空状态 -->
    <div v-else class="text-center py-16">
      <div class="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6 border border-blue-100">
        <i class="fas fa-heart text-4xl text-blue-600"></i>
      </div>
      <h3 class="text-xl font-semibold text-slate-800 mb-2">还没有收藏内容</h3>
      <p class="text-slate-600 mb-6">开始收藏您喜欢的灵感、角色和场景吧</p>
      <button @click="store.activeTab = 'inspiration'" class="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-6 py-3 rounded-lg transition-colors cursor-pointer !rounded-button whitespace-nowrap shadow-sm hover:shadow">
        <i class="fas fa-lightbulb mr-2"></i> 浏览灵感库
      </button>
    </div>
  </div>
</template>
<script setup lang="ts">
import { useAppStore } from '../../store/useAppStore';
const store = useAppStore();
</script>
