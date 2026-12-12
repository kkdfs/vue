import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'
import { pinia } from './stores'

// 任务5.3：挂载路由（注意 pinia 在 router 之前注册）
createApp(App).use(pinia).use(router).mount('#app')
