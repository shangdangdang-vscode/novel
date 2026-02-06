import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';

export const useAppStore = defineStore('app', () => {
  const router = useRouter();
  
  // 鉴权
  const isLoggedIn = ref<boolean>(localStorage.getItem('isLoggedIn') === 'true');
  const currentUser = ref<{ email?: string } | null>(null);
  // 全局 UI
  const activeTab = ref('inspiration');
  const sidebarCollapsed = ref(false);
  const showExportModal = ref(false);
  const showUserMenu = ref(false);

  // 写作
  const activeChapter = ref(0);
  const chapterContent = ref('');
  const wordCount = computed(() => chapterContent.value.length);

  // 灵感与弹窗
  const showInspirationEditor = ref(false);
  const showInspirationDetail = ref(false);
  const showDeleteConfirm = ref(false);
  const showAdvancedSearch = ref(false);
  const showProfileModal = ref(false);

  const currentInspiration = ref<any>({
    id: null,
    title: '',
    content: '',
    tags: [] as string[],
    date: '',
    lastModified: ''
  });
  const viewingInspiration = ref<any>({});
  const deletingId = ref<number | null>(null);

  // 编辑器-新增标签输入
  const newTag = ref('');

  // AI 扩展
  const aiExpandedContent = ref('');
  const expandingContent = ref(false);
  const expandHistory = ref<{ type: string; content: string; preview: string; timestamp: string }[]>([]);
  const expansionTypes = [
    { type: 'character', title: '角色发展', icon: 'fas fa-user-friends', description: '深入挖掘角色性格、背景和动机' },
    { type: 'plot', title: '剧情拓展', icon: 'fas fa-route', description: '扩展故事情节，增加转折和悬念' },
    { type: 'worldbuilding', title: '世界构建', icon: 'fas fa-globe', description: '丰富世界观设定和环境描述' },
    { type: 'scene', title: '场景描写', icon: 'fas fa-camera', description: '增强场景氛围和视觉效果' },
    { type: 'dialogue', title: '对话扩展', icon: 'fas fa-comments', description: '添加生动的对话和互动' },
    { type: 'conflict', title: '冲突升级', icon: 'fas fa-fire', description: '加强戏剧冲突和紧张感' }
  ];

  // 搜索
  const searchQuery = ref('');
  const searchLoading = ref(false);
  const selectedTag = ref('');
  const dateRange = ref('');
  const similarityThreshold = ref(0.7);
  const searchSuggestions = ref<string[]>([]);
  const currentSort = ref('按相关性排序');
  const similarInspirations = ref<any[]>([]);

  // 导航/侧栏
  const navigation = [
    { key: 'inspiration', name: '灵感库', icon: 'fas fa-lightbulb' },
    { key: 'worldbuilding', name: '世界观', icon: 'fas fa-globe' },
    { key: 'writing', name: '创作面板', icon: 'fas fa-pen-fancy' },
    { key: 'visualization', name: '关系图谱', icon: 'fas fa-project-diagram' },
    { key: 'projects', name: '作品管理', icon: 'fas fa-folder-open' }
  ];
  const sidebarItems = [
    { key: 'recent-projects', name: '最近项目', icon: 'fas fa-clock' },
    { key: 'favorites', name: '收藏夹', icon: 'fas fa-star' },
    { key: 'trash', name: '回收站', icon: 'fas fa-trash' },
    { key: 'settings', name: '设置', icon: 'fas fa-cog' }
  ];

  // 数据（与原始一致）
  const inspirations = ref<any[]>([
    { id: 1, title: '星际考古学家的发现', description: '在遥远的边境星球上，一位年轻的考古学家发现了一个神秘的古代遗迹，里面隐藏着能够改变整个银河系命运的秘密...', tags: ['科幻', '冒险', '考古'], date: '2024-01-15', image: 'https://readdy.ai/api/search-image?query=young%20female%20archaeologist%20discovering%20ancient%20alien%20ruins%20on%20distant%20planet%20with%20glowing%20artifacts%20mysterious%20technology%20futuristic%20setting%20space%20exploration%20clean%20background&width=400&height=240&seq=inspiration1&orientation=landscape' },
    { id: 2, title: '魔法学院的禁忌图书馆', description: '在魔法学院的地下深处，有一座被封印的图书馆，里面收藏着被禁止的黑暗魔法书籍。一个好奇的学生意外闯入...', tags: ['奇幻', '魔法', '学院'], date: '2024-01-12', image: 'https://readdy.ai/api/search-image?query=mysterious%20magical%20library%20underground%20with%20floating%20books%20glowing%20spells%20ancient%20tomes%20candlelight%20fantasy%20setting%20magical%20atmosphere%20clean%20background&width=400&height=240&seq=inspiration2&orientation=landscape' },
    { id: 3, title: '时间旅行者的困境', description: '一位科学家发明了时间机器，但每次穿越都会产生意想不到的后果，改变历史的同时也改变了自己的命运...', tags: ['科幻', '时间旅行', '悬疑'], date: '2024-01-10', image: 'https://readdy.ai/api/search-image?query=scientist%20with%20time%20machine%20device%20glowing%20portal%20temporal%20energy%20swirling%20lights%20futuristic%20laboratory%20sci-fi%20setting%20clean%20background&width=400&height=240&seq=inspiration3&orientation=landscape' },
    { id: 4, title: '龙族守护者的传说', description: '在古老的王国中，龙族与人类签订了守护契约。当黑暗势力威胁大陆时，最后一位龙族守护者必须觉醒...', tags: ['奇幻', '龙族', '守护者'], date: '2024-01-08', image: 'https://readdy.ai/api/search-image?query=majestic%20dragon%20guardian%20with%20human%20warrior%20ancient%20kingdom%20fantasy%20landscape%20magical%20bond%20protective%20aura%20epic%20fantasy%20setting%20clean%20background&width=400&height=240&seq=inspiration4&orientation=landscape' },
    { id: 5, title: '虚拟现实的陷阱', description: '在2045年，虚拟现实技术已经高度发达。一群玩家发现自己被困在游戏中，必须完成最终任务才能回到现实...', tags: ['科幻', '虚拟现实', '游戏'], date: '2024-01-05', image: 'https://readdy.ai/api/search-image?query=virtual%20reality%20game%20world%20digital%20landscape%20cyber%20environment%20futuristic%20gaming%20interface%20neon%20lights%20virtual%20players%20clean%20background&width=400&height=240&seq=inspiration5&orientation=landscape' },
    { id: 6, title: '海底城市的秘密', description: '深海探险家在马里亚纳海沟发现了一座古老的海底城市，里面居住着高度文明的海洋生物，它们拥有超越人类的科技...', tags: ['科幻', '海洋', '探险'], date: '2024-01-03', image: 'https://readdy.ai/api/search-image?query=underwater%20ancient%20city%20deep%20ocean%20mysterious%20civilization%20sea%20creatures%20advanced%20technology%20bioluminescent%20lights%20marine%20fantasy%20clean%20background&width=400&height=240&seq=inspiration6&orientation=landscape' }
  ]);

  const chapters = [
    { title: '第一章：觉醒', summary: '主角发现自己的特殊能力' },
    { title: '第二章：初试', summary: '第一次使用能力的经历' },
    { title: '第三章：危机', summary: '遭遇强大的敌人' },
    { title: '第四章：成长', summary: '能力得到进一步提升' }
  ];
  const characters = [
    { id: 1, name: '艾莉娅·星辰', role: '主角，星际考古学家' },
    { id: 2, name: '马库斯·雷恩', role: '导师，资深探险家' },
    { id: 3, name: '泽菲尔', role: '神秘的古代AI' },
    { id: 4, name: '卡拉·维克', role: '反派，星际军阀' }
  ];
  const timelineEvents = [
    { title: '神秘遗迹的发现', description: '艾莉娅在边境星球发现古代遗迹', chapter: '第一章' },
    { title: '古代AI的觉醒', description: '泽菲尔从沉睡中苏醒，与艾莉娅建立联系', chapter: '第二章' },
    { title: '星际军阀的追击', description: '卡拉·维克派遣舰队追捕艾莉娅', chapter: '第三章' },
    { title: '导师的牺牲', description: '马库斯为保护艾莉娅而牺牲', chapter: '第四章' }
  ];
  const projects = ref<any[]>([
    { id: 1, title: '星际考古师传奇', description: '一个关于星际考古学家发现古代文明秘密的科幻冒险故事，充满了神秘的外星科技和惊险的太空探险。', status: '进行中', wordCount: '45,000', lastModified: '2024-01-15', cover: 'https://readdy.ai/api/search-image?query=space%20archaeologist%20exploring%20alien%20ruins%20futuristic%20setting%20sci-fi%20adventure%20book%20cover%20design%20clean%20background&width=300&height=200&seq=project1&orientation=landscape' },
    { id: 2, title: '魔法学院编年史', description: '在一所神秘的魔法学院中，学生们学习各种魔法技能，同时面临着来自黑暗势力的威胁。', status: '草稿', wordCount: '23,000', lastModified: '2024-01-12', cover: 'https://readdy.ai/api/search-image?query=magical%20academy%20castle%20with%20students%20learning%20spells%20fantasy%20setting%20book%20cover%20design%20clean%20background&width=300&height=200&seq=project2&orientation=landscape' },
    { id: 3, title: '时间旅行者日记', description: '一位科学家通过时间旅行改变历史，但每次穿越都带来意想不到的后果和道德困境。', status: '已完成', wordCount: '78,000', lastModified: '2024-01-10', cover: 'https://readdy.ai/api/search-image?query=time%20traveler%20with%20temporal%20portal%20swirling%20energy%20sci-fi%20concept%20book%20cover%20design%20clean%20background&width=300&height=200&seq=project3&orientation=landscape' }
  ]);

  // 收藏夹
  const favorites = ref<any[]>([
    { id: 'fav_1', type: 'inspiration', item: null, favoriteDate: '2024-01-16', notes: '很有潜力的科幻设定，可以扩展成长篇小说' },
    { id: 'fav_2', type: 'character', item: { id: 'char_1', name: '艾莉娅·星辰', role: '主角', description: '22岁的星际考古学家，拥有敏锐直觉和探索精神', tags: ['主角', '考古学家', '科幻'], image: 'https://readdy.ai/api/search-image?query=young%20female%20space%20archaeologist%20character%20portrait%20futuristic%20outfit%20determined%20expression%20sci-fi%20setting%20clean%20background&width=300&height=300&seq=char1&orientation=squarish' }, favoriteDate: '2024-01-14', notes: '主角设定很完整，性格鲜明' },
    { id: 'fav_3', type: 'inspiration', item: null, favoriteDate: '2024-01-13', notes: '魔法学院的设定可以借鉴' },
    { id: 'fav_4', type: 'project', item: null, favoriteDate: '2024-01-11', notes: '时间旅行的逻辑处理值得学习' },
    { id: 'fav_5', type: 'scene', item: { id: 'scene_1', title: '古代遗迹初探', description: '主角第一次进入神秘遗迹的场景描写，充满紧张感和神秘氛围', content: '双子恒星的光芒透过遗迹入口投射进来，在古老的金属表面形成斑驳的光影。艾莉娅小心翼翼地踏入这个沉寂了千年的空间，每一步都在寂静中回响...', tags: ['场景', '遗迹', '探险'], image: 'https://readdy.ai/api/search-image?query=ancient%20alien%20ruins%20interior%20mysterious%20atmosphere%20glowing%20symbols%20futuristic%20archaeology%20exploration%20scene%20clean%20background&width=400&height=240&seq=scene1&orientation=landscape' }, favoriteDate: '2024-01-09', notes: '氛围营造很好的场景' }
  ]);
  favorites.value.forEach(f => {
    if (f.type === 'inspiration' && f.item === null) {
      if (f.id === 'fav_1') f.item = inspirations.value[0];
      if (f.id === 'fav_3') f.item = inspirations.value[1];
    }
    if (f.type === 'project' && f.item === null) {
      f.item = projects.value[2];
    }
  });

  // 计算
  const sortedRecentProjects = computed(() => [...projects.value].sort((a, b) => +new Date(b.lastModified) - +new Date(a.lastModified)));
  const projectsInProgress = computed(() => projects.value.filter(p => p.status === '进行中'));
  const completedProjects = computed(() => projects.value.filter(p => p.status === '已完成'));
  const totalWordCount = computed(() => projects.value.reduce((t, p) => t + parseInt(p.wordCount.replace(/,/g, '')), 0).toLocaleString());
  const allTags = computed(() => {
    const s = new Set<string>();
    inspirations.value.forEach(i => i.tags.forEach((t: string) => s.add(t)));
    return Array.from(s).sort();
  });

  const getRelatedCount = (inspiration: any) =>
    inspirations.value.filter(item => item.id !== inspiration.id && item.tags.some((t: string) => inspiration.tags.includes(t))).length;

  const filteredInspirations = computed(() => {
    let filtered = [...inspirations.value];
    if (searchQuery.value.trim()) {
      const q = searchQuery.value.toLowerCase().trim();
      filtered = filtered.map(i => {
        const titleMatch = i.title.toLowerCase().includes(q);
        const descMatch = i.description.toLowerCase().includes(q);
        const contentMatch = i.content && i.content.toLowerCase().includes(q);
        const tagMatch = i.tags.some((t: string) => t.toLowerCase().includes(q));
        let matchScore = 0;
        if (titleMatch) matchScore += 0.4;
        if (descMatch) matchScore += 0.3;
        if (contentMatch) matchScore += 0.2;
        if (tagMatch) matchScore += 0.1;
        return { ...i, matchScore, isHighlighted: matchScore > 0 };
      }).filter((x: any) => x.matchScore > 0);
      filtered.sort((a: any, b: any) => b.matchScore - a.matchScore);
    }
    if (selectedTag.value) filtered = filtered.filter(i => i.tags.includes(selectedTag.value));
    if (dateRange.value) {
      const now = new Date();
      const filterDate = new Date();
      switch (dateRange.value) {
        case 'today': filterDate.setHours(0, 0, 0, 0); break;
        case 'week': filterDate.setDate(now.getDate() - 7); break;
        case 'month': filterDate.setMonth(now.getMonth() - 1); break;
        case 'year': filterDate.setFullYear(now.getFullYear() - 1); break;
      }
      filtered = filtered.filter(i => new Date(i.date) >= filterDate);
    }
    return filtered.map(i => ({ ...i, relatedCount: getRelatedCount(i) }));
  });

  // 常量
  const commonTags = ['科幻', '奇幻', '悬疑', '爱情', '冒险', '历史', '都市', '校园', '职场', '魔法', '武侠', '玄幻'];
  const inspirationTemplates = [
    { name: '角色设定', icon: 'fas fa-user', content: '【角色姓名】：\n\n【基本信息】：\n年龄：\n职业：\n外貌特征：\n\n【性格特征】：\n\n【背景故事】：\n\n【特殊能力/技能】：\n\n【人际关系】：\n\n【角色弧光】：' },
    { name: '世界观设定', icon: 'fas fa-globe', content: '【世界名称】：\n\n【时代背景】：\n\n【地理环境】：\n\n【社会结构】：\n\n【科技/魔法体系】：\n\n【历史事件】：\n\n【文化特色】：\n\n【重要地点】：' },
    { name: '剧情大纲', icon: 'fas fa-book', content: '【故事主题】：\n\n【核心冲突】：\n\n【主要情节】：\n起：\n承：\n转：\n合：\n\n【关键转折点】：\n\n【高潮部分】：\n\n【结局设想】：' },
    { name: '场景描述', icon: 'fas fa-camera', content: '【场景名称】：\n\n【时间】：\n\n【地点】：\n\n【环境描述】：\n\n【氛围营造】：\n\n【重要道具】：\n\n【相关角色】：\n\n【剧情作用】：' }
  ];

  // 方法（导航/通用）
  const handleSidebarClick = (key: string) => { activeTab.value = key; if (key === 'favorites') initializeFavorites(); };
  const openProject = (project: any) => { activeTab.value = 'writing'; console.log('打开项目:', project.title); };
  const quickPreview = (project: any) => console.log('预览项目:', project.title);
  const shareProject = (project: any) => console.log('分享项目:', project.title);
  const showProjectMenu = (project: any) => console.log('显示项目菜单:', project.title);
  const formatDate = (ds: string) => {
    const date = new Date(ds); const now = new Date();
    const diffDays = Math.ceil(Math.abs(+now - +date) / (1000 * 60 * 60 * 24));
    if (diffDays === 0) return '今天';
    if (diffDays === 1) return '昨天';
    if (diffDays < 7) return `${diffDays} 天前`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} 周前`;
    return date.toLocaleDateString();
  };

  // 用户菜单
  const openProfile = () => { 
    showUserMenu.value = false; 
    showProfileModal.value = true;
  };
  const openAccountSettings = () => { showUserMenu.value = false; console.log('打开账户设置'); };
  const toggleTheme = () => { showUserMenu.value = false; console.log('切换主题'); };
  const openHelp = () => { showUserMenu.value = false; console.log('打开帮助文档'); };
  const openNotificationSettings = () => { showUserMenu.value = false; console.log('打开通知设置'); };
  const login = (payload: { email: string }) => {
    isLoggedIn.value = true;
    currentUser.value = { email: payload.email };
    localStorage.setItem('isLoggedIn', 'true');
  };
  const register = (payload: { email: string }) => {
    // 简单模拟注册后直接登录
    login(payload);
  };
  const logout = () => {
    showUserMenu.value = false;
    isLoggedIn.value = false;
    currentUser.value = null;
    localStorage.removeItem('isLoggedIn');
    console.log('用户退出登录');
    // 跳转到登录页面
    router.push({ name: 'login' });
  };

  // 灵感编辑/查看
  const openInspirationEditor = () => { showInspirationEditor.value = true; };
  const closeInspirationEditor = () => { showInspirationEditor.value = false; currentInspiration.value = { id: null, title: '', content: '', tags: [], date: '', lastModified: '' }; newTag.value = ''; };
  const editInspiration = (i: any) => { currentInspiration.value = { ...i, content: i.content || i.description || '' }; showInspirationDetail.value = false; showInspirationEditor.value = true; };
  const viewInspiration = (i: any) => { viewingInspiration.value = i; showInspirationDetail.value = true; aiExpandedContent.value = ''; expandHistory.value = []; };

  // 标签方法
  const addTag = () => { const t = newTag.value.trim(); if (t && !currentInspiration.value.tags.includes(t)) currentInspiration.value.tags.push(t); newTag.value = ''; };
  const addCommonTag = (tag: string) => { if (!currentInspiration.value.tags.includes(tag)) currentInspiration.value.tags.push(tag); };
  const removeTag = (index: number) => { currentInspiration.value.tags.splice(index, 1); };

  // AI 扩展
  const generateExpandedContent = (type: string, i: any) => {
    const base = i?.description || i?.content || '';
    switch (type) {
      case 'character': return `<h5 style="color: #a855f7; margin-bottom: 12px;">角色深度分析</h5>
<p><strong>主角心理状态：</strong>在这个关键时刻，主角内心充满了矛盾。一方面对未知的发现感到兴奋，另一方面又对可能带来的危险感到担忧。</p>
<p><strong>性格特征展现：</strong>通过这个事件，我们可以看到主角具有强烈的好奇心和冒险精神，同时也展现出谨慎和理性的一面。</p>
<p><strong>背景故事关联：</strong>这个发现让主角回想起童年时期听到的古老传说，那些被认为是神话的故事或许都是真实的...</p>`;
      case 'plot': return `<h5 style="color: #a855f7; margin-bottom: 12px;">剧情深度拓展</h5>
<p><strong>情节发展：</strong>就在主角以为一切都在掌控之中时，意外的发现让整个局势发生了翻天覆地的变化。</p>
<p><strong>转折点设置：</strong>正当探索进入关键阶段，神秘的能量波动引起了不明势力的注意。远在数光年外的监测站收到了异常信号...</p>
<p><strong>悬念铺设：</strong>这个发现不仅仅是一个科学突破，它背后隐藏的真相将彻底颠覆人们对宇宙的认知。但代价是什么？</p>`;
      case 'worldbuilding': return `<h5 style="color: #a855f7; margin-bottom: 12px;">世界观深度构建</h5>
<p><strong>环境描述：</strong>这颗边境星球位于银河系边缘，双子恒星的光芒为天空染上了奇异的紫橙色彩。稀薄的大气中飘荡着微细的水晶颗粒，在阳光下闪闪发光。</p>
<p><strong>文明背景：</strong>根据初步分析，这个古代文明的科技水平远超当前人类文明至少一千年。他们似乎掌握了空间折叠和时间操控技术。</p>
<p><strong>社会结构：</strong>考古证据显示，这是一个高度发达的和谐社会，没有战争痕迹，所有建筑都体现出艺术与科技的完美融合。</p>`;
      case 'scene': return `<h5 style="color: #a855f7; margin-bottom: 12px;">场景氛围营造</h5>
<p><strong>视觉描写：</strong>古老的遗迹在双子恒星的照耀下散发着幽蓝色的微光，精美的雕刻在光影交错中仿佛活了过来。空气中弥漫着一股淡淡的臭氧味道，那是能量场活跃的标志。</p>
<p><strong>听觉营造：</strong>除了防护服内传来的呼吸声和心跳声，四周异常安静。偶尔传来的金属共鸣声在空旷的遗迹中回荡，创造出一种神秘而庄严的氛围。</p>
<p><strong>触觉感受：</strong>通过防护服，可以感受到古代金属表面的温度异常，仿佛其中蕴含着某种未知的能量源。</p>`;
      case 'dialogue': return `<h5 style="color: #a855f7; margin-bottom: 12px;">对话场景扩展</h5>
<p><strong>内心独白：</strong>"这不可能...这些符号和我在地球古籍中看到的竟然如此相似。难道..."艾莉娅的声音在通讯器中颤抖着。</p>
<p><strong>团队交流：</strong></p>
<p>"我们可能找到了传说中的'创世者遗迹'。"</p>
<p>通讯频道陷入了短暂的沉默。</p>`;
      case 'conflict': return `<h5 style="color: #a855f7; margin-bottom: 12px;">冲突升级设计</h5>
<p><strong>外部威胁：</strong>就在考古工作进入关键阶段时，轨道监测系统发现了三艘不明飞船正在接近星球。它们的能量信号显示这绝不是友善的访客。</p>
<p><strong>内在冲突：</strong>团队内部出现了分歧。一部分人主张立即撤离，将发现上报联邦；另一部分人则坚持认为应该继续深入探索，因为这可能是人类历史上最重要的发现。</p>
<p><strong>道德困境：</strong>如果这项发现落入错误的人手中，可能会引发银河系范围的冲突。但隐瞒发现又违背了科学家的职业操守...</p>`;
      default: return `<p>基于原始内容的扩展版本...</p><p>${base}</p><p>通过AI分析，我们可以进一步发展这个概念，加入更多的细节和深度...</p>`;
    }
  };
  const expandContent = (type: string) => {
    if (expandingContent.value) return;
    expandingContent.value = true;
    setTimeout(() => {
      const expandedText = generateExpandedContent(type, viewingInspiration.value);
      aiExpandedContent.value = expandedText;
      const history = { type: expansionTypes.find(t => t.type === type)?.title || type, content: expandedText, preview: expandedText.substring(0, 50) + '...', timestamp: new Date().toLocaleTimeString() };
      expandHistory.value.unshift(history);
      if (expandHistory.value.length > 5) expandHistory.value.pop();
      expandingContent.value = false;
    }, 2000);
  };
  const regenerateContent = () => {
    const currentType = expandHistory.value[0]?.type || '剧情拓展';
    const typeKey = expansionTypes.find(t => t.title === currentType)?.type || 'plot';
    expandContent(typeKey);
  };
  const saveExpandedContent = () => {
    if (aiExpandedContent.value && viewingInspiration.value.id) {
      const idx = inspirations.value.findIndex((x: any) => x.id === viewingInspiration.value.id);
      if (idx > -1) {
        inspirations.value[idx].content = aiExpandedContent.value;
        inspirations.value[idx].description = aiExpandedContent.value.replace(/<[^>]*>/g, '').substring(0, 150) + '...';
        inspirations.value[idx].lastModified = new Date().toISOString().split('T')[0];
        viewingInspiration.value = { ...inspirations.value[idx] };
      }
    }
  };
  const loadHistoryContent = (h: any) => { aiExpandedContent.value = h.content; };
  const copyExpandedContent = async () => {
    const html = aiExpandedContent.value || '';
    const text = html.replace(/<[^>]*>/g, '');
    try { await navigator.clipboard.writeText(text); console.log('内容已复制到剪贴板'); }
    catch {
      const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta);
      console.log('内容已复制到剪贴板');
    }
  };

  const deleteInspiration = (id: number) => { deletingId.value = id; showDeleteConfirm.value = true; };
  const confirmDelete = () => {
    const idx = inspirations.value.findIndex((x: any) => x.id === deletingId.value);
    if (idx > -1) inspirations.value.splice(idx, 1);
    showDeleteConfirm.value = false; deletingId.value = null;
  };

  const saveInspiration = () => {
    if (!currentInspiration.value.title.trim()) { alert('请输入灵感标题'); return; }
    const now = new Date().toISOString().split('T')[0];
    let saved: any;
    if (currentInspiration.value.id) {
      const idx = inspirations.value.findIndex((x: any) => x.id === currentInspiration.value.id);
      if (idx > -1) { inspirations.value[idx] = { ...currentInspiration.value, lastModified: now }; saved = inspirations.value[idx]; }
    } else {
      const plain = (currentInspiration.value.content || '').replace(/<[^>]*>/g, '');
      saved = { ...currentInspiration.value, id: Date.now(), date: now, lastModified: now, description: (plain || '').substring(0, 150) + '...' };
      inspirations.value.unshift(saved);
    }
    if (saved) setTimeout(() => generateAutoRecommendations(saved), 1000);
    closeInspirationEditor();
  };
  const generateAutoRecommendations = (n: any) => {
    const similar = inspirations.value.filter(item => {
      if (item.id === n.id) return false;
      let sim = 0;
      const commons = n.tags?.filter((t: string) => item.tags.includes(t)) || [];
      sim += commons.length * 0.3;
      const newWords = (n.description || '').toLowerCase().split(' ');
      const itemWords = (item.description || '').toLowerCase().split(' ');
      const commonWords = newWords.filter(w => itemWords.includes(w) && w.length > 3);
      sim += commonWords.length * 0.1;
      return sim > 0.2;
    }).slice(0, 4);
    if (similar.length > 0) { similarInspirations.value = similar.map(item => ({ ...item, similarity: Math.random() * 0.4 + 0.5 })); }
  };

  // 搜索相关
  const handleSearch = () => { searchLoading.value = true; setTimeout(() => { updateSearchSuggestions(); searchLoading.value = false; }, 500); };
  const updateSearchSuggestions = () => {
    const q = searchQuery.value.trim().toLowerCase();
    if (!q) { searchSuggestions.value = []; return; }
    const s = new Set<string>();
    inspirations.value.forEach(i => {
      i.tags.forEach((t: string) => { if (t.toLowerCase().includes(q) || q.includes(t.toLowerCase())) s.add(t); });
      const words = [...i.title.split(' '), ...i.description.split(' ')];
      words.forEach(w => { if (w.length > 2 && w.toLowerCase().includes(q)) s.add(w); });
    });
    searchSuggestions.value = Array.from(s).slice(0, 5);
  };
  const findSimilarInspirations = () => {
    const q = searchQuery.value.trim().toLowerCase();
    if (!q) { similarInspirations.value = []; return; }
    const similar = inspirations.value.map(i => {
      let sim = 0;
      if (i.title.toLowerCase().includes(q)) sim += 0.4;
      if (i.description.toLowerCase().includes(q)) sim += 0.3;
      i.tags.forEach((t: string) => { if (t.toLowerCase().includes(q)) sim += 0.2; });
      return { ...i, similarity: sim };
    }).filter(x => x.similarity >= similarityThreshold.value).sort((a, b) => b.similarity - a.similarity).slice(0, 4);
    similarInspirations.value = similar;
  };
  const clearSearch = () => { searchQuery.value = ''; searchSuggestions.value = []; similarInspirations.value = []; };
  const clearAllFilters = () => { searchQuery.value = ''; selectedTag.value = ''; dateRange.value = ''; searchSuggestions.value = []; similarInspirations.value = []; };
  const toggleAdvancedSearch = () => { showAdvancedSearch.value = !showAdvancedSearch.value; };
  const applySearchSuggestion = (s: string) => { searchQuery.value = s; handleSearch(); };
  const isTagHighlighted = (tag: string) => searchQuery.value.toLowerCase().includes(tag.toLowerCase()) || selectedTag.value === tag;
  const showRelatedInspirations = (i: any) => { selectedTag.value = i.tags[0] || ''; };
  const refreshSimilarInspirations = () => {
    if (searchQuery.value.trim()) findSimilarInspirations();
    else similarInspirations.value = inspirations.value.slice(0, 4).map(item => ({ ...item, similarity: Math.random() * 0.4 + 0.6 }));
  };
  const addToCurrentProject = (i: any) => console.log('添加到项目:', i.title);

  // 收藏夹
  const favoritesFilter = ref('all');
  const favoritesSort = ref('recent');
  const selectedFavorites = ref<Set<string>>(new Set());
  const favoritesSearchQuery = ref('');
  const showBatchActions = ref(false);
  const favoriteFilters = [
    { key: 'all', name: '全部', icon: 'fas fa-th' },
    { key: 'inspiration', name: '灵感', icon: 'fas fa-lightbulb' },
    { key: 'character', name: '角色', icon: 'fas fa-user' },
    { key: 'scene', name: '场景', icon: 'fas fa-camera' },
    { key: 'project', name: '作品', icon: 'fas fa-book' }
  ];
  const favoriteStats = computed(() => {
    const s = { total: favorites.value.length, inspirations: 0, characters: 0, scenes: 0, projects: 0 };
    favorites.value.forEach(f => {
      if (f.type === 'inspiration') s.inspirations++;
      else if (f.type === 'character') s.characters++;
      else if (f.type === 'scene') s.scenes++;
      else if (f.type === 'project') s.projects++;
    });
    return s;
  });
  const getFavoriteTitle = (f: any) => f.item.title || f.item.name || '未命名';
  const getFavoriteDescription = (f: any) => f.item.description || f.item.content || f.notes || '';
  const getFavoriteTags = (f: any) => f.item.tags || [];
  const getFavoriteImage = (f: any) => {
    if (f.item.image) return f.item.image;
    if (f.item.cover) return f.item.cover;
    const q = encodeURIComponent(`${f.type} placeholder creative writing content favorite item clean background`);
    return `https://readdy.ai/api/search-image?query=${q}&width=400&height=240&seq=fav${f.id}&orientation=landscape`;
  };
  const getFavoriteTypeName = (t: string) => ({ inspiration: '灵感', character: '角色', scene: '场景', project: '作品' } as any)[t] || t;
  const getFavoriteTypeColor = (t: string) =>
    ({ inspiration: 'bg-yellow-600/20 text-yellow-300', character: 'bg-green-600/20 text-green-300', scene: 'bg-blue-600/20 text-blue-300', project: 'bg-purple-600/20 text-purple-300' } as any)[t] || 'bg-gray-600/20 text-gray-300';

  const filteredFavorites = computed(() => {
    let filtered = [...favorites.value];
    if (favoritesFilter.value !== 'all') filtered = filtered.filter(f => f.type === favoritesFilter.value);
    if (favoritesSearchQuery.value.trim()) {
      const q = favoritesSearchQuery.value.toLowerCase();
      filtered = filtered.filter(f => {
        const title = getFavoriteTitle(f).toLowerCase();
        const desc = getFavoriteDescription(f).toLowerCase();
        const tags = getFavoriteTags(f).join(' ').toLowerCase();
        return title.includes(q) || desc.includes(q) || tags.includes(q);
      });
    }
    filtered.sort((a, b) => {
      switch (favoritesSort.value) {
        case 'recent': return +new Date(b.favoriteDate) - +new Date(a.favoriteDate);
        case 'name': return getFavoriteTitle(a).localeCompare(getFavoriteTitle(b));
        case 'type': return a.type.localeCompare(b.type);
        default: return 0;
      }
    });
    return filtered;
  });

  const initializeFavorites = () => {};
  const toggleFavoriteSelection = (id: string) => { if (selectedFavorites.value.has(id)) selectedFavorites.value.delete(id); else selectedFavorites.value.add(id); };
  const selectAllFavorites = () => { filteredFavorites.value.forEach(f => selectedFavorites.value.add(f.id)); };
  const clearFavoriteSelection = () => { selectedFavorites.value.clear(); showBatchActions.value = false; };
  const removeFavorite = (id: string) => { const idx = favorites.value.findIndex(f => f.id === id); if (idx > -1) favorites.value.splice(idx, 1); selectedFavorites.value.delete(id); };
  const batchRemoveFavorites = () => { const toRemove = Array.from(selectedFavorites.value); favorites.value = favorites.value.filter(f => !toRemove.includes(f.id)); clearFavoriteSelection(); };
  const batchExportFavorites = () => { const selected = favorites.value.filter(f => selectedFavorites.value.has(f.id)); console.log('导出收藏:', selected); };
  const viewFavoriteItem = (f: any) => { if (f.type === 'inspiration') viewInspiration(f.item); else if (f.type === 'project') openProject(f.item); };
  const editFavoriteNotes = (f: any) => { const nn = window.prompt('编辑备注:', f.notes || ''); if (nn !== null) { const idx = favorites.value.findIndex(x => x.id === f.id); if (idx > -1) favorites.value[idx].notes = nn; } };
  const shareFavorite = (f: any) => console.log('分享收藏:', f);

  return {
    // 状态
    isLoggedIn, currentUser,
    activeTab, sidebarCollapsed, showExportModal, showUserMenu,
    activeChapter, chapterContent, wordCount,
    showInspirationEditor, showInspirationDetail, showDeleteConfirm, showAdvancedSearch, showProfileModal,
    currentInspiration, viewingInspiration, deletingId, newTag,
    aiExpandedContent, expandingContent, expandHistory, expansionTypes,
    searchQuery, searchLoading, selectedTag, dateRange, similarityThreshold, searchSuggestions, currentSort,
    similarInspirations,
    navigation, sidebarItems,
    inspirations, chapters, characters, timelineEvents, projects,
    favorites, favoritesFilter, favoritesSort, selectedFavorites, favoritesSearchQuery, showBatchActions,
    // 计算
    sortedRecentProjects, projectsInProgress, completedProjects, totalWordCount,
    allTags, filteredInspirations, favoriteStats, filteredFavorites,
    // 常量
    commonTags, inspirationTemplates, favoriteFilters,
    // 方法
    handleSidebarClick, openProject, quickPreview, shareProject, showProjectMenu, formatDate,
    openProfile, openAccountSettings, toggleTheme, openHelp, openNotificationSettings,
    login, register, logout,
    openInspirationEditor, closeInspirationEditor, editInspiration, viewInspiration,
    addTag, addCommonTag, removeTag,
    expandContent, regenerateContent, saveExpandedContent, loadHistoryContent, copyExpandedContent,
    deleteInspiration, confirmDelete, saveInspiration,
    handleSearch, updateSearchSuggestions, findSimilarInspirations, clearSearch, clearAllFilters, toggleAdvancedSearch, applySearchSuggestion,
    isTagHighlighted, showRelatedInspirations, refreshSimilarInspirations, addToCurrentProject,
    initializeFavorites, toggleFavoriteSelection, selectAllFavorites, clearFavoriteSelection, removeFavorite,
    batchRemoveFavorites, batchExportFavorites, viewFavoriteItem, editFavoriteNotes, shareFavorite,
    getFavoriteTitle, getFavoriteDescription, getFavoriteTags, getFavoriteImage, getFavoriteTypeName, getFavoriteTypeColor
  };
});
