import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Product } from './products'

export interface CartItem extends Product {
  quantity: number
}

export const useCartStore = defineStore('cart', () => {
  // State
  const items = ref<CartItem[]>([])
  const couponCode = ref('')

  // 可用优惠券列表（模拟数据）
  const availableCoupons = ref([
    { code: 'SAVE10', type: 'fixed', value: 10, minAmount: 50, description: '满50减10' },
    { code: 'SAVE20', type: 'percent', value: 0.2, minAmount: 100, description: '满100打8折' },
    { code: 'NEWUSER', type: 'fixed', value: 15, minAmount: 0, description: '新用户立减15' }
  ])

  // Getters
  const cartCount = computed(() => {
    return items.value.reduce((sum, item) => sum + item.quantity, 0)
  })

  const cartTotal = computed(() => {
    return items.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
  })

  const isEmpty = computed(() => {
    return items.value.length === 0
  })

  // 优惠金额计算（依赖 cartTotal）
  const discountAmount = computed(() => {
    const coupon = availableCoupons.value.find(c => c.code === couponCode.value)
    if (!coupon) return 0
    if (cartTotal.value < coupon.minAmount) return 0
    if (coupon.type === 'fixed') return coupon.value
    if (coupon.type === 'percent') return cartTotal.value * coupon.value
    return 0
  })

  // 应付总额（含优惠，保证不为负数）
  const finalTotal = computed(() => {
    const total = cartTotal.value - discountAmount.value
    return total > 0 ? total : 0
  })

  // Actions
  const addToCart = (product: Product, quantity: number = 1) => {
    const existingItem = items.value.find(item => item.id === product.id)

    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      items.value.push({
        ...product,
        quantity
      })
    }
  }

  const removeFromCart = (productId: number) => {
    const index = items.value.findIndex(item => item.id === productId)
    if (index > -1) {
      items.value.splice(index, 1)
    }
  }

  const updateQuantity = (productId: number, quantity: number) => {
    const item = items.value.find(i => i.id === productId)
    if (item && quantity > 0) {
      item.quantity = quantity
    }
  }

  const increaseQuantity = (productId: number) => {
    const item = items.value.find(i => i.id === productId)
    if (item) {
      item.quantity++
    }
  }

  const decreaseQuantity = (productId: number) => {
    const item = items.value.find(i => i.id === productId)
    if (item && item.quantity > 1) {
      item.quantity--
    }
  }

  const clearCart = () => {
    items.value = []
  }

  const getCartItems = () => {
    return items.value
  }

  // 应用优惠券
  const applyCoupon = (code: string) => {
    const coupon = availableCoupons.value.find(c => c.code === code)
    if (coupon) {
      couponCode.value = code
      return true
    }
    return false
  }

  const removeCoupon = () => {
    couponCode.value = ''
  }

  return {
    items,
    couponCode,
    availableCoupons,
    cartCount,
    cartTotal,
    isEmpty,
    discountAmount,
    finalTotal,
    addToCart,
    removeFromCart,
    updateQuantity,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    getCartItems,
    applyCoupon,
    removeCoupon
  }
})
