<template>
  <div class="hot-sales">
    <h2 class="page-title">热卖排行</h2>
    
    <div class="intro-section">
      <div class="intro-card">
        <div class="icon">🔥</div>
        <h3>热销书籍</h3>
        <p>最受欢迎的技术书籍，累计销量超10万册。</p>
      </div>
      <div class="intro-card">
        <div class="icon">⭐</div>
        <h3>用户好评</h3>
        <p>4.8星平均评分，数万用户的专业评价认可。</p>
      </div>
      <div class="intro-card">
        <div class="icon">✨</div>
        <h3>精品推荐</h3>
        <p>编辑精心推荐，涵盖前端、后端、全栈等领域。</p>
      </div>
    </div>

    <div class="sales-ranking">
      <h3 class="section-title">销量排行榜</h3>
      <div class="ranking-list">
        <div v-for="(product, index) in hotProducts" :key="product.id" class="ranking-item">
          <div class="rank-badge">{{ index + 1 }}</div>
          <img :src="product.image" :alt="product.name" class="product-image" />
          <div class="product-info">
            <h4 class="product-name">{{ product.name }}</h4>
            <div class="product-stats">
              <span class="stat">⭐ {{ product.rating }}</span>
              <span class="stat">💰 {{ product.sales }} 次购买</span>
              <span class="stat">📞 {{ product.reviews }} 条评价</span>
            </div>
            <p class="product-price">¥{{ product.price.toFixed(2) }}</p>
          </div>
          <router-link :to="`/product/${product.id}`" class="view-btn">
            查看详情
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useProductStore } from '../stores/products'

const productStore = useProductStore()

// 按销量排序获取热卖商品
const hotProducts = computed(() => {
  return [...productStore.products].sort((a, b) => b.sales - a.sales)
})
</script>

<style scoped>
.hot-sales {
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

.ranking-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.ranking-item {
  background: white;
  border-radius: 8px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 20px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  transition: transform 0.3s ease;
}

.ranking-item:hover {
  transform: translateX(5px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}

.rank-badge {
  flex-shrink: 0;
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #e74c3c, #c0392b);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 20px;
}

.product-image {
  flex-shrink: 0;
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 4px;
}

.product-info {
  flex: 1;
}

.product-name {
  font-size: 16px;
  margin-bottom: 10px;
  color: #333;
}

.product-stats {
  display: flex;
  gap: 15px;
  margin-bottom: 10px;
  font-size: 13px;
  color: #666;
  flex-wrap: wrap;
}

.stat {
  display: flex;
  align-items: center;
}

.product-price {
  color: #e74c3c;
  font-size: 18px;
  font-weight: bold;
  margin: 0;
}

.view-btn {
  flex-shrink: 0;
  background-color: #27ae60;
  color: white;
  padding: 8px 20px;
  border-radius: 4px;
  text-decoration: none;
  transition: background-color 0.3s ease;
  white-space: nowrap;
}

.view-btn:hover {
  background-color: #229954;
}
</style>
