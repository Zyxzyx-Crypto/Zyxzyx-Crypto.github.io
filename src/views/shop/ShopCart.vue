<script setup>
import { ref } from 'vue'
import { useCartStore } from '@/stores/shop'
import PartImage from '@/components/PartImage.vue'

const cart = useCartStore()

// 下单状态：null=未下单，'success'=下单成功
const orderPlaced = ref(false)
const orderNo = ref('')

function placeOrder() {
  if (cart.isEmpty) return
  // 前端模拟下单：生成订单号，清空购物车
  orderNo.value = 'CF' + Date.now().toString().slice(-10)
  orderPlaced.value = true
  cart.clear()
}

function resetOrder() {
  orderPlaced.value = false
}
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-6">
    <h1 class="mb-5 text-xl font-bold text-gray-900">购物车</h1>

    <!-- 下单成功提示 -->
    <div v-if="orderPlaced" class="flex flex-col items-center justify-center rounded-lg bg-white py-16 shadow-sm">
      <span class="mb-3 text-5xl text-emerald-500">✓</span>
      <p class="text-lg font-bold text-gray-900">订单提交成功！</p>
      <p class="mt-2 text-sm text-gray-500">订单号：{{ orderNo }}</p>
      <p class="mt-1 text-xs text-gray-400">（前端模拟下单，未接入真实支付）</p>
      <RouterLink
        to="/shop/products"
        class="mt-6 rounded-full bg-[#ff6700] px-6 py-2.5 text-sm font-medium text-white transition hover:bg-[#e85a00]"
        @click="resetOrder"
      >
        继续购物
      </RouterLink>
    </div>

    <!-- 空购物车 -->
    <div v-else-if="cart.isEmpty" class="flex flex-col items-center justify-center rounded-lg bg-white py-20 shadow-sm">
      <span class="mb-3 text-6xl">🛒</span>
      <p class="text-gray-500">购物车还是空的</p>
      <RouterLink
        to="/shop/products"
        class="mt-5 rounded-full bg-[#ff6700] px-6 py-2.5 text-sm font-medium text-white transition hover:bg-[#e85a00]"
      >
        去逛逛
      </RouterLink>
    </div>

    <!-- 购物车列表 -->
    <div v-else class="grid gap-6 lg:grid-cols-[1fr_320px]">
      <!-- 商品列表 -->
      <div class="space-y-3">
        <div
          v-for="it in cart.items"
          :key="it.part.id"
          class="flex items-center gap-4 rounded-lg bg-white p-4 shadow-sm"
        >
          <!-- 图 -->
          <RouterLink :to="`/shop/product/${it.part.id}`" class="h-20 w-20 shrink-0 overflow-hidden rounded bg-gray-100">
            <PartImage :part="it.part" />
          </RouterLink>
          <!-- 信息 -->
          <div class="min-w-0 flex-1">
            <RouterLink
              :to="`/shop/product/${it.part.id}`"
              class="line-clamp-1 text-sm font-medium text-gray-800 hover:text-[#ff6700]"
            >
              {{ it.part.name }}
            </RouterLink>
            <p class="mt-1 text-xs text-gray-400">{{ it.part.brand }}</p>
            <p class="mt-1 text-base font-bold text-[#ff6700]">¥{{ it.part.price.toLocaleString('zh-CN') }}</p>
          </div>
          <!-- 数量 -->
          <div class="flex items-center rounded border border-gray-300">
            <button class="px-2.5 py-1 text-gray-600 hover:bg-gray-100" @click="cart.setQty(it.part.id, it.qty - 1)">−</button>
            <span class="w-8 text-center text-sm">{{ it.qty }}</span>
            <button class="px-2.5 py-1 text-gray-600 hover:bg-gray-100" @click="cart.setQty(it.part.id, it.qty + 1)">＋</button>
          </div>
          <!-- 小计 + 删除 -->
          <div class="flex flex-col items-end gap-2">
            <span class="text-sm font-semibold text-gray-800">¥{{ (it.qty * it.part.price).toLocaleString('zh-CN') }}</span>
            <button class="text-xs text-gray-400 hover:text-red-500" @click="cart.remove(it.part.id)">删除</button>
          </div>
        </div>
      </div>

      <!-- 结算栏 -->
      <div class="h-fit rounded-lg bg-white p-5 shadow-sm">
        <p class="text-sm text-gray-500">共 {{ cart.totalCount }} 件商品</p>
        <div class="mt-3 flex items-baseline justify-between">
          <span class="text-sm text-gray-600">合计</span>
          <span class="text-2xl font-bold text-[#ff6700]">¥{{ cart.totalPrice.toLocaleString('zh-CN') }}</span>
        </div>
        <button
          class="mt-4 w-full rounded bg-[#ff6700] py-3 text-sm font-medium text-white transition hover:bg-[#e85a00]"
          @click="placeOrder"
        >
          去结算
        </button>
        <button
          class="mt-2 w-full rounded border border-gray-300 py-3 text-sm text-gray-600 transition hover:bg-gray-50"
          @click="cart.clear()"
        >
          清空购物车
        </button>
      </div>
    </div>
  </div>
</template>
