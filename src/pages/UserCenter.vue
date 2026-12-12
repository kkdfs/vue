<template>
  <div class="user-center">
    <h2 class="page-title">个人中心</h2>
    
    <div v-if="isLoggedIn" class="user-container">
      <aside class="user-sidebar">
        <div class="user-card">
          <div class="user-avatar">👤</div>
          <h3 class="user-name">{{ userStore.user?.name }}</h3>
          <p class="user-email">{{ userStore.user?.email }}</p>
          <button class="logout-btn" @click="logout">退出登录</button>
        </div>
      </aside>
      
      <main class="user-content">
        <section class="user-section">
          <h3 class="section-title">我的订单</h3>
          
          <div v-if="orderStore.orders.length > 0" class="orders-list">
            <div v-for="order in orderStore.orders" :key="order.id" class="order-item">
              <div class="order-header">
                <span class="order-id">订单号: {{ order.id }}</span>
                <span :class="['order-status', order.status]">{{ getStatusText(order.status) }}</span>
              </div>
              
              <div class="order-content">
                <span class="order-date">{{ order.date }}</span>
                <span class="order-amount">¥{{ order.amount.toFixed(2) }}</span>
              </div>
              
              <div class="order-action">
                <button class="detail-btn" @click="viewOrderDetail(order.id)">查看详情</button>
              </div>
            </div>
          </div>
          
          <div v-else class="no-orders">
            暂无订单记录
          </div>
        </section>
        
        <section class="user-section">
          <h3 class="section-title">账户信息</h3>
          
          <div class="user-info">
            <div class="info-item">
              <span class="label">姓名:</span>
              <span class="value">{{ userStore.user?.name }}</span>
            </div>
            <div class="info-item">
              <span class="label">邮箱:</span>
              <span class="value">{{ userStore.user?.email }}</span>
            </div>
            <div class="info-item">
              <span class="label">电话:</span>
              <span class="value">{{ userStore.user?.phone }}</span>
            </div>
            <div class="info-item">
              <span class="label">地址:</span>
              <span class="value">{{ userStore.user?.address }}</span>
            </div>
          </div>
          
          <button class="edit-btn" @click="editProfile">
            编辑个人信息
          </button>
        </section>
      </main>
    </div>
    
    <div v-else class="login-container">
      <div class="login-form">
        <h3>登录账户</h3>
        
        <div class="form-group">
          <label>邮箱或用户名:</label>
          <input v-model="loginForm.username" type="text" placeholder="请输入邮箱或用户名" />
        </div>
        
        <div class="form-group">
          <label>密码:</label>
          <input v-model="loginForm.password" type="password" placeholder="请输入密码" />
        </div>
        
        <button class="login-btn" @click="login">
          登录
        </button>
        
        <p class="signup-link">
          没有账户？<a href="#">注册新账户</a>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'
import { useOrderStore } from '../stores/orders'

const userStore = useUserStore()
const orderStore = useOrderStore()
const route = useRoute()
const router = useRouter()

// 使用stores中的状态
const isLoggedIn = userStore.isLoggedIn

const loginForm = ref({
  username: '',
  password: ''
})

const getStatusText = (status: string) => {
  const statusMap: Record<string, string> = {
    pending: '待支付',
    processing: '待发货',
    shipped: '已发货',
    delivered: '已签收'
  }
  return statusMap[status] || '未知'
}

const login = () => {
  if (!loginForm.value.username || !loginForm.value.password) {
    alert('请输入用户名和密码')
    return
  }
  const ok = userStore.login(loginForm.value.username, loginForm.value.password)
  if (ok) {
    loginForm.value = { username: '', password: '' }
    // 如果有redirect回跳地址，登录成功跳转过去；否则留在用户中心
    const redirectUrl = route.query.redirect as string
    if(redirectUrl){
      router.push(redirectUrl)
    }
  } else {
    alert('用户名密码错误！模拟登录：任意非空账号密码即可登录')
  }
}

const logout = () => {
  userStore.logout()
}

const viewOrderDetail = (orderId: string) => {
  alert(`查看订单详情: ${orderId}`)
}

const editProfile = () => {
  alert('编辑个人信息功能开发中...')
}
</script>


<style scoped>
.user-center {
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

.user-container {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 30px;
}

.user-sidebar {
  height: fit-content;
  position: sticky;
  top: 100px;
}

.user-card {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  padding: 30px 20px;
  text-align: center;
}

.user-avatar {
  font-size: 64px;
  margin-bottom: 15px;
}

.user-name {
  font-size: 18px;
  font-weight: 600;
  margin: 0 0 8px;
  color: #333;
}

.user-email {
  font-size: 14px;
  color: #999;
  margin: 0 0 20px;
  word-break: break-all;
}

.logout-btn {
  width: 100%;
  padding: 10px;
  background-color: #f5f5f5;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  color: #666;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s ease;
}

.logout-btn:hover {
  background-color: #ffebee;
  border-color: #f44336;
  color: #f44336;
}

.user-content {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.user-section {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  padding: 30px;
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  margin: 0 0 20px;
  color: #333;
}

.orders-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.order-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  transition: background-color 0.3s ease;
}

.order-item:hover {
  background-color: #f9f9f9;
}

.order-header {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
}

.order-id {
  font-weight: 600;
  color: #333;
}

.order-status {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  width: fit-content;
}

.order-status.pending {
  background-color: #fff3cd;
  color: #856404;
}

.order-status.processing {
  background-color: #d1ecf1;
  color: #0c5460;
}

.order-status.shipped {
  background-color: #d4edda;
  color: #155724;
}

.order-status.delivered {
  background-color: #d4edda;
  color: #155724;
}

.order-content {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  flex: 1;
  text-align: right;
}

.order-date {
  font-size: 12px;
  color: #999;
}

.order-amount {
  font-size: 16px;
  font-weight: 600;
  color: #ff6b6b;
}

.order-action {
  margin-left: 20px;
}

.detail-btn {
  padding: 8px 16px;
  background-color: #4caf50;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.3s ease;
}

.detail-btn:hover {
  background-color: #45a049;
}

.no-orders {
  text-align: center;
  padding: 40px 20px;
  color: #999;
  font-size: 14px;
}

.user-info {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 20px;
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.label {
  font-weight: 600;
  color: #555;
  font-size: 14px;
}

.value {
  color: #333;
}

.edit-btn {
  padding: 10px 20px;
  background-color: #4caf50;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.3s ease;
}

.edit-btn:hover {
  background-color: #45a049;
}

.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 400px;
}

.login-form {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  padding: 40px;
  width: 100%;
  max-width: 400px;
}

.login-form h3 {
  font-size: 20px;
  font-weight: 600;
  margin: 0 0 30px;
  text-align: center;
  color: #333;
}

.form-group {
  margin-bottom: 20px;
  display: flex;
  flex-direction: column;
}

.form-group label {
  font-weight: 600;
  margin-bottom: 8px;
  color: #555;
  font-size: 14px;
}

.form-group input {
  padding: 10px 12px;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  font-size: 14px;
  transition: border-color 0.3s ease;
}

.form-group input:focus {
  outline: none;
  border-color: #4caf50;
  box-shadow: 0 0 0 2px rgba(76, 175, 80, 0.1);
}

.login-btn {
  width: 100%;
  padding: 12px;
  background-color: #4caf50;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  margin-bottom: 20px;
  transition: background-color 0.3s ease;
}

.login-btn:hover {
  background-color: #45a049;
}

.signup-link {
  text-align: center;
  font-size: 14px;
  color: #666;
  margin: 0;
}

.signup-link a {
  color: #4caf50;
  text-decoration: none;
  font-weight: 600;
}

.signup-link a:hover {
  color: #45a049;
}

@media (max-width: 768px) {
  .user-container {
    grid-template-columns: 1fr;
  }

  .user-sidebar {
    position: relative;
    top: 0;
  }

  .user-info {
    grid-template-columns: 1fr;
  }

  .order-item {
    flex-direction: column;
    align-items: flex-start;
  }

  .order-content {
    align-items: flex-start;
    text-align: left;
  }

  .order-action {
    margin-left: 0;
    margin-top: 10px;
    width: 100%;
  }

  .detail-btn {
    width: 100%;
  }
}
</style>
