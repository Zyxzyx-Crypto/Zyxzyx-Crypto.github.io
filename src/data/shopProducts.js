// 数码商城数据层：以小米商城为标准的数码商品（手机 / 笔记本 / 平板 / 耳机 / 智能家电 / 可穿戴）。
// 与装机平台的 parts.js 相互独立，避免两类数据混用。
// 字段设计：id、category、brand、name、spec、price、rating、reviews、tags、released、image。
// 后续接入真实 API 时，只需替换 fetchShopProducts 的实现。

const shopProducts = [
  // ==================== 手机 ====================
  { id: 'phone-1', released: '2026-02', category: 'phone', brand: '小米', name: '小米 15 Ultra', spec: '骁龙8 Elite · 2K 全等深微曲屏 · 徕卡四摄', price: 6499, rating: 4.9, reviews: 12800, tags: ['旗舰', '徕卡影像', '2K屏'], image: null },
  { id: 'phone-2', released: '2025-10', category: 'phone', brand: '小米', name: '小米 15', spec: '骁龙8 Elite · 6.36" 小屏旗舰 · 徕卡三摄', price: 4499, rating: 4.8, reviews: 9800, tags: ['小屏旗舰', '徕卡影像'], image: null },
  { id: 'phone-3', released: '2025-06', category: 'phone', brand: 'Redmi', name: 'Redmi K80 Pro', spec: '骁龙8 Gen3 · 2K 直屏 · 5500mAh', price: 3299, rating: 4.7, reviews: 15600, tags: ['性能旗舰', '性价比'], image: null },
  { id: 'phone-4', released: '2025-03', category: 'phone', brand: 'Redmi', name: 'Redmi K80', spec: '骁龙8 Gen2 · 2K 直屏 · 5000mAh', price: 2499, rating: 4.6, reviews: 14200, tags: ['中端', '2K屏'], image: null },
  { id: 'phone-5', released: '2024-12', category: 'phone', brand: '小米', name: '小米 MIX Fold 4', spec: '骁龙8 Gen3 · 折叠屏 · 徕卡四摄', price: 8999, rating: 4.7, reviews: 3200, tags: ['折叠屏', '商务'], image: null },
  { id: 'phone-6', released: '2024-08', category: 'phone', brand: 'Redmi', name: 'Redmi Note 14 Pro', spec: '天玑8300 · 1.5K 曲屏 · 1亿像素', price: 1699, rating: 4.5, reviews: 21000, tags: ['千元机', '高像素'], image: null },
  { id: 'phone-7', released: '2024-05', category: 'phone', brand: '小米', name: '小米 14', spec: '骁龙8 Gen3 · 6.36" 小屏 · 徕卡三摄', price: 3999, rating: 4.8, reviews: 7600, tags: ['小屏', '旗舰'], image: null },
  { id: 'phone-8', released: '2023-11', category: 'phone', brand: 'Redmi', name: 'Redmi K70', spec: '骁龙8 Gen2 · 2K 直屏 · 120W 快充', price: 1999, rating: 4.6, reviews: 18900, tags: ['快充', '性价比'], image: null },

  // ==================== 笔记本 ====================
  { id: 'laptop-1', released: '2026-01', category: 'laptop', brand: '小米', name: 'Xiaomi Book Pro 16 2026', spec: '酷睿Ultra 7 · 3.2K OLED · 1.6kg', price: 7999, rating: 4.8, reviews: 2100, tags: ['轻薄本', 'OLED'], image: null },
  { id: 'laptop-2', released: '2025-09', category: 'laptop', brand: 'Redmi', name: 'Redmi Book Pro 16', spec: '酷睿Ultra 5 · 3.2K 165Hz · 16GB+1TB', price: 5999, rating: 4.7, reviews: 3800, tags: ['全能本', '高分屏'], image: null },
  { id: 'laptop-3', released: '2025-04', category: 'laptop', brand: '小米', name: 'Xiaomi Book 14', spec: '锐龙7 · 2.8K 120Hz · 1.5kg', price: 4299, rating: 4.6, reviews: 5200, tags: ['轻薄本', '办公'], image: null },
  { id: 'laptop-4', released: '2024-11', category: 'laptop', brand: 'Redmi', name: 'Redmi G Pro 游戏本 2025', spec: 'RTX 5070 · 2.5K 240Hz · 双液金散热', price: 8999, rating: 4.7, reviews: 2600, tags: ['游戏本', '高刷'], image: null },
  { id: 'laptop-5', released: '2024-07', category: 'laptop', brand: '小米', name: 'Xiaomi Book Pro 14', spec: '酷睿Ultra 5 · 2.8K OLED · 触控', price: 5499, rating: 4.7, reviews: 3100, tags: ['轻薄本', 'OLED'], image: null },
  { id: 'laptop-6', released: '2023-12', category: 'laptop', brand: 'Redmi', name: 'Redmi Book 14 2024', spec: '酷睿i5 · 2.8K 120Hz · 办公本', price: 3699, rating: 4.5, reviews: 6800, tags: ['入门', '办公'], image: null },

  // ==================== 平板 ====================
  { id: 'tablet-1', released: '2026-03', category: 'tablet', brand: '小米', name: '小米平板 7 Pro', spec: '骁龙8 Gen3 · 12.4" 3K · 120W 快充', price: 3299, rating: 4.8, reviews: 4100, tags: ['旗舰平板', '3K屏'], image: null },
  { id: 'tablet-2', released: '2025-08', category: 'tablet', brand: '小米', name: '小米平板 7', spec: '骁龙7+ Gen3 · 11.2" 2.8K · 轻薄', price: 2299, rating: 4.6, reviews: 5600, tags: ['影音', '办公'], image: null },
  { id: 'tablet-3', released: '2024-09', category: 'tablet', brand: 'Redmi', name: 'Redmi Pad Pro', spec: '骁龙7s · 12.1" 2.5K · 大屏', price: 1499, rating: 4.5, reviews: 7300, tags: ['性价比', '大屏'], image: null },
  { id: 'tablet-4', released: '2024-03', category: 'tablet', brand: '小米', name: '小米平板 6S Pro', spec: '骁龙8 Gen2 · 12.4" 3K · 键盘套装', price: 2799, rating: 4.7, reviews: 3900, tags: ['生产力', '3K屏'], image: null },

  // ==================== 耳机 / 音频 ====================
  { id: 'earbuds-1', released: '2026-04', category: 'earbuds', brand: '小米', name: '小米 Buds 6 Pro', spec: '主动降噪 · HiFi 双单元 · 空间音频', price: 899, rating: 4.8, reviews: 6200, tags: ['降噪', 'HiFi'], image: null },
  { id: 'earbuds-2', released: '2025-05', category: 'earbuds', brand: 'Redmi', name: 'Redmi Buds 6', spec: '主动降噪 · 39h 续航 · 蓝牙5.4', price: 299, rating: 4.6, reviews: 15800, tags: ['降噪', '性价比'], image: null },
  { id: 'earbuds-3', released: '2024-10', category: 'earbuds', brand: '小米', name: '小米 Buds 5', spec: '半入耳 · 轻巧 · 40h 续航', price: 399, rating: 4.5, reviews: 8900, tags: ['半入耳', '轻盈'], image: null },
  { id: 'earbuds-4', released: '2024-06', category: 'earbuds', brand: '小米', name: '小米开放式耳机', spec: '开放式不入耳 · 舒适佩戴 · 运动', price: 599, rating: 4.5, reviews: 4100, tags: ['开放式', '运动'], image: null },
  { id: 'earbuds-5', released: '2023-09', category: 'earbuds', brand: 'Redmi', name: 'Redmi Buds 5', spec: '主动降噪 · 33h 续航', price: 199, rating: 4.4, reviews: 13200, tags: ['入门', '降噪'], image: null },
  { id: 'speaker-1', released: '2025-11', category: 'earbuds', brand: '小米', name: '小米 Sound Pro 蓝牙音箱', spec: 'HiFi · 60W · 智能语音', price: 999, rating: 4.7, reviews: 2300, tags: ['音箱', 'HiFi'], image: null },

  // ==================== 智能家电 ====================
  { id: 'appliance-1', released: '2026-05', category: 'appliance', brand: '米家', name: '米家扫拖机器人 S30', spec: '8000Pa 吸力 · 自动集尘 · 激光导航', price: 2999, rating: 4.8, reviews: 5200, tags: ['扫地机', '智能'], image: null },
  { id: 'appliance-2', released: '2025-12', category: 'appliance', brand: '米家', name: '米家空气净化器 5 Pro', spec: 'CADR 800m³/h · 除醛 · 大空间', price: 1299, rating: 4.7, reviews: 4400, tags: ['净化器', '除醛'], image: null },
  { id: 'appliance-3', released: '2025-07', category: 'appliance', brand: '米家', name: '米家智能电饭煲 4L', spec: 'IH 加热 · 24 种菜单 · App 预约', price: 499, rating: 4.6, reviews: 9800, tags: ['电饭煲', '智能'], image: null },
  { id: 'appliance-4', released: '2025-03', category: 'appliance', brand: '米家', name: '米家变频空调 1.5匹', spec: '一级能效 · 智能恒温 · 静音', price: 2399, rating: 4.7, reviews: 6700, tags: ['空调', '节能'], image: null },
  { id: 'appliance-5', released: '2024-11', category: 'appliance', brand: '米家', name: '米家即热饮水机', spec: '3秒即热 · 6档水温 · 母婴', price: 349, rating: 4.6, reviews: 7600, tags: ['饮水机', '即热'], image: null },
  { id: 'appliance-6', released: '2024-08', category: 'appliance', brand: '米家', name: '米家智能门锁 Pro', spec: '指纹 · 人脸识别 · 全自动', price: 1299, rating: 4.7, reviews: 3900, tags: ['门锁', '安全'], image: null },
  { id: 'appliance-7', released: '2024-05', category: 'appliance', brand: '米家', name: '米家破壁料理机', spec: '1200W · 降噪 · 一键自清洗', price: 599, rating: 4.5, reviews: 3100, tags: ['料理机', '降噪'], image: null },
  { id: 'appliance-8', released: '2023-10', category: 'appliance', brand: '米家', name: '米家电动牙刷 T501', spec: '声波 · 3档模式 · 90天续航', price: 199, rating: 4.4, reviews: 12500, tags: ['个护', '声波'], image: null },

  // ==================== 可穿戴 ====================
  { id: 'watch-1', released: '2026-02', category: 'wearable', brand: '小米', name: '小米手表 S4', spec: 'AMOLED · 血氧/心率 · 双频GPS · 15天续航', price: 999, rating: 4.7, reviews: 4800, tags: ['智能手表', '长续航'], image: null },
  { id: 'watch-2', released: '2025-06', category: 'wearable', brand: 'Redmi', name: 'Redmi Watch 5', spec: '大屏 · 24h 心率 · 轻巧', price: 349, rating: 4.5, reviews: 8900, tags: ['智能手表', '性价比'], image: null },
  { id: 'watch-3', released: '2024-12', category: 'wearable', brand: '小米', name: '小米手环 9', spec: '1.62" AMOLED · 血氧 · 21天续航', price: 249, rating: 4.7, reviews: 26000, tags: ['手环', '长续航'], image: null },
  { id: 'watch-4', released: '2024-04', category: 'wearable', brand: '小米', name: '小米手表 S3', spec: 'AMOLED · 双频GPS · 运动', price: 799, rating: 4.6, reviews: 3600, tags: ['智能手表', '运动'], image: null },

  // ==================== 更多热门数码 ====================
  { id: 'router-1', released: '2025-10', category: 'appliance', brand: '小米', name: '小米路由器 BE7000', spec: 'Wi-Fi 7 · 7000Mbps · 四核', price: 599, rating: 4.7, reviews: 3100, tags: ['路由器', 'WiFi7'], image: null },
  { id: 'camera-1', released: '2025-04', category: 'wearable', brand: '小米', name: '小米智能摄像机 3 Pro', spec: '2K 云台 · 全彩夜视 · AI 人形侦测', price: 229, rating: 4.6, reviews: 6800, tags: ['摄像头', '安防'], image: null },
  { id: 'tv-1', released: '2026-01', category: 'appliance', brand: '小米', name: '小米电视 S Pro 85', spec: '85" 4K Mini LED · 144Hz · 智能', price: 7999, rating: 4.8, reviews: 1500, tags: ['电视', 'Mini LED'], image: null },
  { id: 'tv-2', released: '2025-08', category: 'appliance', brand: 'Redmi', name: 'Redmi 智能电视 X 65', spec: '65" 4K · 120Hz · 语音', price: 2999, rating: 4.6, reviews: 4200, tags: ['电视', '4K'], image: null },
  { id: 'power-1', released: '2025-05', category: 'wearable', brand: '小米', name: '小米移动电源 3 Pro', spec: '20000mAh · 120W 快充 · 双向', price: 299, rating: 4.7, reviews: 9200, tags: ['充电宝', '快充'], image: null },
  { id: 'phone-9', released: '2026-06', category: 'phone', brand: '小米', name: '小米 16', spec: '骁龙8 Gen4 · 6.4" 2K · 徕卡四摄', price: 4999, rating: 4.9, reviews: 6800, tags: ['2026新品', '旗舰'], image: null },
]

// 分类定义（顺序即商城分类栏/首页分类入口的显示顺序）
export const shopCategories = [
  { id: 'phone', name: '手机', icon: '📱' },
  { id: 'laptop', name: '笔记本', icon: '💻' },
  { id: 'tablet', name: '平板', icon: '📋' },
  { id: 'earbuds', name: '耳机音箱', icon: '🎧' },
  { id: 'appliance', name: '智能家电', icon: '🏠' },
  { id: 'wearable', name: '可穿戴', icon: '⌚' },
]

export const shopCatNames = {
  phone: '手机', laptop: '笔记本', tablet: '平板', earbuds: '耳机音箱',
  appliance: '智能家电', wearable: '可穿戴', all: '全部商品',
}

export function fetchShopProducts({ category, brands, priceRange, sort } = {}) {
  let list = [...shopProducts]

  if (category && category !== 'all') {
    list = list.filter((p) => p.category === category)
  }
  if (brands && brands.length) {
    list = list.filter((p) => brands.includes(p.brand))
  }
  if (priceRange) {
    const [min, max] = priceRange
    list = list.filter((p) => p.price >= min && p.price <= (max || Infinity))
  }
  if (sort === 'price-asc') list.sort((a, b) => a.price - b.price)
  if (sort === 'price-desc') list.sort((a, b) => b.price - a.price)
  if (sort === 'rating') list.sort((a, b) => b.rating - a.rating)
  if (sort === 'newest') list.sort((a, b) => (b.released || '').localeCompare(a.released))

  return list
}

export function getShopBrands(category) {
  const source = category && category !== 'all' ? shopProducts.filter((p) => p.category === category) : shopProducts
  return [...new Set(source.map((p) => p.brand))]
}

export function findShopProductById(id) {
  return shopProducts.find((p) => p.id === id) || null
}

export default shopProducts
