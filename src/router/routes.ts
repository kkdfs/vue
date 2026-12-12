import type { RouteRecordRaw } from 'vue-router'
import Home from '../pages/Home.vue'
import ProductDetail from '../pages/ProductDetail.vue'
import Category from '../pages/Category.vue'
import Cart from '../pages/Cart.vue'
import Checkout from '../pages/Checkout.vue'
import UserCenter from '../pages/UserCenter.vue'
import NewProducts from '../pages/NewProducts.vue'
import HotSales from '../pages/HotSales.vue'
import About from '../pages/About.vue'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: { breadcrumbName: '首页' }
  },
  {
    path: '/product/:id',
    name: 'ProductDetail',
    component: ProductDetail,
    meta: { breadcrumbName: '商品详情' }
  },
  {
    path: '/category/:type?',
    name: 'Category',
    component: Category,
    meta: { breadcrumbName: '分类浏览' }
  },
  {
    path: '/cart',
    name: 'Cart',
    component: Cart,
    meta: { breadcrumbName: '购物车' }
  },
  {
    path: '/checkout',
    name: 'Checkout',
    component: () => import('../pages/Checkout.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/user',
    name: 'UserCenter',
    component: () => import('../pages/UserCenter.vue')
  },
  {
    path: '/new-products',
    name: 'NewProducts',
    component: NewProducts,
    meta: { breadcrumbName: '新品上市' }
  },
  {
    path: '/hot-sales',
    name: 'HotSales',
    component: HotSales,
    meta: { breadcrumbName: '热卖排行' }
  },
  {
    path: '/about',
    name: 'About',
    component: About,
    meta: { breadcrumbName: '关于我们' }
  }
]

export default routes
