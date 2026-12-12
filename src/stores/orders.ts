import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface Order {
  id: string
  date: string
  amount: number
  status: 'pending' | 'processing' | 'shipped' | 'delivered'
  items: Array<{
    id: number
    name: string
    price: number
    quantity: number
  }>
  shippingAddress: string
  trackingNumber?: string
}

export const useOrderStore = defineStore('orders', () => {
  // State
  const orders = ref<Order[]>([
    {
      id: 'ORD20260326001',
      date: '2026-03-25 10:30',
      amount: 189.8,
      status: 'delivered',
      items: [
        { id: 1, name: 'Vue 3 实战指南', price: 89.9, quantity: 1 },
        { id: 3, name: 'TypeScript 入门到精通', price: 99.9, quantity: 1 }
      ],
      shippingAddress: '北京市朝阳区xxx街道',
      trackingNumber: 'SF123456789'
    },
    {
      id: 'ORD20260324001',
      date: '2026-03-24 14:20',
      amount: 99.9,
      status: 'shipped',
      items: [
        { id: 3, name: 'TypeScript 入门到精通', price: 99.9, quantity: 1 }
      ],
      shippingAddress: '北京市朝阳区xxx街道',
      trackingNumber: 'YTO123456789'
    },
    {
      id: 'ORD20260320001',
      date: '2026-03-20 09:15',
      amount: 289.7,
      status: 'processing',
      items: [
        { id: 1, name: 'Vue 3 实战指南', price: 89.9, quantity: 2 },
        { id: 4, name: 'Node.js 后端开发', price: 109.9, quantity: 1 }
      ],
      shippingAddress: '北京市朝阳区xxx街道'
    }
  ])

  // Getters
  const orderCount = computed(() => {
    return orders.value.length
  })

  const totalSpent = computed(() => {
    return orders.value.reduce((sum, order) => sum + order.amount, 0)
  })

  const pendingOrders = computed(() => {
    return orders.value.filter(order => order.status === 'pending' || order.status === 'processing')
  })

  const deliveredOrders = computed(() => {
    return orders.value.filter(order => order.status === 'delivered')
  })

  const orderById = (orderId: string) => {
    return orders.value.find(order => order.id === orderId)
  }

  // Actions
  const createOrder = (
    items: Array<{ id: number; name: string; price: number; quantity: number }>,
    amount: number,
    shippingAddress: string
  ) => {
    const newOrder: Order = {
      id: `ORD${Date.now()}`,
      date: new Date().toLocaleString('zh-CN'),
      amount,
      status: 'pending',
      items,
      shippingAddress
    }
    orders.value.unshift(newOrder)
    return newOrder
  }

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    const order = orders.value.find(o => o.id === orderId)
    if (order) {
      order.status = status
    }
  }

  const cancelOrder = (orderId: string) => {
    const index = orders.value.findIndex(o => o.id === orderId)
    if (index > -1) {
      orders.value.splice(index, 1)
    }
  }

  const addTrackingNumber = (orderId: string, trackingNumber: string) => {
    const order = orders.value.find(o => o.id === orderId)
    if (order) {
      order.trackingNumber = trackingNumber
    }
  }

  return {
    orders,
    orderCount,
    totalSpent,
    pendingOrders,
    deliveredOrders,
    orderById,
    createOrder,
    updateOrderStatus,
    cancelOrder,
    addTrackingNumber
  }
})
