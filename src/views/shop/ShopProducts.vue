<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { fetchParts, getBrands } from '@/data/parts'
import ShopProductCard from '@/components/ShopProductCard.vue'

const route = useRoute()
const category = computed(() => route.params.category || 'all')

const catNames = {
  cpu: '处理器', motherboard: '主板', gpu: '显卡', ram: '内存',
  storage: '存储', psu: '电源', cooler: '散热', case: '机箱', all: '全部商品',
}

// 筛选状态
const selectedBrand = ref('all')
const sort = ref('newest')

const brands = computed(() => getBrands(category.value))
const parts = computed(() =>
  fetchParts({
    category: category.value,
    brands: selectedBrand.value === 'all' ? undefined : [selectedBrand.value],
    sort: sort.value,
  }),
)

// 切换分类时重置品牌筛选
watch(category, () => {
  selectedBrand.value = 'all'
})
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-6">
    <!-- 面包屑 + 标题 -->
    <div class="mb-4 flex items-center gap-2 text-sm text-gray-500">
      <RouterLink to="/shop" class="hover:text-[#ff6700]">首页</RouterLink>
      <span>/</span>
      <span class="text-gray-800">{{ catNames[category] || '全部商品' }}</span>
    </div>

    <!-- 筛选栏 -->
    <div class="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-white p-3 shadow-sm">
      <!-- 品牌筛选 -->
      <div class="flex flex-wrap items-center gap-2">
        <span class="text-sm text-gray-500">品牌：</span>
        <button
          class="rounded-full px-3 py-1 text-sm transition"
          :class="selectedBrand === 'all' ? 'bg-[#ff6700] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'"
          @click="selectedBrand = 'all'"
        >
          全部
        </button>
        <button
          v-for="b in brands"
          :key="b"
          class="rounded-full px-3 py-1 text-sm transition"
          :class="selectedBrand === b ? 'bg-[#ff6700] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'"
          @click="selectedBrand = b"
        >
          {{ b }}
        </button>
      </div>
      <!-- 排序 -->
      <div class="flex items-center gap-2">
        <span class="text-sm text-gray-500">排序：</span>
        <select
          v-model="sort"
          class="rounded-md border border-gray-300 bg-white px-2 py-1 text-sm text-gray-700 focus:border-[#ff6700] focus:outline-none"
        >
          <option value="newest">最新发布</option>
          <option value="price-asc">价格从低到高</option>
          <option value="price-desc">价格从高到低</option>
          <option value="rating">评分最高</option>
        </select>
      </div>
    </div>

    <!-- 结果计数 -->
    <p class="mb-3 text-sm text-gray-500">共 {{ parts.length }} 件商品</p>

    <!-- 商品网格 -->
    <div v-if="parts.length" class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      <ShopProductCard v-for="p in parts" :key="p.id" :part="p" />
    </div>
    <!-- 空状态 -->
    <div v-else class="flex flex-col items-center justify-center rounded-lg bg-white py-20 text-gray-400">
      <span class="mb-3 text-5xl">🔍</span>
      <p class="text-sm">没有找到符合条件的商品</p>
      <button
        class="mt-4 rounded-full bg-[#ff6700] px-5 py-2 text-sm text-white transition hover:bg-[#e85a00]"
        @click="selectedBrand = 'all'"
      >
        放宽筛选条件
      </button>
    </div>
  </div>
</template>
