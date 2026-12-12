<template>
  <div class="product-detail">
    <router-link to="/" class="back-link">← 返回商品列表</router-link>

    <div v-if="product" class="detail-container">
      <div class="product-image">
        <img :src="product.image" :alt="product.name" />
      </div>

      <div class="product-info">
        <h1 class="product-name">{{ product.name }}</h1>

        <div class="product-rating">
          <div class="stars">
            <span v-for="i in 5" :key="i" class="star" :class="{ 'filled': i <= product.rating }">★</span>
          </div>
          <span class="rating-text">({{ product.reviews }}条评价)</span>
        </div>

        <p class="product-description">{{ product.description }}</p>

        <div class="product-meta">
          <div class="meta-item">
            <span class="label">销量:</span>
            <span class="value">{{ product.sales }}</span>
          </div>
          <div class="meta-item">
            <span class="label">库存:</span>
            <span class="value" :class="{ 'unavailable': !product.isAvailable }">
              {{ product.isAvailable ? `${product.stock}件` : '缺货' }}
            </span>
          </div>
        </div>

        <div class="price-section">
          <span class="price">¥{{ product.price.toFixed(2) }}</span>
        </div>

        <div class="action-buttons">
          <button
            class="add-to-cart-btn"
            :disabled="!product.isAvailable"
            @click="addToCart"
          >
            {{ product.isAvailable ? '加入购物车' : '暂不可购买' }}
          </button>
          <button class="favorite-btn" @click="toggleFavorite">
            <span :class="{ 'favorited': isFavorite(product?.id) }">❤</span>
            {{ isFavorite(product?.id) ? '已收藏' : '收藏' }}
          </button>
        </div>
      </div>
    </div>

    <div v-else class="no-product">
      商品不存在
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useProductStore } from '../stores/products'
import { useCartStore } from '../stores/cart'
import { useFavoritesStore } from '../stores/favorites'

const route = useRoute()
const productStore = useProductStore()
const cartStore = useCartStore()
const favoritesStore = useFavoritesStore()

const product = ref<any>(null)

onMounted(() => {
  const productId = parseInt(route.params.id as string)
  product.value = productStore.productById(productId)
})

// 动态获取收藏状态
const isFavorite = (productId: number) => {
  return favoritesStore.isFavorited(productId)
}

const addToCart = () => {
  if (product.value) {
    cartStore.addToCart(product.value, 1)
    console.log('添加到购物车:', product.value.name)
  }
}

const toggleFavorite = () => {
  if (product.value) {
    favoritesStore.toggleFavorite(product.value)
  }
}
</script>

<style scoped>
.product-detail {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 20px 40px;
}

.back-link {
  display: inline-block;
  margin-bottom: 30px;
  color: #4caf50;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;
}

.back-link:hover {
  color: #45a049;
}

.detail-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  background-color: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.product-image {
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f5f5f5;
  border-radius: 8px;
  overflow: hidden;
}

.product-image img {
  width: 100%;
  height: auto;
  object-fit: cover;
}

.product-info {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.product-name {
  font-size: 28px;
  font-weight: 700;
  color: #333;
  margin: 0;
}

.product-rating {
  display: flex;
  align-items: center;
  gap: 12px;
}

.stars {
  font-size: 18px;
  color: #e0e0e0;
}

.star.filled {
  color: #ffc107;
}

.rating-text {
  font-size: 14px;
  color: #999;
}

.product-description {
  font-size: 16px;
  color: #666;
  line-height: 1.6;
  margin: 0;
}

.product-meta {
  display: flex;
  gap: 20px;
  padding: 15px 0;
  border-top: 1px solid #e0e0e0;
  border-bottom: 1px solid #e0e0e0;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.label {
  font-weight: 600;
  color: #555;
}

.value {
  color: #333;
}

.value.unavailable {
  color: #f44336;
}

.price-section {
  font-size: 32px;
  font-weight: 700;
  color: #ff6b6b;
}

.action-buttons {
  display: flex;
  gap: 12px;
}

.add-to-cart-btn,
.favorite-btn {
  flex: 1;
  padding: 14px 20px;
  font-size: 16px;
  font-weight: 600;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.add-to-cart-btn {
  background-color: #4caf50;
  color: white;
}

.add-to-cart-btn:hover:not(:disabled) {
  background-color: #45a049;
}

.add-to-cart-btn:disabled {
  background-color: #cccccc;
  cursor: not-allowed;
}

.favorite-btn {
  background-color: #f5f5f5;
  border: 1px solid #e0e0e0;
  color: #333;
}

.favorite-btn:hover {
  background-color: #ffebee;
}

.favorite-btn span.favorited {
  color: #f44336;
}

.no-product {
  text-align: center;
  padding: 60px 20px;
  font-size: 18px;
  color: #999;
}

@media (max-width: 768px) {
  .detail-container {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .product-name {
    font-size: 24px;
  }

  .action-buttons {
    flex-direction: column;
  }
}
</style>
