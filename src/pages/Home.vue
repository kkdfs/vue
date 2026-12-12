<template>
  <div class="home">
    <h2 class="page-title">商品展示</h2>

    <!-- 筛选和排序 -->
    <div class="filter-sort-container">
      <div class="filter-section">
        <h3 class="filter-title">筛选</h3>
        <div class="filter-options">
          <div class="filter-group">
            <label>价格范围:</label>
            <div class="price-range">
              <input type="number" v-model.number="productStore.priceRange.min" placeholder="最低" class="price-input" />
              <span>-</span>
              <input type="number" v-model.number="productStore.priceRange.max" placeholder="最高" class="price-input" />
              <button @click="applyFilters" class="filter-button">应用</button>
            </div>
          </div>
          <div class="filter-group">
            <label>评分:</label>
            <select v-model="filterRating" class="filter-select">
              <option value="0">全部</option>
              <option value="4">4星及以上</option>
              <option value="4.5">4.5星及以上</option>
            </select>
          </div>
          <div class="filter-group">
            <label>库存状态:</label>
            <select v-model="filterStock" class="filter-select">
              <option value="all">全部</option>
              <option value="available">有货</option>
              <option value="unavailable">缺货</option>
            </select>
          </div>
        </div>
      </div>
      <div class="sort-section">
        <h3 class="sort-title">排序</h3>
        <select v-model="sortBy" class="sort-select">
          <option value="default">默认排序</option>
          <option value="price_asc">价格从低到高</option>
          <option value="price_desc">价格从高到低</option>
          <option value="rating">评分从高到低</option>
          <option value="sales">销量从高到低</option>
        </select>
      </div>
    </div>

    <!-- 商品列表 -->
    <div class="product-list">
      <ProductCard
        v-for="product in filteredAndSortedProducts"
        :key="product.id"
        :product="product"
        @add-to-cart="handleAddToCart"
      />
    </div>

    <!-- 无商品时的提示 -->
    <div v-if="filteredAndSortedProducts.length === 0" class="no-products">
      没有找到符合条件的商品
    </div>
  </div>
</template>

<script setup lang="ts">
import ProductCard from '../components/ProductCard.vue'
import { useProductStore } from '../stores/products'
import { useCartStore } from '../stores/cart'

const productStore = useProductStore()
const cartStore = useCartStore()

// 使用store中的状态和计算属性
const filterRating = productStore.filterRating
const filterStock = productStore.filterStock
const sortBy = productStore.sortBy

// 过滤和排序后的商品列表
const filteredAndSortedProducts = productStore.filteredProducts

// 应用筛选
const applyFilters = () => {
  productStore.updatePriceRange(productStore.priceRange.min, productStore.priceRange.max)
}

// 处理添加到购物车事件
const handleAddToCart = (product: any) => {
  cartStore.addToCart(product, 1)
  console.log('添加到购物车:', product.name)
}
</script>

<style scoped>
.home {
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

.filter-sort-container {
  display: flex;
  gap: 30px;
  margin-bottom: 30px;
  background-color: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.filter-section,
.sort-section {
  flex: 1;
}

.filter-title,
.sort-title {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 15px;
  color: #333;
}

.filter-options {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.filter-group {
  display: flex;
  align-items: center;
  gap: 10px;
}

.filter-group label {
  font-weight: 500;
  min-width: 80px;
  color: #555;
}

.price-range {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
}

.price-input {
  padding: 8px;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  width: 80px;
  font-size: 14px;
}

.filter-button,
.sort-select,
.filter-select {
  padding: 8px 12px;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  background-color: white;
}

.filter-button {
  background-color: #4caf50;
  color: white;
  border: none;
  transition: background-color 0.3s ease;
}

.filter-button:hover {
  background-color: #45a049;
}

.product-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.no-products {
  text-align: center;
  padding: 60px 20px;
  font-size: 18px;
  color: #999;
}

@media (max-width: 992px) {
  .filter-sort-container {
    flex-direction: column;
    gap: 20px;
  }

  .product-list {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  }
}

@media (max-width: 576px) {
  .page-title {
    font-size: 24px;
  }

  .product-list {
    grid-template-columns: 1fr;
  }
}
</style>
