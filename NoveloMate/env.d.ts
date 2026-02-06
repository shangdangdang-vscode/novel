/// <reference types="vite/client" />

// Vue SFC 模块声明，解决 TS 对 .vue 组件默认导出的识别问题
declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}
