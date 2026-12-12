import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface Product {
  id: number
  name: string
  price: number
  description: string
  image: string
  stock: number
  isAvailable: boolean
  isNew?: boolean
  rating: number
  reviews: number
  sales: number
}

export const useProductStore = defineStore('products', () => {
  // State
  const products = ref<Product[]>([
    {
      id: 1,
      name: 'Vue 3 实战指南',
      price: 89.9,
      description: '一本全面介绍 Vue 3 核心特性和实战技巧的书籍，适合前端开发者学习。',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Vue%203%20book%20cover%20with%20modern%20design&image_size=square',
      stock: 15,
      isAvailable: true,
      isNew: true,
      rating: 4.8,
      reviews: 235,
      sales: 1250
    },
    {
      id: 2,
      name: 'React 开发进阶',
      price: 79.9,
      description: '深入理解 React 原理和最佳实践，帮助开发者构建高性能应用。',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=React%20book%20cover%20with%20modern%20design&image_size=square',
      stock: 0,
      isAvailable: false,
      rating: 4.6,
      reviews: 189,
      sales: 980
    },
    {
      id: 3,
      name: 'TypeScript 入门到精通',
      price: 99.9,
      description: '从基础到高级，全面掌握 TypeScript 的类型系统和最佳实践。',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=TypeScript%20book%20cover%20with%20modern%20design&image_size=square',
      stock: 8,
      isAvailable: true,
      isNew: true,
      rating: 4.9,
      reviews: 312,
      sales: 1560
    },
    {
      id: 4,
      name: 'Node.js 后端开发',
      price: 109.9,
      description: '学习 Node.js 核心模块和 Express 框架，构建 RESTful API。',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Node.js%20book%20cover%20with%20modern%20design&image_size=square',
      stock: 20,
      isAvailable: true,
      rating: 4.7,
      reviews: 278,
      sales: 1120
    }
  ])

  const priceRange = ref({ min: 0, max: 9999 })
  const filterRating = ref(0)
  const filterStock = ref('all')
  const sortBy = ref('default')

  // Getters
  const productById = (id: number) => {
    return products.value.find(p => p.id === id)
  }

  const filteredProducts = computed(() => {
    let result = [...products.value]

    // 价格筛选
    result = result.filter(product => {
      const minPrice = priceRange.value.min || 0
      const maxPrice = priceRange.value.max || 9999
      return product.price >= minPrice && product.price <= maxPrice
    })

    // 评分筛选
    if (filterRating.value > 0) {
      result = result.filter(product => product.rating >= filterRating.value)
    }

    // 库存状态筛选
    if (filterStock.value === 'available') {
      result = result.filter(product => product.isAvailable)
    } else if (filterStock.value === 'unavailable') {
      result = result.filter(product => !product.isAvailable)
    }

    // 排序
    switch (sortBy.value) {
      case 'price_asc':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price_desc':
        result.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        result.sort((a, b) => b.rating - a.rating)
        break
      case 'sales':
        result.sort((a, b) => b.sales - a.sales)
        break
      default:
        result.sort((a, b) => a.id - b.id)
    }

    return result
  })

  // Actions
  const applyFilters = (min: number, max: number, rating: number, stock: string) => {
    priceRange.value = { min, max }
    filterRating.value = rating
    filterStock.value = stock
  }

  const setSortBy = (sortOption: string) => {
    sortBy.value = sortOption
  }

  const updatePriceRange = (min: number, max: number) => {
    priceRange.value = { min, max }
  }

  return {
    products,
    priceRange,
    filterRating,
    filterStock,
    sortBy,
    productById,
    filteredProducts,
    applyFilters,
    setSortBy,
    updatePriceRange
  }
})
