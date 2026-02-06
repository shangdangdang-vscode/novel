<template>
  <aside :class="{ 'w-64': !store.sidebarCollapsed, 'w-16': store.sidebarCollapsed }"
         class="bg-white/90 backdrop-blur-sm border-r border-blue-100 transition-all duration-300 min-h-screen">
    <div class="p-4">
      <button @click="store.sidebarCollapsed = !store.sidebarCollapsed"
              class="w-full flex items-center justify-center p-2 text-gray-600 hover:text-gray-800 transition-colors cursor-pointer !rounded-button whitespace-nowrap">
        <i :class="store.sidebarCollapsed ? 'fas fa-chevron-right' : 'fas fa-chevron-left'"></i>
      </button>
      <div v-if="!store.sidebarCollapsed" class="mt-6 space-y-2">
        <div v-for="(item, index) in store.sidebarItems"
             :key="index"
             @click="store.handleSidebarClick(item.key)"
             :class="{ 'bg-blue-50 text-blue-700 border-blue-200': store.activeTab === item.key }"
             class="p-3 rounded-lg text-gray-600 hover:bg-blue-50 hover:text-blue-700 transition-colors cursor-pointer border border-transparent hover:border-blue-200">
          <i :class="item.icon" class="mr-3"></i>
          {{ item.name }}
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { useAppStore } from '../store/useAppStore';
const store = useAppStore();
</script>
