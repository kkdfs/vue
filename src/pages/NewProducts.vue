<template>
  <div class="new-products">
    <h2 class="page-title">新品上市</h2>
    
    <div class="intro-section">
      <div class="intro-card">
        <div class="icon">📚</div>
        <h3>最新发布</h3>
        <p>我们定期推出最新的技术书籍，让您随时掌握行业前沿知识。</p>
      </div>
      <div class="intro-card">
        <div class="icon">⭐</div>
        <h3>精选书籍</h3>
        <p>每一本新品都经过严格筛选，确保内容质量和专业性。</p>
      </div>
      <div class="intro-card">
        <div class="icon">🚀</div>
        <h3>快速更新</h3>
        <p>紧跟技术发展，快速更新内容，适应最新的开发需求。</p>
      </div>
    </div>

    <div class="new-products-list">
      <h3 class="section-title">最近上市的新品</h3>
      <div class="products-grid">
        <div v-for="product in newProducts" :key="product.id" class="product-card">
          <img :src="product.image" :alt="product.name" class="product-image" />
          <div class="product-details">
            <h4 class="product-name">{{ product.name }}</h4>
            <p class="product-price">¥{{ product.price.toFixed(2) }}</p>
            <router-link :to="`/product/${product.id}`" class="view-btn">
              查看详情
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useProductStore } from '../stores/products'

const productStore = useProductStore()

// 获取标记为新品的商品
const newProducts = productStore.products.filter(p => p.isNew)
</script>

<style scoped>
.new-products {
  padding: 40px 20px;
  background-color: #f9f9f9;
}

.page-title {
  text-align: center;
  font-size: 28px;
  margin-bottom: 40px;
  color: #333;
}

.intro-section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 50px;
}

.intro-card {
  background: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  text-align: center;
  transition: transform 0.3s ease;
}

.intro-card:hover {
  transform: translateY(-5px);
}

.intro-card .icon {
  font-size: 48px;
  margin-bottom: 15px;
}

.intro-card h3 {
  font-size: 18px;
  margin-bottom: 10px;
  color: #333;
}

.intro-card p {
  color: #666;
  line-height: 1.6;
  font-size: 14px;
}

.section-title {
  font-size: 22px;
  margin-bottom: 30px;
  color: #333;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
}

.product-card {
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  transition: transform 0.3s ease;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}

.product-image {
  width: 100%;
  height: 150px;
  object-fit: cover;
}

.product-details {
  padding: 15px;
}

.product-name {
  font-size: 16px;
  margin-bottom: 10px;
  color: #333;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.product-price {
  color: #e74c3c;
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 10px;
}

.view-btn {
  display: block;
  background-color: #3498db;
  color: white;
  padding: 8px 15px;
  border-radius: 4px;
  text-align: center;
  text-decoration: none;
  transition: background-color 0.3s ease;
}

.view-btn:hover {
  background-color: #2980b9;
}
</style>
