<template>
  <div class="cart">
    <h2 class="page-title">购物车</h2>

    <div v-if="cartItems.length > 0" class="cart-container">
      <div class="cart-items">
        <div v-for="item in cartItems" :key="item.id" class="cart-item">
          <img :src="item.image" :alt="item.name" class="item-image" />

          <div class="item-details">
            <h3 class="item-name">{{ item.name }}</h3>
            <p class="item-price">¥{{ item.price.toFixed(2) }}</p>
          </div>

          <div class="item-quantity">
            <button @click="decreaseQuantity(item.id)" class="qty-btn">-</button>
            <input
              type="number"
              v-model.number="item.quantity"
              class="qty-input"
              min="1"
              @change="validateQuantity(item)"
            />
            <button @click="increaseQuantity(item.id)" class="qty-btn">+</button>
          </div>

          <div class="item-subtotal">
            ¥{{ (item.price * item.quantity).toFixed(2) }}
          </div>

          <button @click="removeItem(item.id)" class="remove-btn">删除</button>
        </div>
      </div>

      <aside class="cart-summary">
        <div class="summary-card">
          <h3>订单汇总</h3>

          <div class="summary-item">
            <span>商品总数:</span>
            <span>{{ totalQuantity }}</span>
          </div>

          <div class="summary-item">
            <span>商品总价:</span>
            <span>¥{{ totalPrice.toFixed(2) }}</span>
          </div>

          <!-- 优惠券输入 -->
          <div class="coupon-section">
            <div class="coupon-input-group">
              <input
                v-model="couponInput"
                type="text"
                placeholder="输入优惠码（如 SAVE10）"
                class="coupon-input"
              />
              <button @click="handleApplyCoupon" class="coupon-btn">使用</button>
            </div>
            <p v-if="couponMessage" :class="['coupon-message', couponMessageType]">{{ couponMessage }}</p>
          </div>

          <!-- 折扣行 -->
          <div v-if="cartStore.discountAmount > 0" class="summary-item discount">
            <span>优惠:</span>
            <span class="discount-amount">-¥{{ cartStore.discountAmount.toFixed(2) }}</span>
          </div>

          <div class="summary-divider"></div>

          <div class="summary-total">
            <span>应付总额:</span>
            <span class="total-price">¥{{ cartStore.finalTotal.toFixed(2) }}</span>
          </div>

          <button class="checkout-btn" @click="goToCheckout">
            去结算
          </button>

          <router-link to="/" class="continue-shopping">
            继续购物
          </router-link>
        </div>
      </aside>
    </div>

    <div v-else class="empty-cart">
      <div class="empty-icon">🛒</div>
      <p class="empty-text">购物车为空</p>
      <router-link to="/" class="back-to-home">返回首页继续购物</router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'

const router = useRouter()
const cartStore = useCartStore()

// 使用store中的状态
const cartItems = cartStore.items
const totalQuantity = cartStore.cartCount
const totalPrice = cartStore.cartTotal

const increaseQuantity = (itemId: number) => {
  cartStore.increaseQuantity(itemId)
}

const decreaseQuantity = (itemId: number) => {
  cartStore.decreaseQuantity(itemId)
}

const removeItem = (itemId: number) => {
  cartStore.removeFromCart(itemId)
}

// 校验用户直接输入的数量
const validateQuantity = (item: any) => {
  if (isNaN(item.quantity) || item.quantity < 1) {
    item.quantity = 1
  }
  if (!Number.isInteger(item.quantity)) {
    item.quantity = Math.floor(item.quantity)
  }
  cartStore.updateQuantity(item.id, item.quantity)
}

// 优惠券输入
const couponInput = ref('')
const couponMessage = ref('')
const couponMessageType = ref('success')

const handleApplyCoupon = () => {
  const code = couponInput.value.trim().toUpperCase()
  if (!code) {
    couponMessage.value = '请输入优惠码'
    couponMessageType.value = 'error'
    return
  }

  const success = cartStore.applyCoupon(code)
  if (success) {
    couponMessage.value = '优惠券已应用'
    couponMessageType.value = 'success'
  } else {
    couponMessage.value = '无效的优惠码'
    couponMessageType.value = 'error'
  }
}

const goToCheckout = () => {
  router.push('/checkout')
}
</script>

<style scoped>
.cart {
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

.cart-container {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 30px;
}

.cart-items {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.cart-item {
  display: grid;
  grid-template-columns: 80px 1fr 150px 120px 60px;
  align-items: center;
  gap: 15px;
  padding: 20px;
  border-bottom: 1px solid #e0e0e0;
  transition: background-color 0.3s ease;
}

.cart-item:hover {
  background-color: #f9f9f9;
}

.item-image {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 4px;
}

.item-details {
  min-width: 0;
}

.item-name {
  font-size: 16px;
  font-weight: 600;
  margin: 0 0 5px;
  color: #333;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.item-price {
  font-size: 14px;
  color: #ff6b6b;
  margin: 0;
}

.item-quantity {
  display: flex;
  align-items: center;
  gap: 8px;
}

.qty-btn {
  width: 30px;
  height: 30px;
  border: 1px solid #e0e0e0;
  background-color: white;
  cursor: pointer;
  border-radius: 4px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.qty-btn:hover {
  border-color: #4caf50;
  color: #4caf50;
}

.qty-input {
  width: 50px;
  padding: 5px;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  text-align: center;
  font-size: 14px;
}

.item-subtotal {
  font-size: 16px;
  font-weight: 600;
  color: #ff6b6b;
  text-align: right;
}

.remove-btn {
  padding: 6px 12px;
  background-color: #f5f5f5;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  cursor: pointer;
  color: #999;
  font-size: 12px;
  transition: all 0.3s ease;
}

.remove-btn:hover {
  background-color: #ffebee;
  border-color: #f44336;
  color: #f44336;
}

.cart-summary {
  height: fit-content;
  position: sticky;
  top: 100px;
}

.summary-card {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  padding: 20px;
}

.summary-card h3 {
  margin: 0 0 20px;
  font-size: 18px;
  color: #333;
}

.summary-item {
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
  font-size: 14px;
  color: #666;
}

.coupon-section {
  margin-bottom: 12px;
}

.coupon-input-group {
  display: flex;
  gap: 8px;
}

.coupon-input {
  flex: 1;
  padding: 8px;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  font-size: 14px;
}

.coupon-btn {
  padding: 8px 12px;
  background-color: #4caf50;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.coupon-message {
  font-size: 12px;
  margin: 6px 0 0;
}

.coupon-message.success {
  color: #4caf50;
}

.coupon-message.error {
  color: #f44336;
}

.discount-amount {
  color: #f44336;
  font-weight: 600;
}

.summary-divider {
  height: 1px;
  background-color: #e0e0e0;
  margin: 15px 0;
}

.summary-total {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
  font-size: 16px;
  font-weight: 600;
}

.total-price {
  color: #ff6b6b;
  font-size: 20px;
}

.checkout-btn {
  width: 100%;
  padding: 12px;
  background-color: #4caf50;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  margin-bottom: 10px;
  transition: background-color 0.3s ease;
}

.checkout-btn:hover {
  background-color: #45a049;
}

.continue-shopping {
  display: block;
  text-align: center;
  color: #4caf50;
  text-decoration: none;
  font-size: 14px;
  padding: 8px 0;
  border-top: 1px solid #e0e0e0;
}

.continue-shopping:hover {
  color: #45a049;
}

.empty-cart {
  text-align: center;
  padding: 60px 20px;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.empty-icon {
  font-size: 64px;
  margin-bottom: 20px;
}

.empty-text {
  font-size: 18px;
  color: #999;
  margin-bottom: 20px;
}

.back-to-home {
  display: inline-block;
  color: #4caf50;
  text-decoration: none;
  padding: 10px 20px;
  border: 1px solid #4caf50;
  border-radius: 4px;
  transition: all 0.3s ease;
}

.back-to-home:hover {
  background-color: #4caf50;
  color: white;
}

@media (max-width: 768px) {
  .cart-container {
    grid-template-columns: 1fr;
  }

  .cart-item {
    grid-template-columns: 60px 1fr;
    gap: 10px;
  }

  .item-quantity,
  .item-subtotal,
  .remove-btn {
    grid-column: 2;
  }

  .cart-summary {
    position: relative;
    top: 0;
  }
}
</style>
