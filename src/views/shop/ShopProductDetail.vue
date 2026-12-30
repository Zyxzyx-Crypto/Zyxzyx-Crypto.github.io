<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { findPartById, fetchParts } from '@/data/parts'
import PartImage from '@/components/PartImage.vue'
import ShopProductCard from '@/components/ShopProductCard.vue'
import { useCartStore } from '@/stores/shop'

const route = useRoute()
const router = useRouter()
const cart = useCartStore()

const part = computed(() => findPartById(route.params.id))
const qty = ref(1)

// 参数表：把配件字段整理成 key/value 展示
const paramList = computed(() => {
  const p = part.value
  if (!p) return []
  const rows = []
  const add = (k, v) => v != null && v !== '' && rows.push({ k, v })
  add('品牌', p.brand)
  add('型号', p.name)
  add('规格', p.spec)
  add('接口', p.socket)
  add('内存类型', p.memoryType)
  add('板型', p.formFactor)
  add('容量', p.capacity ? p.capacity + 'GB' : '')
  add('TDP / 功耗', p.tdp ? p.tdp + 'W' : p.powerDraw ? p.powerDraw + 'W' : '')
  add('额定功率', p.wattage ? p.wattage + 'W' : '')
  add('显卡长度', p.length ? p.length + 'mm' : '')
  add('机箱限长', p.maxGpuLength ? p.maxGpuLength + 'mm' : '')
  add('散热高度', p.coolerHeight ? p.coolerHeight + 'mm' : '')
  add('解热能力', p.coolingCapacity ? p.coolingCapacity + 'W' : '')
  add('发布时间', p.released)
  add('评分', p.rating ? p.rating + ' / 5（' + p.reviews + ' 评价）' : '')
  return rows
})

// 推荐同品类其他商品（评分高、排除当前）
const related = computed(() => {
  const p = part.value
  if (!p) return []
  return fetchParts({ category: p.category })
    .filter((x) => x.id !== p.id)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4)
})

function addToCart() {
  if (part.value) cart.add(part.value, qty.value)
}
function buyNow() {
  if (!part.value) return
  cart.add(part.value, qty.value)
  router.push('/shop/cart')
}
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-6">
    <template v-if="part">
      <!-- 面包屑 -->
      <div class="mb-4 flex items-center gap-2 text-sm text-gray-500">
        <RouterLink to="/shop" class="hover:text-[#ff6700]">首页</RouterLink>
        <span>/</span>
        <RouterLink :to="`/shop/products/${part.category}`" class="hover:text-[#ff6700]">
          {{ { cpu: '处理器', motherboard: '主板', gpu: '显卡', ram: '内存', storage: '存储', psu: '电源', cooler: '散热', case: '机箱' }[part.category] }}
        </RouterLink>
        <span>/</span>
        <span class="truncate text-gray-800">{{ part.name }}</span>
      </div>

      <!-- 主体：左图右信息 -->
      <div class="grid gap-6 rounded-lg bg-white p-6 shadow-sm md:grid-cols-2">
        <!-- 大图 -->
        <div class="flex items-center justify-center rounded-lg bg-gray-100">
          <div class="aspect-square w-full max-w-md">
            <PartImage :part="part" />
          </div>
        </div>

        <!-- 信息 -->
        <div class="flex flex-col">
          <h1 class="text-xl font-bold leading-snug text-gray-900 sm:text-2xl">{{ part.name }}</h1>
          <p class="mt-1 text-sm text-gray-500">{{ part.brand }} · {{ part.spec }}</p>

          <!-- 价格 -->
          <div class="mt-4 rounded-lg bg-[#fff6f0] p-4">
            <p class="text-xs text-gray-500">价格</p>
            <p class="mt-1 text-3xl font-bold text-[#ff6700]">¥{{ part.price.toLocaleString('zh-CN') }}</p>
          </div>

          <!-- 评分 -->
          <div v-if="part.rating" class="mt-3 flex items-center gap-3 text-sm text-gray-600">
            <span class="text-[#ffb400]">★ {{ part.rating }}</span>
            <span>{{ part.reviews }} 条评价</span>
            <span v-if="(part.released || '') >= '2026-01'" class="rounded bg-[#ff6700] px-1.5 py-0.5 text-[11px] text-white">新品</span>
          </div>

          <!-- 标签 -->
          <div v-if="part.tags?.length" class="mt-3 flex flex-wrap gap-2">
            <span v-for="t in part.tags" :key="t" class="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600">{{ t }}</span>
          </div>

          <!-- 数量 + 按钮 -->
          <div class="mt-6 flex items-center gap-4">
            <div class="flex items-center rounded border border-gray-300">
              <button class="px-3 py-2 text-gray-600 hover:bg-gray-100" @click="qty = Math.max(1, qty - 1)">−</button>
              <span class="w-10 text-center text-sm">{{ qty }}</span>
              <button class="px-3 py-2 text-gray-600 hover:bg-gray-100" @click="qty = qty + 1">＋</button>
            </div>
            <button
              class="flex-1 rounded bg-[#ff6700] py-2.5 text-sm font-medium text-white transition hover:bg-[#e85a00]"
              @click="addToCart"
            >
              加入购物车
            </button>
          </div>
          <button
            class="mt-3 rounded border border-[#ff6700] py-2.5 text-sm font-medium text-[#ff6700] transition hover:bg-[#fff6f0]"
            @click="buyNow"
          >
            立即购买
          </button>
        </div>
      </div>

      <!-- 参数表 -->
      <div class="mt-6 rounded-lg bg-white p-6 shadow-sm">
        <h2 class="mb-4 text-lg font-bold text-gray-900">产品参数</h2>
        <table class="w-full text-sm">
          <tbody>
            <tr v-for="(row, i) in paramList" :key="i" class="border-b border-gray-100">
              <td class="w-32 py-2.5 text-gray-500">{{ row.k }}</td>
              <td class="py-2.5 text-gray-800">{{ row.v }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- 相关推荐 -->
      <div v-if="related.length" class="mt-6">
        <h2 class="mb-4 text-lg font-bold text-gray-900">同类推荐</h2>
        <div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <ShopProductCard v-for="p in related" :key="p.id" :part="p" />
        </div>
      </div>
    </template>

    <!-- 未找到 -->
    <div v-else class="flex flex-col items-center justify-center rounded-lg bg-white py-24 text-gray-400">
      <span class="mb-3 text-5xl">😕</span>
      <p>商品不存在或已下架</p>
      <RouterLink to="/shop/products" class="mt-4 rounded-full bg-[#ff6700] px-5 py-2 text-sm text-white">返回商品列表</RouterLink>
    </div>
  </div>
</template>
