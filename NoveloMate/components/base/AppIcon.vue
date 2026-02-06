<template>
  <img
    v-if="src"
    :src="src"
    :alt="name"
    :class="[
      'inline-block select-none align-middle',
      sizeClass,
      rounded ? 'rounded' : ''
    ]"
    draggable="false"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{ name: string; size?: 'xs'|'sm'|'md'|'lg'|'xl'; rounded?: boolean }>();

const fileMap: Record<string, string> = {
  '下载': 'xiazai.png',
  '世界观': 'shijieguan.png',
  '作品管理': 'zuopinguanli.png',
  '保存': 'baocun.png',
  '关系图谱': 'guanxitupu.png',
  '创作面板': 'chuangzuomianban.png',
  '删除': 'shangchu.png',
  '剧情时间轴': 'juqingshijianzhou.png',
  '加号': 'jiahao.png',
  '复制': 'fuzhi.png',
  '搜索': 'sousuo.png',
  '灵感库': 'lingganku.png',
  '用户': 'yonghu.png',
  '编辑': 'bianji.png',
  '羽毛笔': 'yumaobi.png',
  '角色关系图': 'jueseguanxitu.png',
  '转发': 'zhuanfa.png',
  '高级搜索': 'gaojisousuo.png',
};

const src = computed(() => {
  const file = fileMap[props.name];
  if (!file) return '';
  try {
    return new URL(`../../img/${file}`, import.meta.url).href;
  } catch {
    return '';
  }
});

const sizeClass = computed(() => {
  switch (props.size) {
    case 'xs': return 'w-3 h-3';
    case 'sm': return 'w-4 h-4';
    case 'md': return 'w-5 h-5';
    case 'lg': return 'w-6 h-6';
    case 'xl': return 'w-8 h-8';
    default: return 'w-5 h-5';
  }
});
</script>
