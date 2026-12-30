import { defineStore } from 'pinia'

// 购物车 store：管理电商模块的购物车（独立于装机配置的 build store）
// 数据结构：items = [{ part, qty }]，本地持久化到 localStorage
const STORAGE_KEY = 'coreforge-shop-cart'

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export const useCartStore = defineStore('shop-cart', {
  state: () => ({
    items: loadCart(), // [{ part, qty }]
  }),
  getters: {
    // 商品总数（件）
    totalCount: (state) => state.items.reduce((sum, it) => sum + it.qty, 0),
    // 合计金额
    totalPrice: (state) =>
      state.items.reduce((sum, it) => sum + it.qty * it.part.price, 0),
    // 是否有商品
    isEmpty: (state) => state.items.length === 0,
    // 已勾选（下单用），默认全选
    checkedItems: (state) => state.items,
    checkedTotal: (state) =>
      state.items.reduce((sum, it) => sum + it.qty * it.part.price, 0),
  },
  actions: {
    persist() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items))
      } catch {
        /* 忽略存储失败 */
      }
    },
    // 加入购物车（已存在则数量 +1）
    add(part, qty = 1) {
      const found = this.items.find((it) => it.part.id === part.id)
      if (found) {
        found.qty += qty
      } else {
        this.items.push({ part, qty })
      }
      this.persist()
    },
    // 修改数量（正数设置、0 删除）
    setQty(id, qty) {
      const found = this.items.find((it) => it.part.id === id)
      if (!found) return
      if (qty <= 0) {
        this.remove(id)
        return
      }
      found.qty = qty
      this.persist()
    },
    remove(id) {
      this.items = this.items.filter((it) => it.part.id !== id)
      this.persist()
    },
    clear() {
      this.items = []
      this.persist()
    },
  },
})
