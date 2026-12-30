<script setup>
import { computed, onMounted, onBeforeUnmount, ref } from 'vue'
import shopProducts, { fetchShopProducts, shopCategories } from '@/data/shopProducts'
import ShopProductCard from '@/components/ShopProductCard.vue'

// 轮播图 Banner（渐变底 + 文案 + emoji，小米商城风格焦点图）
const slides = [
  { title: '小米 15 Ultra 首发', sub: '徕卡影像 · 2K 旗舰屏', color: 'from-[#ff6700] to-[#ff9a3d]', emoji: '📱' },
  { title: 'Xiaomi Book Pro 16', sub: 'OLED 屏 · 轻薄生产力', color: 'from-[#1a73e8] to-[#4a9bff]', emoji: '💻' },
  { title: '米家扫拖机器人', sub: '全屋智能清洁新体验', color: 'from-[#7c3aed] to-[#a06bff]', emoji: '🤖' },
  { title: '小米手表 S4', sub: '健康监测 · 15 天续航', color: 'from-[#00a862] to-[#3dd68c]', emoji: '⌚' },
]
const active = ref(0)
let timer = null
onMounted(() => {
  timer = setInterval(() => {
    active.value = (active.value + 1) % slides.length
  }, 3500)
})
onBeforeUnmount(() => clearInterval(timer))

const categories = shopCategories

// 新品（按发布时间取最新 8 个）
const newArrivals = computed(() => fetchShopProducts({ sort: 'newest' }).slice(0, 8))
// 热销（按评分取前 8）
const hotSales = computed(() => [...shopProducts].sort((a, b) => b.rating - a.rating).slice(0, 8))
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-6">
    <!-- 轮播图 Banner -->
    <div class="relative h-64 overflow-hidden rounded-xl sm:h-80">
      <div
        v-for="(s, i) in slides"
        :key="i"
        class="absolute inset-0 flex items-center justify-between bg-gradient-to-r px-8 transition-opacity duration-500 sm:px-16"
        :class="[s.color, i === active ? 'opacity-100' : 'opacity-0']"
      >
        <div class="text-white">
          <p class="text-2xl font-bold sm:text-4xl">{{ s.title }}</p>
          <p class="mt-2 text-sm opacity-90 sm:text-lg">{{ s.sub }}</p>
          <RouterLink
            to="/shop/products"
            class="mt-5 inline-block rounded-full bg-white px-5 py-2 text-sm font-medium text-gray-800 transition hover:opacity-90"
          >
            立即选购 →
          </RouterLink>
        </div>
        <span class="text-6xl sm:text-8xl">{{ s.emoji }}</span>
      </div>
      <!-- 轮播指示点 -->
      <div class="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        <button
          v-for="(s, i) in slides"
          :key="i"
          class="h-2 rounded-full transition-all"
          :class="i === active ? 'w-6 bg-white' : 'w-2 bg-white/50'"
          @click="active = i"
        ></button>
      </div>
    </div>

    <!-- 分类入口 -->
    <section class="mt-8">
      <h2 class="mb-4 text-lg font-bold text-gray-900">商品分类</h2>
      <div class="grid grid-cols-4 gap-3 sm:grid-cols-8">
        <RouterLink
          v-for="c in categories"
          :key="c.id"
          :to="`/shop/products/${c.id}`"
          class="flex flex-col items-center gap-2 rounded-lg bg-white py-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
        >
          <span class="text-2xl">{{ c.icon }}</span>
          <span class="text-xs text-gray-600">{{ c.name }}</span>
        </RouterLink>
      </div>
    </section>

    <!-- 新品上架 -->
    <section class="mt-10">
      <div class="mb-4 flex items-center justify-between">
        <h2 class="text-lg font-bold text-gray-900">新品上架</h2>
        <RouterLink to="/shop/products" class="text-sm text-[#ff6700]">查看全部 →</RouterLink>
      </div>
      <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        <ShopProductCard v-for="p in newArrivals" :key="p.id" :part="p" />
      </div>
    </section>

    <!-- 热销推荐 -->
    <section class="mt-10">
      <div class="mb-4 flex items-center justify-between">
        <h2 class="text-lg font-bold text-gray-900">热销推荐</h2>
        <RouterLink to="/shop/products" class="text-sm text-[#ff6700]">查看全部 →</RouterLink>
      </div>
      <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        <ShopProductCard v-for="p in hotSales" :key="p.id" :part="p" />
      </div>
    </section>
  </div>
</template>
