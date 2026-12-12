<template>
  <div class="category">
    <h2 class="page-title">分类浏览</h2>
    
    <div class="category-container">
      <aside class="category-sidebar">
        <div class="category-list">
          <div
            v-for="cat in categories"
            :key="cat.id"
            :class="['category-item', { active: selectedCategory === cat.id }]"
            @click="selectedCategory = cat.id"
          >
            {{ cat.name }}
          </div>
        </div>
      </aside>
      
      <main class="category-content">
        <h3 class="category-name">{{ getCategoryName() }}</h3>
        <p class="category-desc">{{ getCategoryDescription() }}</p>
        
        <div class="products-grid">
          <div v-if="categoryProducts.length > 0" class="product-list">
            <ProductCard
              v-for="product in categoryProducts"
              :key="product.id"
              :product="product"
              @add-to-cart="handleAddToCart"
            />
          </div>
          <div v-else class="no-products">
            该分类暂无商品
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import ProductCard from '../components/ProductCard.vue'

interface Category {
  id: number
  name: string
  description: string
}

interface Product {
  id: number
  name: string
  price: number
  description: string
  image: string
  stock: number
  isAvailable: boolean
  rating: number
  reviews: number
  sales: number
  category: number
}

const categories = ref<Category[]>([
  { id: 1, name: '前端框架', description: '学习现代前端框架，构建高效Web应用' },
  { id: 2, name: '后端开发', description: '掌握服务器端开发技术' },
  { id: 3, name: '编程语言', description: '深入学习各种编程语言' },
  { id: 4, name: '工具与库', description: '常用开发工具和库的使用' }
])

const products = ref<Product[]>([
  {
    id: 1,
    name: 'Vue 3 实战指南',
    price: 89.9,
    description: '一本全面介绍 Vue 3 核心特性和实战技巧的书籍',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Vue%203%20book%20cover%20with%20modern%20design&image_size=square',
    stock: 15,
    isAvailable: true,
    rating: 4.8,
    reviews: 235,
    sales: 1250,
    category: 1
  },
  {
    id: 2,
    name: 'React 开发进阶',
    price: 79.9,
    description: '深入理解 React 原理和最佳实践',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=React%20book%20cover%20with%20modern%20design&image_size=square',
    stock: 0,
    isAvailable: false,
    rating: 4.6,
    reviews: 189,
    sales: 980,
    category: 1
  },
  {
    id: 3,
    name: 'TypeScript 入门到精通',
    price: 99.9,
    description: '全面掌握 TypeScript 的类型系统',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=TypeScript%20book%20cover%20with%20modern%20design&image_size=square',
    stock: 8,
    isAvailable: true,
    rating: 4.9,
    reviews: 312,
    sales: 1560,
    category: 3
  },
  {
    id: 4,
    name: 'Node.js 后端开发',
    price: 109.9,
    description: '学习 Node.js 核心模块和 Express 框架',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Node.js%20book%20cover%20with%20modern%20design&image_size=square',
    stock: 20,
    isAvailable: true,
    rating: 4.7,
    reviews: 278,
    sales: 1120,
    category: 2
  }
])

const selectedCategory = ref(1)

const categoryProducts = computed(() => {
  return products.value.filter(p => p.category === selectedCategory.value)
})

const getCategoryName = () => {
  const cat = categories.value.find(c => c.id === selectedCategory.value)
  return cat?.name || '未知分类'
}

const getCategoryDescription = () => {
  const cat = categories.value.find(c => c.id === selectedCategory.value)
  return cat?.description || ''
}

const handleAddToCart = (product: any) => {
  console.log('添加到购物车:', product.name)
}
</script>

<style scoped>
.category {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 20px 40px;
}

.page-title {
  font-size: 32px;
  font-weight: 600;
  margin-bottom: 30px;
  color: #333;
}

.category-container {
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 30px;
}

.category-sidebar {
  background-color: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  height: fit-content;
}

.category-list {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.category-item {
  padding: 12px 16px;
  cursor: pointer;
  border-left: 3px solid transparent;
  transition: all 0.3s ease;
  color: #555;
  font-weight: 500;
}

.category-item:hover {
  background-color: #f9f9f9;
  color: #4caf50;
}

.category-item.active {
  background-color: #f0f8f5;
  border-left-color: #4caf50;
  color: #4caf50;
}

.category-content {
  background-color: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.category-name {
  font-size: 24px;
  font-weight: 600;
  margin: 0 0 8px;
  color: #333;
}

.category-desc {
  color: #666;
  font-size: 14px;
  margin: 0 0 25px;
}

.products-grid {
  margin-top: 20px;
}

.product-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}

.no-products {
  text-align: center;
  padding: 60px 20px;
  color: #999;
  font-size: 16px;
}

@media (max-width: 768px) {
  .category-container {
    grid-template-columns: 1fr;
  }

  .category-sidebar {
    display: flex;
    gap: 0;
    height: auto;
  }

  .category-list {
    flex-direction: row;
    gap: 10px;
    flex-wrap: wrap;
  }

  .category-item {
    border-left: none;
    border-bottom: 2px solid transparent;
    padding: 8px 12px;
  }

  .category-item.active {
    border-bottom-color: #4caf50;
    border-left: none;
  }

  .product-list {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  }
}
</style>
