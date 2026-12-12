<template>
  <div class="checkout-page">
    <h2 class="page-title">订单结算</h2>
    <div class="checkout-container">
      <!--左侧 收货信息表单-->
      <div class="checkout-form">
        <div class="form-block">
          <h3>收货地址</h3>
          <div class="form-group">
            <label>收货人姓名 <span class="red">*</span></label>
            <input v-model="orderForm.receiverName" type="text" placeholder="请输入收货人姓名"/>
            <div v-if="errors.receiverName" class="err-msg">{{ errors.receiverName }}</div>
          </div>
          <div class="form-group">
            <label>手机号码 <span class="red">*</span></label>
            <input v-model="orderForm.phone" type="text" placeholder="请输入11位手机号"/>
            <div v-if="errors.phone" class="err-msg">{{ errors.phone }}</div>
          </div>
          <div class="form-group">
            <label>所在城市 <span class="red">*</span></label>
            <input v-model="orderForm.city" type="text" placeholder="例：浙江省宁波市"/>
            <div v-if="errors.city" class="err-msg">{{ errors.city }}</div>
          </div>
          <div class="form-group">
            <label>详细地址 <span class="red">*</span></label>
            <textarea v-model="orderForm.address" rows="3" placeholder="街道、小区门牌号"></textarea>
            <div v-if="errors.address" class="err-msg">{{ errors.address }}</div>
          </div>
        </div>

        <div class="form-block">
          <h3>配送方式</h3>
          <label class="radio-item">
            <input v-model="orderForm.delivery" type="radio" value="standard"/>
            <span>标准配送（免运费）</span>
          </label>
          <label class="radio-item">
            <input v-model="orderForm.delivery" type="radio" value="express"/>
            <span>加急配送（+¥10）</span>
          </label>
        </div>

        <div class="form-block">
          <h3>优惠券</h3>
          <div class="coupon-row">
            <input v-model="couponInput" placeholder="输入优惠码"/>
            <button @click="applyCoupon">使用优惠券</button>
          </div>
          <p v-if="couponMsg" :class="[couponMsgType]">{{ couponMsg }}</p>
        </div>
      </div>

      <!--右侧订单汇总 sticky卡片-->
      <aside class="checkout-sidebar">
        <div class="summary-card">
          <h3>订单明细</h3>
          <div class="goods-list">
            <div v-for="item in cartStore.items" :key="item.id" class="goods-row">
              <span class="name">{{ item.name }}</span>
              <span>×{{ item.quantity }}</span>
              <span class="price">¥{{ (item.price * item.quantity).toFixed(2) }}</span>
            </div>
          </div>
          <hr/>
          <div class="calc-row">
            <span>商品合计</span>
            <span>¥{{ cartStore.cartTotal.toFixed(2) }}</span>
          </div>
          <div class="calc-row">
            <span>优惠</span>
            <span class="red">-¥{{ cartStore.discountAmount.toFixed(2) }}</span>
          </div>
          <div class="calc-row">
            <span>运费</span>
            <span>¥{{ shippingFee }}</span>
          </div>
          <hr/>
          <div class="calc-row total-row">
            <span>应付总额</span>
            <span class="total-price">¥{{ finalPay.toFixed(2) }}</span>
          </div>
          <button class="submit-order" @click="submitOrder">提交订单</button>
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'
import { useOrderStore } from '../stores/orders'

const router = useRouter()
const cartStore = useCartStore()
const orderStore = useOrderStore()

// 订单表单
const orderForm = ref({
  receiverName:'',
  phone:'',
  city:'',
  address:'',
  delivery:'standard' // standard / express
})

//表单错误
const errors = ref<Record<string,string>>({})

//优惠券
const couponInput = ref('')
const couponMsg = ref('')
const couponMsgType = ref('success')

//运费
const shippingFee = computed(()=>{
  return orderForm.value.delivery === 'express' ? 10 : 0
})
//最终实付
const finalPay = computed(()=>{
  const goodsTotal = Number(cartStore.cartTotal) || 0
  const discount = Number(cartStore.discountAmount) || 0
  const ship = shippingFee.value
  return goodsTotal - discount + ship
})


//应用优惠券
const applyCoupon = ()=>{
  couponMsg.value = ''
  const code = couponInput.value.trim().toUpperCase()
  if(!code){
    couponMsg.value='请输入优惠码'
    couponMsgType.value='error'
    return
  }
  const ok = cartStore.applyCoupon(code)
  couponMsg.value = ok ? '优惠券已生效' : '无效优惠码'
  couponMsgType.value = ok ? 'success' : 'error'
}

//表单校验函数
const validateForm = () =>{
  errors.value = {}
  const form = orderForm.value
  if(!form.receiverName.trim()) errors.value.receiverName = '请填写收货人姓名'
  if(!form.phone.trim()){
    errors.value.phone='请填写手机号'
  }else if(!/^1[3-9]\d{9}$/.test(form.phone)){
    errors.value.phone='手机号格式错误'
  }
  if(!form.city.trim()) errors.value.city='请填写城市'
  if(!form.address.trim()) errors.value.address='请填写详细收货地址'

  return Object.keys(errors.value).length === 0
}

const submitOrder = ()=>{
  if(!validateForm()) return
  if(cartStore.isEmpty){
    alert('购物车没有商品，不能下单')
    return
  }
  // 把购物车商品，提取需要字段，传给orderStore
  const submitItems = cartStore.items.map(item=>{
    return {
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity
    }
  })
  // 拼接完整收货地址字符串，对应你的Order.shippingAddress
  const fullAddr = `${orderForm.value.receiverName}，${orderForm.value.phone}，${orderForm.value.city} ${orderForm.value.address}`

  // 调用你写的 createOrder(items, amount, shippingAddress)
  const newOrder = orderStore.createOrder(
    submitItems,
    finalPay.value,
    fullAddr
  )

  alert(`下单成功！订单号：${newOrder.id}`)
  // 下单完成清空购物车
  cartStore.clearCart()
  // 跳转到用户中心，查看我的订单
  router.push({name:'UserCenter'})
}
</script>

<style scoped>
.checkout-page{
  max-width:1280px;
  margin:0 auto;
  padding:20px;
}
.page-title{
  font-size:28px;
  margin-bottom:24px;
}
.checkout-container{
  display:grid;
  grid-template-columns: 1fr 340px;
  gap:30px;
}
.form-block{
  background:#fff;
  padding:24px;
  border-radius:8px;
  box-shadow:0 1px 4px #00000015;
  margin-bottom:20px;
}
.form-block h3{
  margin:0 0 18px;
  font-size:17px;
}
.form-group{
  margin-bottom:16px;
  display:flex;
  flex-direction:column;
  gap:6px;
}
.form-group input,.form-group textarea{
  padding:10px 12px;
  border:1px solid #ddd;
  border-radius:4px;
  font-size:14px;
}
.red{
  color:#f44336;
}
.err-msg{
  font-size:12px;
  color:#f44336;
}
.radio-item{
  display:block;
  margin-bottom:10px;
  cursor:pointer;
}
.coupon-row{
  display:flex;
  gap:8px;
}
.coupon-row input{
  flex:1;
  padding:8px 10px;
  border:1px solid #ddd;
  border-radius:4px;
}
.coupon-row button{
  padding:8px 14px;
  background:#4caf50;
  color:white;
  border:none;
  border-radius:4px;
}
.success{color:#2e7d32}
.error{color:#d32f2f}

.checkout-sidebar{
  position:sticky;
  top:90px;
  height:fit-content;
}
.summary-card{
  background:#fff;
  padding:24px;
  border-radius:8px;
  box-shadow:0 1px 4px #00000018;
}
.goods-row{
  display:flex;
  justify-content:space-between;
  margin:8px 0;
  font-size:14px;
}
.calc-row{
  display:flex;
  justify-content:space-between;
  margin:8px 0;
}
.total-row{
  margin-top:12px;
}
.total-price{
  font-size:18px;
  color:#f44336;
  font-weight:bold;
}
.submit-order{
  width:100%;
  margin-top:16px;
  padding:12px;
  background:#4caf50;
  color:#fff;
  border:none;
  border-radius:4px;
  font-size:16px;
  cursor:pointer;
}
.submit-order:hover{
  background:#388e3c;
}

@media(max-width:768px){
  .checkout-container{
    grid-template-columns:1fr;
  }
  .checkout-sidebar{
    position:relative;
    top:0;
  }
}
</style>
