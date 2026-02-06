<template>
  <div class="space-y-6">
    <h2 class="text-2xl font-bold text-slate-800">世界观与角色生成</h2>

    <!-- 自适应高度，去掉固定 h-[800px] -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- 左侧：输入与导入 -->
      <div class="bg-white/90 backdrop-blur-sm rounded-xl p-6 border border-blue-100 shadow-sm">
        <h3 class="text-lg font-semibold text-slate-800 mb-4">生成方式选择</h3>

        <div class="grid grid-cols-2 gap-3 mb-6">
          <button @click="worldBuildingInputMode = 'manual'"
                  :class="worldBuildingInputMode === 'manual'
                    ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white border-blue-600 shadow-sm hover:from-blue-600 hover:to-blue-700'
                    : 'bg-white text-slate-700 border-blue-200 hover:border-blue-300 hover:text-slate-800'"
                  class="p-4 border rounded-lg text-sm transition-all duration-200">
            <!-- 用本地图片替换顶部图标：编辑.png -->
            <img src="../../img/bianji.png" alt="创作输入" class="h-6 w-6 mx-auto mb-2 object-contain opacity-80" />
            <div class="font-medium">创作输入</div>
            <div class="text-xs mt-1 opacity-75">手动输入创作内容</div>
          </button>
          <button @click="worldBuildingInputMode = 'import'"
                  :class="worldBuildingInputMode === 'import'
                    ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white border-blue-600 shadow-sm hover:from-blue-600 hover:to-blue-700'
                    : 'bg-white text-slate-700 border-blue-200 hover:border-blue-300 hover:text-slate-800'"
                  class="p-4 border rounded-lg text-sm transition-all duration-200">
            <!-- 用本地图片替换顶部图标：灵感库.png -->
            <img src="../../img/lingganku.png" alt="从灵感库导入" class="h-6 w-6 mx-auto mb-2 object-contain opacity-80" />
            <div class="font-medium">从灵感库导入</div>
            <div class="text-xs mt-1 opacity-75">选择已有灵感内容</div>
          </button>
        </div>

        <!-- 手动模式 -->
        <div v-if="worldBuildingInputMode === 'manual'" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">角色名称</label>
            <input type="text" placeholder="输入角色名称..."
                   class="w-full px-4 py-3 bg-white border border-blue-200 rounded-lg text-slate-700 placeholder-slate-400 focus:outline-none focus:border-blue-500 text-sm">
          </div>
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">基础设定</label>
            <textarea rows="6" placeholder="描述角色的基本信息、性格特征、背景故事..."
                      class="w-full px-4 py-3 bg-white border border-blue-200 rounded-lg text-slate-700 placeholder-slate-400 focus:outline-none focus:border-blue-500 resize-none text-sm"></textarea>
          </div>
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">世界观设定</label>
            <textarea rows="4" placeholder="描述故事发生的世界背景、时代设定、社会结构..."
                      class="w-full px-4 py-3 bg-white border border-blue-200 rounded-lg text-slate-700 placeholder-slate-400 focus:outline-none focus:border-blue-500 resize-none text-sm"></textarea>
          </div>
          <div class="pt-2">
            <button class="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white py-3 rounded-lg transition-colors cursor-pointer !rounded-button whitespace-nowrap font-medium shadow-sm hover:shadow">
              <i class="fas fa-magic mr-2"></i> 一键生成完整设定
            </button>
            <p class="text-xs text-slate-500 mt-2 text-center">AI 将基于您的输入生成详细的世界观和角色设定</p>
          </div>
        </div>

        <!-- 导入模式 -->
        <div v-if="worldBuildingInputMode === 'import'" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">选择灵感内容</label>
            <div class="max-h-80 overflow-y-auto space-y-2 bg-white rounded-lg p-3 border border-blue-100">
              <div v-for="ins in inspirations" :key="ins.id"
                   @click="selectInspiration(ins)"
                   :class="selectedInspiration && selectedInspiration.id === ins.id
                      ? 'bg-blue-50 border-blue-300'
                      : 'bg-white border-blue-200 hover:bg-blue-50'"
                   class="p-3 border rounded-lg cursor-pointer transition-colors">
                <div class="flex items-start justify-between mb-2">
                  <h4 class="text-sm font-medium text-slate-800 line-clamp-1">{{ ins.title }}</h4>
                  <div class="flex flex-wrap gap-1 ml-2">
                    <span v-for="tag in ins.tags.slice(0, 2)" :key="tag"
                          class="px-2 py-1 bg-blue-50 text-blue-700 rounded-full text-xs border border-blue-200">{{ tag }}</span>
                  </div>
                </div>
                <p class="text-xs text-slate-600 line-clamp-2">{{ ins.description }}</p>
              </div>
            </div>
            <div v-if="selectedInspiration" class="p-3 bg-blue-50 rounded-lg mt-2 border border-blue-200">
              <div class="text-sm font-medium text-slate-800 mb-1">已选择：{{ selectedInspiration.title }}</div>
              <p class="text-xs text-slate-600">{{ selectedInspiration.description.substring(0, 100) }}...</p>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-3 pt-2">
            <button class="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg transition-colors cursor-pointer !rounded-button whitespace-nowrap shadow-sm">
              <!-- AI 生成世界观 左侧图标：世界_白.png -->
              <img src="../../img/shijie_bai.png" alt="AI 生成世界观" class="w-4 h-4 mr-2 inline-block align-[-2px] object-contain" />
              AI 生成世界观
            </button>
            <button class="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-3 rounded-lg transition-colors cursor-pointer !rounded-button whitespace-nowrap shadow-sm">
              <!-- AI 生成角色 左侧图标：用户.png -->
              <img src="../../img/yonghu.png" alt="AI 生成角色" class="w-4 h-4 mr-2 inline-block align-[-2px] object-contain" />
              AI 生成角色
            </button>
          </div>
        </div>
      </div>

      <!-- 右侧：结果显示区 -->
      <div class="bg-white/90 backdrop-blur-sm rounded-xl p-6 border border-blue-100 shadow-sm">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-semibold text-slate-800">生成结果</h3>
          <div class="flex space-x-2">
            <!-- 用本地图片替换图标 -->
            <button class="p-2 text-slate-600 hover:text-slate-800 hover:bg-blue-50 rounded-lg border border-transparent hover:border-blue-200 transition-colors cursor-pointer !rounded-button whitespace-nowrap">
              <img src="../../img/fuzhi.png" alt="复制" class="w-5 h-5 object-contain" />
            </button>
            <button class="p-2 text-slate-600 hover:text-slate-800 hover:bg-blue-50 rounded-lg border border-transparent hover:border-blue-200 transition-colors cursor-pointer !rounded-button whitespace-nowrap">
              <img src="../../img/baocun.png" alt="保存" class="w-5 h-5 object-contain" />
            </button>
          </div>
        </div>
        <div class="bg-blue-50 rounded-lg p-4 h-full overflow-y-auto border border-blue-100">
          <div class="prose max-w-none">
            <h4 class="text-blue-700 mb-3">艾莉娅·星辰</h4>
            <div class="space-y-4 text-slate-700 text-sm">
              <div>
                <strong class="text-slate-800">基本信息：</strong>
                <p>年龄：22 岁，身高：165cm，职业：星际考古学家</p>
              </div>
              <div>
                <strong class="text-slate-800">性格特征：</strong>
                <p>好奇心强、勇敢无畏、有时过于冲动，对未知事物充满探索欲望。拥有敏锐的直觉和出色的分析能力。</p>
              </div>
              <div>
                <strong class="text-slate-800">背景故事：</strong>
                <p>出生于边境星球的考古世家，从小对古代文明遗迹充满兴趣。在一次考古发掘中意外发现了能够穿越时空的古代神器...</p>
              </div>
              <div>
                <strong class="text-slate-800">特殊能力：</strong>
                <p>能够感知古代文物的历史信息，在接触遗迹时会产生时空幻象，帮助她理解过去发生的事件。</p>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

type InspirationLite = { id: string|number; title: string; description: string; tags: string[] };
const worldBuildingInputMode = ref<'manual'|'import'>('manual');
const inspirations = ref<InspirationLite[]>([
  { id: 1, title: '古城遗迹', description: '失落文明中的神秘能量...', tags: ['遗迹','神秘'] },
  { id: 2, title: '王国纷争', description: '三大家族势力此消彼长...', tags: ['王室','权谋'] },
]);
const selectedInspiration = ref<InspirationLite | null>(null);
function selectInspiration(ins: InspirationLite) { selectedInspiration.value = ins; }
</script>