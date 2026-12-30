<script setup>
import PartImage from '@/components/PartImage.vue'
import { useCartStore } from '@/stores/shop'

const props = defineProps({
  part: { type: Object, required: true },
})

const cart = useCartStore()

const catName = {
  cpu: '处理器', motherboard: '主板', gpu: '显卡', ram: '内存',
  storage: '存储', psu: '电源', cooler: '散热', case: '机箱',
}

function addToCart() {
  cart.add(props.part)
}
</script>

<template>
  <div class="group flex flex-col overflow-hidden rounded-lg bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
    <!-- 商品图 -->
    <RouterLink :to="`/shop/product/${part.id}`" class="relative block aspect-square w-full overflow-hidden bg-gray-100">
      <PartImage :part="part" class="h-full w-full transition duration-300 group-hover:scale-105" />
      <span
        v-if="(part.released || '') >= '2026-01'"
        class="absolute left-2 top-2 rounded bg-[#ff6700] px-1.5 py-0.5 text-[11px] font-medium text-white"
      >
        新品
      </span>
    </RouterLink>
    <!-- 信息 -->
    <div class="flex flex-1 flex-col p-3">
      <p class="mb-0.5 text-[11px] text-gray-400">{{ catName[part.category] }} · {{ part.brand }}</p>
      <RouterLink
        :to="`/shop/product/${part.id}`"
        class="mb-2 line-clamp-2 text-sm font-medium leading-snug text-gray-800 transition hover:text-[#ff6700]"
      >
        {{ part.name }}
      </RouterLink>
      <div class="mt-auto flex items-end justify-between">
        <div>
          <span class="text-lg font-bold text-[#ff6700]">¥{{ part.price.toLocaleString('zh-CN') }}</span>
          <span v-if="part.rating" class="ml-2 text-xs text-gray-400">★ {{ part.rating }}</span>
        </div>
      </div>
      <button
        class="mt-2 w-full rounded bg-[#ff6700] py-1.5 text-sm font-medium text-white opacity-0 transition group-hover:opacity-100 hover:bg-[#e85a00]"
        @click="addToCart"
      >
        加入购物车
      </button>
    </div>
  </div>
</template>
