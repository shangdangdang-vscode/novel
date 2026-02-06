# AI 小说创作助手

简述
- 使用 Vue 3 + Pinia + Tailwind CSS 构建的单页应用，将原始超大 SFC 拆分为可维护的组件与全局状态，保持样式与交互不变。

目录结构
- App.vue：应用骨架与视图/弹窗挂载
- main.ts：入口，注册 Pinia 与路由
- router/index.ts：保留空路由（当前用 activeTab 控制视图）
- store/useAppStore.ts：集中管理状态、计算属性与业务方法
- components/
  - TopNav.vue、Sidebar.vue
  - views/ 各主视图组件（Inspiration/Worldbuilding/Writing/Visualization/RecentProjects/Favorites/Projects）
  - modals/ 弹窗（InspirationEditor/Detail/DeleteConfirm/Export）
- styles/tailwind.css：引入 Tailwind
- 其余 Vite/Tailwind/PostCSS 配置与 index.html

运行
1. 安装依赖
   - npm install
2. 启动开发
   - npm run dev
   - 浏览器访问 http://localhost:5173 或 Vite 输出的端口
3. 生产构建
   - npm run build
   - npm run preview

技术栈
- Vue 3 组合式 API
- Pinia 状态管理
- Tailwind CSS 样式
- Vite 构建工具

注意事项
- 本项目保留了原页面所有视觉与交互逻辑；如需使用路由切换，可将 activeTab 迁移为路由视图映射。
- 若遇到剪贴板权限限制，复制功能将自动使用降级方案。
