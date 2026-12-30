# CoreForge · PC 装机配置平台 + 数码商城

> 课程期末项目 · PC 装机配置网站 + 小米商城风格电商站
>
> 在线访问：https://zyxzyx-crypto.github.io/
> 商城入口：https://zyxzyx-crypto.github.io/#/shop

一个基于 **Vue 3 + Vite + Tailwind CSS + Three.js** 的单页应用（SPA），包含两大模块：

1. **PC 装机配置平台**（深色主题）：浏览 107 款硬件、按品牌/价格筛选、查看详情参数、按步骤组装整机、实时检查兼容性、查看 3D 机箱预览并生成 AI 点评与配置单。
2. **数码商城**（小米商城风格，白底橙白配色）：首页轮播图、商品列表+筛选、商品详情、购物车+下单，拥有独立的 **60 款数码商品数据**（手机 / 笔记本 / 平板 / 耳机音箱 / 智能家电 / 可穿戴 6 大类，含小米 / Redmi / 米家等品牌）。

数据为本地模拟，无需后端即可完整运行。

---

## 一、网站板块总览

| 序号 | 板块 | 路由 | 对应源码 | 主要作用 |
| --- | --- | --- | --- | --- |
| 1 | 欢迎引导页 | 覆盖全站（首次进入） | `components/WelcomeOverlay.vue` | 品牌开场 +「进入网站」按钮，点击后触发背景音乐播放 |
| 2 | 顶部导航栏 | 全站公共 | `components/NavBar.vue` | Logo、分类快捷入口、提建议、登录/退出、深浅主题切换、开始装机、移动端折叠菜单 |
| 3 | 首页 Hero + 品类入口 | `/` | `views/HomeView.vue` | 主视觉横幅、两个 CTA 按钮、数据统计、8 大硬件分类卡片 |
| 4 | 配件列表 + 筛选 | `/parts`、`/parts/:category` | `views/PartsView.vue`、`components/FilterSidebar.vue`、`components/PartCard.vue` | 面包屑、分类标签、品牌多选、价格区间、排序、卡片网格、空状态 |
| 5 | 配件详情页 | `/part/:id` | `views/PartDetailView.vue` | 大图、价格评分、标签、按品类动态生成的详细参数表、返回上一页 |
| 6 | 登录 / 注册 | `/login` | `views/LoginView.vue`、`stores/auth.js` | 登录/注册切换、表单校验、模拟鉴权、登录态显示 |
| 7 | 装机配置器（双模式） | `/build` | `views/BuildView.vue`、`stores/build.js` | 8 步选配件、小白/达人模式、兼容性检查、AI 智能点评、配置单复制/下载 |
| 8 | 3D 机箱预览 | 装机页右侧 | `components/BuildPreview3D.vue` | Three.js 实时渲染机箱与配件、旋转风扇、RGB 灯效、鼠标拖拽旋转缩放 |
| 9 | 提建议弹窗 | 导航栏触发 | `components/SuggestionModal.vue` | 类型选择 + 内容校验 + 提交成功反馈 |
| 10 | 背景音乐播放器 | 全站右下角悬浮 | `components/MusicPlayer.vue` | 播放/暂停、切歌、进度条拖拽、音量、播放列表、展开/收起 |
| 11 | 产品图片组件 | 卡片/详情/装机页复用 | `components/PartImage.vue` | 107 张正方形产品图加载，失败自动回退程序化 SVG 封面 |
| 12 | 页脚 | 全站公共 | `App.vue` | 版权与课程演示说明 |
| 13 | 商城首页（轮播图） | `/shop` | `views/shop/ShopHome.vue` | 轮播图 Banner、6 大数码分类入口、新品上架、热销推荐（小米商城风格） |
| 14 | 商城商品列表 + 筛选 | `/shop/products`、`/shop/products/:category` | `views/shop/ShopProducts.vue` | 面包屑、品牌筛选、排序、商品卡片网格、空状态 |
| 15 | 商城商品详情 | `/shop/product/:id` | `views/shop/ShopProductDetail.vue` | 大图、价格、参数表、数量选择、加购/立即购买、同类推荐 |
| 16 | 商城购物车 + 下单 | `/shop/cart` | `views/shop/ShopCart.vue`、`stores/shop.js` | 数量增减、删除、清空、合计、前端模拟下单 |

> 说明：装机平台的首页**没有做轮播图**，首页焦点展示采用 Hero 静态横幅加 8 个品类入口卡片；而**商城模块实现了真正的轮播图**（`ShopHome.vue` 中 4 张 Banner 自动轮播 + 指示点切换）。若需在装机平台也加轮播图，可在 `HomeView.vue` 的 Hero 区块内加入自动切换的图片数组与定时器。

---

## 二、各板块功能详述

### 1. 欢迎页（`WelcomeOverlay.vue`）
- 使用 `v-if="!welcome.entered"` 控制显示，状态由 Pinia 的 `welcome` store 管理。
- 点击「进入网站」调用 `welcome.enter()`，同时借助这次真实用户点击绕过浏览器的自动播放限制，触发音乐播放。
- 离场动画使用 Vue `<Transition name="welcome">`：`opacity` 淡出 + `transform: scale(1.05)` 放大。

### 2. 导航栏（`NavBar.vue`）
- `sticky top-0 z-40` 吸顶，配 `bg-ink-950/80 backdrop-blur` 半透明毛玻璃。
- 使用 `v-for="c in categories.slice(0, 5)"` 渲染前 5 个分类快捷链接；通过 `route.params.category === c.id` 判断当前高亮。
- 登录态用 `auth.isLoggedIn` 条件渲染：已登录显示昵称和「退出」，未登录显示「登录」按钮。
- 主题切换调用 `theme.toggle()`，图标用 `v-if="theme.isLight"` 在月亮/太阳 SVG 间切换。
- 移动端菜单：汉堡按钮控制 `mobileMenuOpen`，`lg:hidden` 只在小屏显示，点击链接后自动收起。

### 3. 首页（`HomeView.vue`）
- Hero 区：`<section class="relative overflow-hidden">`，内部用 `absolute inset-0` 铺一层 `radial-gradient` 光晕。
- 主标题、副标题、两个 `RouterLink` 按钮（「开始装机」「浏览配件库」）、三项统计（`{{ parts.length }}+ 精选配件`）。
- 品类卡片：`grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4`，每张卡片是 `RouterLink` 跳到 `/parts/:id`，带 `hover:-translate-y-0.5` 上浮与 `group-hover` 图标变色。

### 4. 配件列表与筛选（`PartsView.vue` + `FilterSidebar.vue` + `PartCard.vue`）
- `watch(() => route.params.category, ..., { immediate: true })` 把路由参数同步到 `parts` store，实现地址栏与筛选联动。
- 筛选条件：分类 tab、品牌复选框（`store.toggleBrand`）、价格区间下拉（`JSON.parse` 还原数组 `[min, max]`）、「清除筛选」按钮。
- 排序下拉：最新发布（默认，按 `released` 字符串从新到旧）、默认、价格升降序、评分优先。
- 结果区 `grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3`，无结果时显示虚线边框空状态。
- 卡片 `PartCard.vue`：正方形产品图 + 评分角标 + 品牌/型号/规格/标签/价格/上市时间/评价数，整卡可点击进详情。

### 5. 配件详情（`PartDetailView.vue`）
- `findPartById(route.params.id)` 按 id 查找配件，找不到显示「未找到该配件」及返回链接。
- `fieldDefs` 定义各参数的中文标签与单位（如 `tdp → 功耗 (TDP) W`、`maxGpuLength → 显卡限长 mm`），`params` 计算属性遍历字段动态拼出参数行；斑马纹由 `i % 2 === 0` 切换背景。
- 顶部返回按钮调用 `router.back()`。

### 6. 登录 / 注册（`LoginView.vue` + `stores/auth.js`）
- `mode = ref('login')` 在登录/注册之间切换，表单用 `reactive` 收集 `name / email / password / confirm`。
- 校验：邮箱正则 `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`，密码不少于 6 位，注册时校验昵称非空与两次密码一致。
- `auth` store 用内存数组 `registered` 模拟用户库：`login()` 查邮箱与密码，`register()` 查重后写入，成功后 `router.push('/')`。纯前端演示，刷新即重置。

### 7. 装机配置器（`BuildView.vue` + `stores/build.js`）
- **双模式**：
  - `装机小白（beginner，默认）`：前置过滤。`currentCandidates` 调用 `filterCompatibleParts()`，把不兼容配件分到 `incompatible` 列表并以 `opacity-50` 置灰，同时附通俗原因（如「长 340mm，超出机箱 330mm 限长」）；从达人切回小白时会按依赖顺序清理冲突的已选配件。
  - `装机达人（expert）`：全部配件自由选，选完由右侧「兼容性检查」做后置校验并标红有冲突的步骤条。
- **8 步流程**：`buildSteps` 定义 CPU → 主板 → 内存 → 存储 → 显卡 → 电源 → 散热 → 机箱，点步骤条切换 `activeStep`。
- **实时汇总**：`totalPrice` 累加已选价格，`estPowerDraw = CPU TDP + 显卡 powerDraw + 75W` 估算功耗，`selectedCount` 统计已选件数。
- **兼容性检查**：调用 `checkCompatibility(selected)`，错误为红色 `error`，建议为黄色 `warning`，`isCategoryInvolved()` 负责标红对应步骤。
- **AI 智能点评**：点击按钮后 650ms 模拟思考动画，调用 `analyzeBuild()` 生成 S/A/B/C/D 评级、综合评分圆环、使用场景标签、亮点/短板/升级建议，用 `<Teleport to="body">` 弹窗展示。
- **配置单导出**：`copySummary` 用 `navigator.clipboard.writeText()` 复制（失败自动降级为下载）；`downloadSummary` 用 `Blob + URL.createObjectURL + <a download>` 下载 `.txt`。

### 8. 3D 机箱预览（`BuildPreview3D.vue`）
- 详见下方「Three.js 3D 渲染」小节。

### 9. 提建议弹窗（`SuggestionModal.vue`）
- 使用 `<Teleport to="body">` + `v-if="modelValue"` + `defineProps/defineEmits(['update:modelValue'])` 实现 `v-model` 双向绑定。
- 点击遮罩自身 `@click.self="close"` 关闭；内容非空且不少于 10 字才可提交；提交后切换成功态并在关闭时重置表单。

### 10. 背景音乐播放器（`MusicPlayer.vue`）
- 原生 `<audio>` 元素 + `ref="audioEl"` 控制，`playlist` 数组配置曲目，中文文件名用 `encodeURI()` 避免编码问题。
- 监听 `timeupdate / loadedmetadata / ended / play / pause` 同步进度、时长与播放状态；进度条点击用 `getBoundingClientRect()` 计算比例跳转。
- `onFirstInteraction()` 在 window 首次 click/keydown 时兜底尝试播放，并移除监听；组件卸载时 `pause()` 并清理监听。

---

## 三、页面布局与 CSS 技术（重点）

样式基于 **Tailwind CSS 4**（原子化 CSS），全局入口为 `src/style.css`，通过 `@import 'tailwindcss'` 引入，并使用 `@theme` 定义设计变量。

### 1. 弹性布局（Flexbox）
全站使用最多的布局方式，共 130 处以上 `flex` 类，典型场景：

| 场景 | 代码 | 说明 |
| --- | --- | --- |
| 导航栏左右分布 | `flex h-16 max-w-7xl items-center justify-between` | Logo 在左、功能按钮在右，垂直居中 |
| 装机页双栏 | `flex flex-col gap-6 xl:flex-row` | 小屏上下堆叠，大屏左右并排 |
| 配置清单行 | `flex items-center justify-between` | 名称在左、价格靠右 |
| 卡片内部纵向排列 | `flex flex-col` + `flex-1` + `mt-auto` | 让底部价格区域始终贴底对齐 |
| 按钮组/标签组 | `flex flex-wrap items-center gap-2` | 自动换行、统一间距 |

常用类：`flex`、`flex-col`、`flex-1`、`flex-wrap`、`items-center`、`items-start`、`items-end`、`justify-between`、`justify-center`、`gap-*`、`shrink-0`、`min-w-0`（防止 flex 子项被长文本撑破）。

### 2. 网格布局（Grid）
用于规则的二维卡片排列：
- 首页品类卡片：`grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4`
- 配件列表：`grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3`
- 装机候选配件：`grid grid-cols-1 gap-3 sm:grid-cols-2`
- 移动端菜单：`grid grid-cols-2 gap-2`

### 3. 定位布局（Position）
| 定位方式 | 使用位置 | 具体代码 |
| --- | --- | --- |
| `relative` | Hero 区、3D 预览容器、弹窗内部 | 作为子元素 `absolute` 定位的参照物 |
| `absolute` | Hero 光晕、评分角标、弹窗关闭按钮、下滑箭头 | `absolute inset-0`、`absolute right-2 top-2`、`absolute inset-x-0 bottom-3` |
| `sticky` | 导航栏、装机页右侧清单 | `sticky top-0 z-40`（吸顶导航）、`sticky top-20`（跟随滚动） |
| `fixed` | 欢迎页、音乐播放器、AI 点评弹窗 | `fixed inset-0 z-[60]`、`fixed bottom-5 right-5 z-50`、`fixed inset-0 z-[100]` |

**层级管理（z-index）**：导航 `z-40` < 音乐球 `z-50` < 欢迎页 `z-60` < AI 点评弹窗 `z-100`，保证弹窗始终盖在最上层。

### 4. 字体设置
在 `src/style.css` 的 `@theme` 中统一定义字体栈：
```css
--font-sans: 'Inter', 'PingFang SC', 'Microsoft YaHei', system-ui, sans-serif;
```
- 英文优先 Inter，中文回退苹方 / 微软雅黑，最后系统默认无衬线字体，兼顾美观与跨平台。
- `body` 设置 `-webkit-font-smoothing: antialiased` 与 `-moz-osx-font-smoothing: grayscale` 让字体渲染更细腻。
- 字号层级用 Tailwind 工具类：`text-[11px]` / `text-xs`(12px) / `text-sm`(14px) / `text-base`(16px) / `text-lg` / `text-2xl` / `text-4xl` / `text-5xl`。
- 字重与字距：`font-medium` / `font-semibold` / `font-bold`、`tracking-tight`（大标题收紧）、`tracking-wide`（英文品牌名拉开）、`uppercase`（品牌大写）。

### 5. 颜色设置与主题切换
在 `src/style.css` 用 CSS 自定义属性定义**语义色**，而不是到处写死色值：
```css
@theme {
  --color-brand-500: #6366f1;   /* 品牌主色：靛蓝 */
  --color-brand-600: #4f46e5;
  --color-ink-950: #0b0f1a;     /* 页面最深背景 */
  --color-ink-900: #0f1524;     /* 卡片面板 */
  --color-ink-800: #161d30;     /* 次级面板 */
  --color-txt-strong: #ffffff;  /* 主文字 */
  --color-txt-muted: #94a3b8;   /* 次要文字 */
  --color-line-subtle: rgba(255,255,255,0.08);
}
html.theme-light {
  --color-ink-950: #eef1f6;     /* 浅色主题覆写同名变量 */
  --color-txt-strong: #0f1524;
  ...
}
```
- **主题切换原理**：`theme` store 的 `toggle()` 给 `<html>` 增删 `theme-light` 类；因为所有组件都引用 `--color-ink-*` / `--color-txt-*` 变量，一处改 class 即可全站换肤，无需改任何组件。
- **透明度语法**：`bg-brand-500/10`（10% 不透明主色背景）、`border-ink-700/70`、`bg-black/60`（弹窗遮罩）、`bg-emerald-500/10` 等，用斜杠控制 alpha。
- 状态色语义：红 `red-400/500` 表示错误冲突，黄 `amber-400/500` 表示警告，绿 `emerald-400/500` 表示兼容/亮点，蓝 `sky-400` 表示升级建议。

### 6. 盒子模型
- Tailwind 的 preflight 默认统一 `box-sizing: border-box`（元素宽度包含 padding 与 border，排版不会意外溢出）。
- **内边距 / 外边距**：`p-4`、`px-6 py-3`、`mb-3`、`mt-auto`、`space-y-4`（垂直兄弟间距）、`gap-4`。
- **边框与圆角**：`border border-ink-700/70`、`border-dashed`（空状态）、`rounded-lg / rounded-xl / rounded-2xl / rounded-full`（胶囊标签、圆形按钮）。
- **阴影与溢出**：`shadow-lg / shadow-2xl`、`shadow-brand-500/10`（品牌色投影）、`overflow-hidden`（裁切圆角内的图片）、`backdrop-blur`（毛玻璃）。
- **正方形图片容器**：`aspect-square w-full overflow-hidden` 配合图片 `object-cover`，保证 480×480 的产品图不被压扁，且不同尺寸图片统一裁切为正方形。

### 7. 响应式布局
采用移动优先断点：`sm:640px`、`md:768px`、`lg:1024px`、`xl:1280px`。
- 导航栏：分类链接 `hidden lg:block`，汉堡菜单 `lg:hidden`。
- 装机页：容器 `flex-col xl:flex-row`，右侧 3D 预览 `w-full xl:w-[420px]`。
- 详情页头部：`flex-col sm:flex-row`，图片 `aspect-square w-full sm:w-64`。
- 3D 画布高度：`h-[420px] sm:h-[460px]`（配合容器响应）。

### 8. 过渡与动画
- `App.vue`：`<RouterView v-slot="{ Component }">` + `<Transition name="page" mode="out-in">` 实现路由切换淡入淡出 + 上下位移。
- `style.css`：`body, body *` 对 `background-color / border-color / color` 加 `0.25s ease` 过渡，主题切换平滑。
- 微交互：`hover:-translate-y-0.5`（卡片上浮）、`animate-bounce`（下滑引导箭头）、`animate-spin`（AI 分析加载）、`transition hover:border-brand-500/60`。

---

## 四、前端技术与框架应用

| 技术 | 版本 | 在本项目中的具体用法 |
| --- | --- | --- |
| Vue 3 | 3.5 | 全部组件使用 `<script setup>` 组合式 API；`ref` / `reactive` 管状态，`computed` 做派生计算，`watch` 监听路由与欢迎页状态，`onMounted` / `onBeforeUnmount` 管理 3D 与音频生命周期，`<Teleport>` 渲染弹窗到 body，`<Transition>` 做动效 |
| Vue Router | 4.6 | `createWebHashHistory()`（hash 模式，兼容 `file://` 双击打开单文件版）；6 条路由含动态参数 `:category` / `:id`；`scrollBehavior()` 切页回顶部；`useRoute` / `useRouter` / `RouterLink` |
| Pinia | 4.1 | 5 个 store：`parts`（筛选排序）、`build`（配置单与模式）、`auth`（登录）、`theme`（主题）、`welcome`（欢迎页），用 `state / getters / actions` 组织 |
| Tailwind CSS | 4.3 | 原子化样式 + `@theme` 自定义设计变量，`@tailwindcss/vite` 插件 |
| Three.js | 0.187 | WebGL 3D 机箱预览（详见下节） |
| Vite | 8.3 | 开发服务器、生产打包、`@` 路径别名指向 `src`（`vite.config.js`） |
| ESLint + Prettier | — | 代码规范与格式化 |

### Three.js 3D 渲染细节
- `WebGLRenderer`（抗锯齿、PCFSoftShadowMap 软阴影、ACESFilmicToneMapping 色调映射、`setPixelRatio` 适配高清屏）。
- `PMREMGenerator + RoomEnvironment` 生成程序化室内环境贴图，让金属/玻璃材质有真实反射，无需外部 HDR 文件。
- 灯光：环境光 + 主平行光（2048×2048 阴影）+ 冷色补光 + 轮廓光 + 机箱内 `PointLight`（跟随 RGB 颜色选择）。
- `OrbitControls` 支持鼠标拖拽旋转、滚轮缩放、阻尼与空闲自动旋转（用户拖动即停止）。
- 机箱/主板/显卡/散热器/风扇等均由基础几何体（`BoxGeometry`、`CylinderGeometry`、`TorusGeometry`、`ExtrudeGeometry` 实体扇叶）组合建模；颜色按品牌映射。
- `requestAnimationFrame` 驱动动画循环，每帧计算 `dt` 让 `spinningFans` 中的风扇转子持续旋转；`watch` 监听已选配件与 RGB 颜色实时重建模型；`onBeforeUnmount` 释放渲染器与监听，防止内存泄漏。

### 原生 Web API
- `navigator.clipboard.writeText()`：复制配置单。
- `Blob` + `URL.createObjectURL()` + `a[download]`：导出 `.txt` 配置单。
- `HTMLAudioElement`：背景音乐播放控制。
- `encodeURI()`：处理中文音乐文件名。
- `addEventListener` / `removeEventListener`：首次交互自动播放兜底。
- `getBoundingClientRect()`：计算进度条点击位置。

---

## 五、核心业务逻辑

### 1. 数据层（`src/data/parts.js`）
- 共 **107 款**本地模拟配件，覆盖 8 大品类：CPU 21、主板 15、显卡 14、存储 14、内存 12、电源 11、散热 10、机箱 10；其中 2026 年新品 20 款、2025 年 12 款。
- 统一字段：`id / released / category / brand / name / spec / price / rating / reviews / tags`，以及用于兼容判断的参数字段：`socket / memoryType / tdp / powerDraw / wattage / length / maxGpuLength / coolerHeight / maxCoolerHeight / coolingCapacity / formFactor / capacity`。
- 提供 `fetchParts({ category, brands, priceRange, sort })`、`getBrands(category)`、`findPartById(id)` 三个纯函数；默认按 `released` 从新到旧排序（`localeCompare`）。数据与 UI 解耦，后续替换成后端 API 时组件无需改动。

### 1.5 数码商城数据层（`src/data/shopProducts.js`）
- 与装机平台 `parts.js` **相互独立**的数码商品数据，共 **60 款**，覆盖 6 大品类：手机 9、笔记本 6、平板 4、耳机音箱 6、智能家电（含路由器/电视/空调等）20+、可穿戴 8。
- 品牌覆盖小米 / Redmi / 米家，商品贴近真实小米商城（小米 15 Ultra、Redmi K80、Xiaomi Book Pro、米家扫拖机器人、小米手表 S4 等）。
- 同样提供 `fetchShopProducts`、`getShopBrands`、`findShopProductById`、`shopCategories`、`shopCatNames` 等函数/常量，接口与 `parts.js` 一致，商城组件与装机组件各用各的数据、互不污染。

### 2. 兼容性规则引擎（`src/utils/compatibility.js`）
**数据驱动规则表**：每条规则是一个对象 `{ id, severity, applies, check, detail, suggestion, alternativeCategory }`，`checkCompatibility` 遍历规则表执行，新增规则只需在 `RULES` 数组追加一条，无需改动主流程。输出带完整三要素 `{ id, level, rule, detail, suggestion, alternatives, involved }`。

7 条规则，`level` 分 `error`（硬性冲突）与 `warning`（优化提醒）：
1. CPU 插槽 vs 主板插槽（`socket`）
2. 主板内存类型 vs 内存类型（`memoryType`）
3. 电源额定功率 vs 整机预估功耗（不足为 error）
4. 显卡长度 vs 机箱限长（`length` / `maxGpuLength`）
5. 风冷高度 vs 机箱限高（`coolerHeight` / `maxCoolerHeight`，水冷按冷头高度 ≤60mm 识别并跳过高度比较）
6. CPU TDP vs 散热解热能力（`tdp` / `coolingCapacity`，warning）
7. 电源余量（≥峰值但 <峰值 ×1.2 时提醒，warning）

每条校验结果除「结论」外还带「规则名 / 原因详情 / 解决建议」，并为冲突分类自动推荐**替代件**（复用 `isPartCompatible` 前置过滤，挑出同品类、能装上当前配置的兼容件，按评分/价格排序取前 3）。

另提供前置过滤三件套：`isPartCompatible()`、`filterCompatibleParts()`、生成通俗原因的 `incompatReason()`，供小白模式使用。

### 2.5 功耗估算与电源推荐（同文件）
- `estimatePower(selected)`：整机峰值功耗 = CPU TDP + 显卡 powerDraw + 基础负载 75W。
- `recommendPsuWattage(selected)`：峰值 × 1.35（留 35% 余量）后向上取整到 50 的倍数（常见电源档位）。
- `powerRecommendation(selected)`：输出 `{ peak, recommended, efficiency, text }`，按瓦数给认证等级建议（如「建议 650W 金牌」）。
- 前端在装机页渲染为**分段堆叠功耗条**（CPU/显卡/其他三段，按占比着色）+ 推荐电源卡片。

### 3. AI 智能点评引擎（`src/utils/analyzeBuild.js`）
纯前端规则引擎，无需联网与密钥。从 100 分起扣，按以下维度评分并生成 S/A/B/C/D 评级与建议：
- 兼容性冲突（error −18，warning −7）
- CPU / 显卡档次均衡度（按价格分入门/主流/高端/旗舰四档，落差 ≥2 档扣 14 分）
- 电源余量、散热能力、内存与平台搭配、用途标签推断（游戏/生产力/办公等）、性价比与配置完整度
- 输出 `{ score, grade, gradeLabel, verdict, usage, pros, cons, tips, total, power, selectedCount }`，前端渲染为评分圆环 + 亮点/短板/升级建议三段式报告。

---

## 六、目录结构

```
pc-builder/
├── src/
│   ├── main.js                     # 应用入口：createApp + Pinia + Router + mount('#app')
│   ├── App.vue                     # 根组件：欢迎页 + 导航 + RouterView 过渡 + 页脚 + 音乐
│   ├── style.css                   # Tailwind 引入、@theme 颜色/字体变量、深浅主题、过渡
│   ├── router/index.js             # 路由 + hash 模式 + scrollBehavior（含 /shop 商城子路由）
│   ├── data/
│   │   ├── categories.js           # 8 大分类定义
│   │   ├── parts.js                # 107 款配件数据 + 查询/筛选/排序函数
│   │   └── shopProducts.js         # 60 款数码商品数据（商城独立数据层）
│   ├── stores/
│   │   ├── parts.js                # 配件库筛选排序状态
│   │   ├── build.js                # 配置单、双模式、总价/功耗/候选/导出文本
│   │   ├── auth.js                 # 模拟登录注册
│   │   ├── theme.js                # 深浅主题（html.theme-light）
│   │   ├── welcome.js              # 欢迎页进入状态
│   │   └── shop.js                 # 商城购物车（localStorage 持久化）
│   ├── utils/
│   │   ├── compatibility.js        # 兼容性规则引擎 + 小白前置过滤
│   │   └── analyzeBuild.js         # 本地 AI 点评规则引擎
│   ├── components/
│   │   ├── NavBar.vue              # 导航栏（吸顶/移动端菜单/主题/登录）
│   │   ├── WelcomeOverlay.vue      # 欢迎页
│   │   ├── CategoryIcon.vue        # 内联 SVG 分类图标
│   │   ├── PartCard.vue            # 配件列表卡片
│   │   ├── PartImage.vue           # 产品图加载 + SVG 回退
│   │   ├── ShopProductCard.vue     # 商城商品卡片（价格/加购）
│   │   ├── FilterSidebar.vue       # 品牌/价格筛选侧栏
│   │   ├── BuildPreview3D.vue      # Three.js 3D 机箱预览
│   │   ├── MusicPlayer.vue         # 悬浮音乐播放器
│   │   └── SuggestionModal.vue     # 提建议弹窗
│   └── views/
│       ├── HomeView.vue            # 装机平台首页
│       ├── PartsView.vue           # 配件列表页
│       ├── PartDetailView.vue      # 配件详情页
│       ├── BuildView.vue           # 装机配置器（双模式）
│       ├── LoginView.vue           # 登录/注册页
│       └── shop/                   # 商城模块（小米商城风格，独立白底橙白布局）
│           ├── ShopLayout.vue      # 商城布局：橙色导航栏 + 分类栏 + 页脚
│           ├── ShopHome.vue        # 商城首页（轮播图 + 分类 + 新品/热销）
│           ├── ShopProducts.vue    # 商品列表 + 品牌筛选 + 排序
│           ├── ShopProductDetail.vue # 商品详情 + 参数表 + 加购
│           └── ShopCart.vue        # 购物车 + 下单
├── public/
│   ├── images/                     # 107 张 480×480 产品图
│   ├── music/晴天.mp3              # 背景音乐
│   └── favicon.svg                 # 站点图标
├── build-single.py                 # 打包成单文件离线 HTML 的脚本
├── index.html
├── vite.config.js                  # @ 别名 + Vue/Tailwind 插件
└── package.json
```

---

## 七、运行与部署

```bash
npm install      # 安装依赖（Node.js 18+）
npm run dev      # 开发预览，默认 http://localhost:5173/
npm run build    # 生产构建，输出 dist/
npm run preview  # 预览构建产物
npm run lint     # ESLint 检查
npm run format   # Prettier 格式化
```

- **GitHub Pages 部署**：使用 hash 路由，构建产物可直接部署到仓库根目录，线上地址 https://zyxzyx-crypto.github.io/。
- **单文件离线版**：`python build-single.py` 将 JS/CSS/favicon/音乐/107 张图片全部内联为 base64，生成 `CoreForge-装机平台-单文件版.html`，双击即可离线打开。
- **分文件夹静态版（多页面提交包 `CoreForge-提交版.zip`）**：按标准静态站点结构组织为 `css/`、`images/`、`js/` 三个文件夹，加 6 个独立 HTML 入口与 `remove.md` 说明文件，共 10 个文件，适配「一次最多上传 20 个文件」的提交平台限制。去掉 `type="module"` 与 `crossorigin`、脚本加 `defer`；107 张产品图与背景音乐以 base64 内联进 `js/app.js`（图片组件通过 `window.__PRODUCT_IMAGES__` 映射读取），站点图标内联进 HTML，解压后双击任一页面均可打开并定位到对应板块：
  `block.html`（品类板块与列表筛选）、`detail.html`（配件详情）、`index.html`（首页）、`login.html`（登录注册）、`nav.html`（导航栏入口）、`order.html`（配置单与双模式装机配置器）。各页面共享同一套 Vue 应用，可通过导航栏互相跳转，功能与 107 张产品图完整可用。

---

## 八、答辩提问速查（Q&A）

**Q1：为什么路由用 hash 模式而不用 history 模式？**
A：`createWebHashHistory()` 的 URL 带 `#/`，切换路由不会向服务器发请求，因此双击本地 `file://` 的单文件 HTML 或部署到静态仓库都不会 404；history 模式需要服务端配置 fallback。

**Q2：小白模式和达人模式的区别？怎么实现的？**
A：小白模式在 `stores/build.js` 的 `currentCandidates` getter 中调用 `filterCompatibleParts()` 做**前置过滤**，不兼容配件置灰并给出原因；达人模式返回全部配件，选完再由 `compatibilityIssues` 做**后置检查**，冲突步骤标红。两者共用同一套 `compatibility.js` 规则。

**Q3：深浅主题怎么切换的？**
A：不是逐个组件改颜色，而是 `style.css` 用 CSS 变量定义 `--color-ink-*`、`--color-txt-*`，`html.theme-light` 覆写这些变量；`theme` store 只负责给 `<html>` 增删 `theme-light` 类，全站即时换肤并带 0.25s 过渡。

**Q4：产品图是怎么显示的？为什么要设置成正方形？**
A：`PartImage.vue` 优先加载 `/images/{id}.jpg`（107 张 480×480 图），加载失败自动回退到根据分类和品牌程序化绘制的 SVG。三处容器（列表卡片、装机卡片、详情页）统一用 `aspect-square` + `object-cover`，避免 4:3 或固定高度把正方形图裁扁。

**Q5：3D 风扇为什么会转？**
A：`BuildPreview3D.vue` 用 `ExtrudeGeometry` 生成有厚度的弯曲扇叶，把转子放入 `spinningFans` 数组；`requestAnimationFrame` 动画循环按帧间隔 `dt` 修改 `rotor.rotation.z`，实现持续旋转，同时 `OrbitControls` 支持拖拽缩放。

**Q6：兼容性检查有哪些规则？**
A：7 条——CPU/主板插槽、主板/内存类型、电源功率、显卡长度与机箱限长、风冷高度与机箱限高、CPU 功耗与散热解热能力、电源余量；分 error（硬性冲突）和 warning（建议）两级。每条结果除了结论，还带「规则名 + 原因详情 + 解决建议 + 自动推荐的替代件」三要素。

**Q6.5：兼容规则是怎么组织成"规则表"的？**
A：`compatibility.js` 里用一个 `RULES` 数组声明所有规则，每条规则含 `applies`（是否参与检查）、`check`（是否命中）、`detail` / `suggestion`（生成原因和建议）、`alternativeCategory`（推荐替换哪个分类）。`checkCompatibility` 只做一层 for 循环遍历，新增规则往数组里加一项即可，不用改主流程，天然支持按 `severity` 分级展示。

**Q6.6：整机功耗和电源推荐是怎么算的？**
A：`estimatePower` = CPU TDP + 显卡 powerDraw + 基础负载 75W；`recommendPsuWattage` = 峰值 × 1.35（留 35% 余量）再向上取整到 50 的倍数；`powerRecommendation` 按瓦数给出认证等级（如「建议 650W 金牌」）。前端用 `computed` 算出 CPU/显卡/其他的占比，渲染成三段堆叠的功耗条。

**Q7：登录注册是真实鉴权吗？**
A：不是，是纯前端演示。`auth` store 用内存数组保存注册用户，做邮箱正则、密码长度、重名校验，刷新页面后数据重置；真实项目需接入后端与数据库。

**Q8：怎么实现「点击遮罩关闭弹窗」？**
A：在遮罩层上使用 `@click.self="close"`，只有事件目标恰好是遮罩本身才触发，点击弹窗内部不会冒泡误关；弹窗通过 `<Teleport to="body">` 挂载到 body 避免受父级定位/层级影响。

**Q9：配置单怎么导出的？**
A：`summaryText` getter 拼装纯文本；「复制配置单」用 `navigator.clipboard.writeText()`，失败时降级为下载；「下载 .txt」用 `Blob` + `URL.createObjectURL()` 生成临时链接并触发 `<a download>`。

**Q10：AI 智能点评是真的调用大模型吗？**
A：不是联网大模型，是本地规则引擎 `analyzeBuild.js`：综合兼容性、CPU/显卡档次、电源余量、散热、内存、用途标签和完整度打分，输出 S~D 评级和亮点/短板/升级建议，完全离线、无需密钥。

**Q11：页面切换为什么有动画？**
A：`App.vue` 用 `<RouterView v-slot="{ Component }">` 配合 `<Transition name="page" mode="out-in">`，在 `scoped` 样式里定义 `page-enter-active / page-enter-from / page-leave-to` 的 opacity 与 translateY 过渡。

**Q12：怎么做到响应式？举两个例子。**
A：移动优先断点。① 导航分类链接 `hidden lg:block`，小屏改用汉堡按钮 + `lg:hidden` 下拉菜单；② 装机页主体 `flex-col xl:flex-row`，小屏上下排列、大屏左右双栏，右侧 3D 区宽 `w-full xl:w-[420px]`。

**Q13：盒子模型里怎么防止内容溢出卡片？**
A：Tailwind 默认 `box-sizing: border-box`；列表文字用 `truncate` / `line-clamp-2` 截断，flex 子项加 `min-w-0` 避免长文本把容器撑破，图片容器加 `overflow-hidden` 配合圆角裁切。

**Q14：背景音乐为什么要点「进入网站」才播？**
A：浏览器禁止未经用户交互的自动播放。`WelcomeOverlay` 的「进入网站」是真实点击，`welcome.entered` 变化触发 `MusicPlayer` 的 `watch` 调用 `audio.play()`；另有 `onFirstInteraction()` 兜底。

**Q15：状态管理为什么用 Pinia？管理了哪些状态？**
A：Pinia 是 Vue 3 官方状态库，跨组件共享状态且类型友好。共 5 个 store：`parts`（筛选）、`build`（配置单）、`auth`（登录）、`theme`（主题）、`welcome`（欢迎页）。

**Q16：排序「最新发布」是怎么排的？**
A：每条数据有 `released: 'YYYY-MM'` 字段，格式统一可直接按字符串比较，`fetchParts` 中 `list.sort((a, b) => (b.released || '').localeCompare(a.released))` 实现从新到旧。

**Q17：项目里用到了哪些定位？**
A：`relative`（作参照）、`absolute`（角标/光晕/遮罩）、`sticky`（导航栏吸顶、右侧清单跟随）、`fixed`（欢迎页、音乐悬浮球、全屏弹窗），并配合 `z-40/50/60/100` 管理层级。

**Q18：`Teleport` 的作用是什么？**
A：把弹窗 DOM 渲染到 `<body>` 下，脱离父组件的 `overflow-hidden`、`transform` 和 `z-index` 堆叠上下文，保证全屏遮罩与置顶效果；本项目的 `SuggestionModal` 和 AI 点评弹窗都用了它。

**Q19：商城和装机平台是怎么共存的？**
A：两者在同一 Vue 工程里，通过路由区分。`/shop` 前缀的是一组嵌套路由，挂在 `ShopLayout`（白底橙白风格、自带导航）下；`App.vue` 里用 `route.path.startsWith('/shop')` 判断——商城直接渲染 `<RouterView>`，装机平台则套用深色外壳（`WelcomeOverlay` + `NavBar` + 页脚 + 音乐）。数据层各自独立：装机平台用 `parts.js`（107 款硬件），商城用 `shopProducts.js`（60 款数码商品），共用 `PartImage` 图片组件（数码品类走程序化 SVG 回退图），互不干扰。

**Q20：商城的数码商品数据从哪来？**
A：独立的 `src/data/shopProducts.js`，共 60 款，覆盖手机 / 笔记本 / 平板 / 耳机音箱 / 智能家电 / 可穿戴 6 大类，品牌为小米 / Redmi / 米家。字段与 `parts.js` 一致（`id / category / brand / name / spec / price / rating / reviews / tags / released`），并导出 `fetchShopProducts / getShopBrands / findShopProductById / shopCategories / shopCatNames`。这样商城和装机平台的数据彻底解耦，避免把 CPU、显卡当普通商品卖。

**Q21：商城轮播图是怎么做的？**
A：`ShopHome.vue` 里一个 `slides` 数组存 4 张 Banner（标题/副标题/渐变色/emoji），`active` 用 `ref` 记录当前索引；`onMounted` 里 `setInterval` 每 3.5 秒 `active = (active+1) % 4` 自动切换，`onBeforeUnmount` 里 `clearInterval` 清理定时器；每张用 `opacity` 过渡显隐，底部指示点可手动点击切换。

**Q22：购物车数据怎么保存的？**
A：`stores/shop.js` 用 Pinia 管理，`items = [{ part, qty }]`；每次增删改后 `persist()` 把数据 `JSON.stringify` 写进 `localStorage`（key 为 `coreforge-shop-cart`），刷新页面后 `loadCart()` 读回，实现购物车持久化。

**Q23：下单是真的支付吗？**
A：不是。`ShopCart.vue` 的「去结算」只是前端模拟——生成一个订单号、弹出成功提示、清空购物车，没有接入真实支付和后端。这也是和真实电商（如小米商城）的核心差距，README 里已如实说明。

**Q24：小米商城的视觉风格是怎么体现的？**
A：核心是主色。小米商城用品牌橙 `#ff6700`，本项目商城模块的导航栏、价格、加购按钮、轮播 Banner 都用这个橙色；布局上采用白底灰背景（`#f5f5f5`）+ 白色卡片 + 悬浮阴影的商品网格，顶部是橙色导航栏 + 分类快捷栏，与小米商城首页的结构一致。

---

## 九、License

本项目仅用于课程学习与作业演示，硬件参数与价格均为本地模拟数据，不构成购买建议。
