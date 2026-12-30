<script setup>
import { useCartStore } from '@/stores/shop'

// 小米商城风格布局：独立于 CoreForge 的深色装机界面
// 白底 + 橙色主色（小米橙 #ff6700）
const cart = useCartStore()

const navLinks = [
  { name: '首页', to: '/shop' },
  { name: '全部商品', to: '/shop/products' },
  { name: '购物车', to: '/shop/cart' },
]

const categories = [
  { id: 'cpu', name: '处理器' },
  { id: 'motherboard', name: '主板' },
  { id: 'gpu', name: '显卡' },
  { id: 'ram', name: '内存' },
  { id: 'storage', name: '存储' },
  { id: 'psu', name: '电源' },
  { id: 'cooler', name: '散热' },
  { id: 'case', name: '机箱' },
]
</script>

<template>
  <div class="flex min-h-screen flex-col bg-[#f5f5f5] text-gray-900">
    <!-- 顶部导航栏（小米橙白风） -->
    <header class="sticky top-0 z-50 bg-[#ff6700] text-white shadow-sm">
      <div class="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <div class="flex items-center gap-8">
          <!-- Logo -->
          <RouterLink to="/shop" class="flex items-center gap-1.5 text-lg font-bold tracking-tight">
            <span class="text-xl">⚡</span> CoreForge 商城
          </RouterLink>
          <!-- 导航链接 -->
          <nav class="hidden items-center gap-6 text-sm md:flex">
            <RouterLink
              v-for="l in navLinks"
              :key="l.to"
              :to="l.to"
              class="transition hover:opacity-80"
              active-class="font-semibold underline underline-offset-4"
            >
              {{ l.name }}
            </RouterLink>
          </nav>
        </div>
        <!-- 购物车入口 -->
        <RouterLink to="/shop/cart" class="relative flex items-center gap-1 rounded-full bg-white/20 px-4 py-1.5 text-sm transition hover:bg-white/30">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          购物车
          <span
            v-if="cart.totalCount"
            class="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-xs font-bold text-[#ff6700]"
          >
            {{ cart.totalCount }}
          </span>
        </RouterLink>
      </div>
      <!-- 分类快捷栏 -->
      <div class="border-t border-white/20">
        <div class="mx-auto flex max-w-6xl items-center gap-4 overflow-x-auto px-4 py-2 text-sm whitespace-nowrap">
          <RouterLink to="/shop/products" class="transition hover:opacity-80">全部</RouterLink>
          <RouterLink
            v-for="c in categories"
            :key="c.id"
            :to="`/shop/products/${c.id}`"
            class="transition hover:opacity-80"
          >
            {{ c.name }}
          </RouterLink>
        </div>
      </div>
    </header>

    <!-- 主体 -->
    <main class="flex-1">
      <RouterView />
    </main>

    <!-- 页脚 -->
    <footer class="mt-8 border-t border-gray-200 bg-white py-8 text-center text-xs text-gray-400">
      <p class="mb-1 text-sm text-gray-600">CoreForge 商城 · 学习演示用电商网站</p>
      <p>数据为本地模拟，页面结构参考小米商城风格 · 仅用于课程作业</p>
    </footer>
  </div>
</template>
