<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h2 class="text-2xl font-bold text-slate-800">关系图谱</h2>
      <button v-if="selectedVisualizationProject && visualizationType"
              @click="exportVisualization"
              class="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 hover:text-slate-800 hover:bg-slate-100 hover:border-slate-300 transition-colors cursor-pointer !rounded-button whitespace-nowrap text-sm">
        <AppIcon name="下载" class="mr-2 inline-block" />导出图片
      </button>
    </div>

    <!-- 项目选择和类型选择 -->
    <div v-if="!selectedVisualizationProject || !visualizationType" class="space-y-6">
      <!-- 选择作品 -->
      <div v-if="!selectedVisualizationProject" class="bg-white/90 backdrop-blur-sm rounded-xl p-6 border border-blue-100 shadow-sm">
        <h3 class="text-lg font-semibold text-slate-800 mb-4">选择作品</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div v-for="project in store.projects" :key="project.id"
               @click="selectProjectForVisualization(project)"
               class="p-4 bg-blue-50/50 rounded-lg hover:bg-blue-100 cursor-pointer transition-colors border border-blue-200 hover:border-blue-300 shadow-sm">
            <h4 class="text-md font-semibold text-slate-800 mb-2">{{ project.title }}</h4>
            <p class="text-sm text-slate-600 line-clamp-2 mb-3">{{ project.description }}</p>
            <div class="flex items-center justify-between text-xs text-slate-500">
              <span>{{ project.wordCount }} 字</span>
              <span class="text-blue-600">选择此作品</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 选择图谱类型 -->
      <div v-if="selectedVisualizationProject && !visualizationType" class="bg-white/90 backdrop-blur-sm rounded-xl p-6 border border-blue-100 shadow-sm">
        <div class="flex items-center justify-between mb-6">
          <div>
            <h3 class="text-lg font-semibold text-slate-800">选择图谱类型</h3>
            <p class="text-sm text-slate-600 mt-1">当前作品：{{ selectedVisualizationProject.title }}</p>
          </div>
          <button @click="resetVisualizationSelection" class="px-3 py-1 text-sm text-slate-600 hover:text-slate-800 cursor-pointer">
            <i class="fas fa-arrow-left mr-1"></i>重新选择作品
          </button>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div @click="selectVisualizationType('character')" class="p-6 bg-blue-50/50 rounded-lg hover:bg-blue-100 cursor-pointer transition-colors border border-blue-200 hover:border-blue-300 text-center shadow-sm">
            <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 overflow-hidden">
              <AppIcon name="角色关系图" size="xl" />
            </div>
            <h4 class="text-lg font-semibold text-slate-800 mb-2">角色关系图</h4>
            <p class="text-sm text-slate-600">展示作品中角色之间的关系网络</p>
          </div>
          <div @click="selectVisualizationType('timeline')" class="p-6 bg-blue-50/50 rounded-lg hover:bg-blue-100 cursor-pointer transition-colors border border-blue-200 hover:border-blue-300 text-center shadow-sm">
            <div class="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4 overflow-hidden">
              <AppIcon name="剧情时间轴" size="xl" />
            </div>
            <h4 class="text-lg font-semibold text-slate-800 mb-2">剧情时间轴</h4>
            <p class="text-sm text-slate-600">按时间顺序展示剧情发展脉络</p>
          </div>
        </div>
      </div>
    </div>

    <!-- 图谱显示区域 -->
    <div v-if="selectedVisualizationProject && visualizationType" class="space-y-4">
      <!-- 当前选择信息 -->
      <div class="bg-white/90 backdrop-blur-sm rounded-xl p-4 border border-blue-100 shadow-sm">
        <div class="flex items-center justify-between">
          <div class="flex items-center space-x-4">
            <span class="text-sm text-slate-700">
              <i class="fas fa-book mr-2"></i>{{ selectedVisualizationProject.title }}
            </span>
            <span class="text-sm text-blue-600">
              <i :class="visualizationType === 'character' ? 'fas fa-users' : 'fas fa-timeline'" class="mr-2"></i>
              {{ visualizationType === 'character' ? '角色关系图' : '剧情时间轴' }}
            </span>
          </div>
          <button @click="resetVisualizationSelection" class="px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-700 hover:text-slate-800 hover:bg-slate-100 hover:border-slate-300 transition-colors cursor-pointer !rounded-button whitespace-nowrap">
            <i class="fas fa-arrow-left mr-1"></i>重新选择
          </button>
        </div>
      </div>

      <!-- 角色关系图 -->
      <div v-if="visualizationType === 'character'" class="bg-white/90 backdrop-blur-sm rounded-xl border border-blue-100 h-96 relative overflow-hidden shadow-sm">
        <div v-if="graphNodes.length > 0" class="absolute inset-0 p-4">
          <div class="w-full h-full relative">
            <!-- 连接线 -->
            <svg class="absolute inset-0 w-full h-full pointer-events-none">
              <defs>
                <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                  <polygon points="0 0, 10 3.5, 0 7" fill="#64748b" />
                </marker>
              </defs>
              <g v-for="edge in graphEdges" :key="`${edge.from}-${edge.to}`">
                <line :x1="edge.x1" :y1="edge.y1" :x2="edge.x2" :y2="edge.y2"
                      :stroke="edge.color" :stroke-width="edge.width"
                      stroke-dasharray="5,5" marker-end="url(#arrowhead)" />
                <text :x="(edge.x1 + edge.x2) / 2" :y="(edge.y1 + edge.y2) / 2 - 5"
                      class="text-xs fill-slate-600 text-center">{{ edge.label }}</text>
              </g>
            </svg>
            <!-- 节点 -->
            <div v-for="node in graphNodes" :key="node.id"
                 :style="{ left: node.x + 'px', top: node.y + 'px' }"
                 class="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-move"
                 @mousedown="startDrag($event, node)">
              <div :class="node.class"
                   class="w-16 h-16 rounded-full flex items-center justify-center border-2 transition-all hover:scale-110 shadow-md">
                <i :class="node.icon" class="text-white text-lg"></i>
              </div>
              <div class="text-xs text-slate-800 text-center mt-2 whitespace-nowrap bg-white/90 px-2 py-1 rounded shadow-sm border border-blue-100">
                {{ node.name }}
              </div>
            </div>
          </div>
        </div>
        <div v-else class="absolute inset-0 flex items-center justify-center">
          <div class="text-center">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p class="text-slate-600">正在生成角色关系图...</p>
          </div>
        </div>
      </div>

      <!-- 剧情时间轴 -->
      <div v-if="visualizationType === 'timeline'" class="bg-white/90 backdrop-blur-sm rounded-xl p-6 border border-blue-100 shadow-sm">
        <div v-if="timelineEvents.length > 0" class="relative">
          <div class="flex space-x-8 overflow-x-auto pb-4">
            <div v-for="(event, index) in timelineEvents" :key="index" class="flex-shrink-0 relative cursor-pointer">
              <div class="w-4 h-4 bg-blue-600 rounded-full mb-2 mx-auto shadow-sm"></div>
              <div class="w-48 bg-blue-50/50 rounded-lg p-3 hover:bg-blue-100 transition-colors border border-blue-200 shadow-sm">
                <h4 class="text-sm font-medium text-slate-800 mb-1">{{ event.title }}</h4>
                <p class="text-xs text-slate-600">{{ event.description }}</p>
                <span class="text-xs text-blue-600 mt-2 block">{{ event.chapter }}</span>
              </div>
              <div v-if="index < timelineEvents.length - 1" class="absolute top-2 left-full w-8 h-0.5 bg-blue-200"></div>
            </div>
          </div>
        </div>
        <div v-else class="flex items-center justify-center py-16">
          <div class="text-center">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p class="text-slate-600">正在生成剧情时间轴...</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// @ts-ignore 由 Vetur 的 Vue2 类型导致误报，项目为 Vue3
import { ref } from 'vue';
import { useAppStore } from '../../store/useAppStore';
import AppIcon from '../base/AppIcon.vue';
const store = useAppStore();

type Project = { id: string|number; title: string; description: string; wordCount: number };
type Node = { id: string|number; name: string; icon: string; class: string; x: number; y: number };
type Edge = { from: string|number; to: string|number; x1: number; y1: number; x2: number; y2: number; label: string; color: string; width: number };

const selectedVisualizationProject = ref<Project | null>(null);
const visualizationType = ref<'character'|'timeline'|null>(null);

const graphNodes = ref<Node[]>([]);
const graphEdges = ref<Edge[]>([]);
const timelineEvents = ref<{ title: string; description: string; chapter: string }[]>([]);

function selectProjectForVisualization(project: Project) { selectedVisualizationProject.value = project; }
function selectVisualizationType(type: 'character'|'timeline') {
  visualizationType.value = type;
  // 示例数据：进入类型后填充演示节点/时间轴
  if (type === 'character') {
    graphNodes.value = [
      { id: 1, name: '主角', icon: 'fas fa-user', class: 'bg-purple-500/40 border-purple-400', x: 200, y: 120 },
      { id: 2, name: '伙伴', icon: 'fas fa-user-friends', class: 'bg-blue-500/40 border-blue-400', x: 420, y: 220 },
    ];
    graphEdges.value = [
      { from: 1, to: 2, x1: 200, y1: 120, x2: 420, y2: 220, label: '同伴', color: '#94a3b8', width: 1.5 },
    ];
  } else {
    timelineEvents.value = [
      { title: '相遇', description: '主角与伙伴在遗迹相遇', chapter: '第1章' },
      { title: '试炼', description: '破解第一道机关', chapter: '第2章' },
    ];
  }
}
function resetVisualizationSelection() {
  if (visualizationType.value === 'character') { graphNodes.value = []; graphEdges.value = []; }
  if (visualizationType.value === 'timeline') { timelineEvents.value = []; }
  visualizationType.value = null;
  selectedVisualizationProject.value = null;
}

// 拖拽节点（最简实现）
let dragging: { node: Node; offsetX: number; offsetY: number } | null = null;
function startDrag(e: MouseEvent, node: Node) {
  dragging = { node, offsetX: e.clientX - node.x, offsetY: e.clientY - node.y };
  window.addEventListener('mousemove', onDrag);
  window.addEventListener('mouseup', endDrag);
}
function onDrag(e: MouseEvent) {
  if (!dragging) return;
  dragging.node.x = e.clientX - dragging.offsetX;
  dragging.node.y = e.clientY - dragging.offsetY;
  // 边位置可按需重算（此处示例不实时重算）
}
function endDrag() {
  window.removeEventListener('mousemove', onDrag);
  window.removeEventListener('mouseup', endDrag);
  dragging = null;
}

// 导出占位
function exportVisualization() {
  // 可集成 canvas/svg 导出；此处占位
  console.log('export visualization');
}
</script>