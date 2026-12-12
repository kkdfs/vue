<template>
  <div class="app">
    <header class="navbar">
      <div class="navbar-container">
        <div class="logo">
          <h1>EBook Store</h1>
        </div>
        <nav class="nav-links">
          <router-link to="/" class="nav-link" active-class="active">首页</router-link>
          <router-link to="/category/1" class="nav-link" active-class="active">分类</router-link>
          <router-link to="/new-products" class="nav-link" active-class="active">新品</router-link>
          <router-link to="/hot-sales" class="nav-link" active-class="active">热卖</router-link>
          <router-link to="/about" class="nav-link" active-class="active">关于我们</router-link>
        </nav>
        <div class="nav-actions">
          <div class="search-box">
            <input type="text" placeholder="搜索商品..." class="search-input" />
            <button class="search-button">搜索</button>
          </div>
          <router-link to="/cart" class="cart-icon">
            🛒
            <span class="cart-count">{{ cartStore.cartCount }}</span>
          </router-link>
        </div>
      </div>
    </header>

    <main class="main-content">
      <div class="content-container">
        <Breadcrumb />
        <router-view />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import Breadcrumb from './components/Breadcrumb.vue'
import { useCartStore } from './stores/cart'

const cartStore = useCartStore()
</script>

<style scoped>
.app {
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.navbar {
  background-color: #ffffff;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.navbar-container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 70px;
}

.logo h1 {
  color: #4caf50;
  font-size: 24px;
  margin: 0;
  font-weight: 700;
}

.nav-links {
  display: flex;
  gap: 30px;
}

.nav-link {
  color: #333;
  text-decoration: none;
  font-size: 16px;
  font-weight: 500;
  transition: color 0.3s ease;
}

.nav-link:hover {
  color: #4caf50;
}

.nav-link.active {
  color: #4caf50;
  border-bottom: 2px solid #4caf50;
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 20px;
}

.search-box {
  display: flex;
  align-items: center;
}

.search-input {
  padding: 8px 12px;
  border: 1px solid #e0e0e0;
  border-radius: 4px 0 0 4px;
  font-size: 14px;
  width: 200px;
}

.search-button {
  padding: 8px 16px;
  background-color: #4caf50;
  color: white;
  border: none;
  border-radius: 0 4px 4px 0;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.3s ease;
}

.search-button:hover {
  background-color: #45a049;
}

.cart-icon {
  position: relative;
  cursor: pointer;
  font-size: 20px;
  color: #333;
  text-decoration: none;
}

.cart-count {
  position: absolute;
  top: -8px;
  right: -8px;
  background-color: #ff6b6b;
  color: white;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  font-size: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.main-content {
  flex: 1;
  background-color: #f5f5f5;
  padding: 40px 0;
}

.content-container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 20px;
}
</style>
