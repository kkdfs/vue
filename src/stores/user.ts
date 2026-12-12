import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface User {
  id: number
  name: string
  email: string
  phone: string
  address: string
}

export const useUserStore = defineStore('user', () => {
  // State
  const isLoggedIn = ref(false)
  const user = ref<User | null>(null)

  // Getters
  const userName = computed(() => {
    return user.value?.name || '游客'
  })

  const userEmail = computed(() => {
    return user.value?.email || ''
  })

  const isAuthenticated = computed(() => {
    return isLoggedIn.value && user.value !== null
  })

  // Actions
  const login = (username: string, password: string) => {
    // 简单的模拟登录逻辑
    if (username.trim() && password.trim()) {
      isLoggedIn.value = true
      user.value = {
        id: 1,
        name: username,
        email: `${username}@example.com`,
        phone: '13800138000',
        address: '北京市朝阳区'
      }
      return true
    }
    return false
  }

  const logout = () => {
    isLoggedIn.value = false
    user.value = null
  }

  const register = (username: string, email: string, password: string) => {
    if (username.trim() && email.trim() && password.trim()) {
      isLoggedIn.value = true
      user.value = {
        id: 2,
        name: username,
        email,
        phone: '',
        address: ''
      }
      return true
    }
    return false
  }

  const updateProfile = (updates: Partial<User>) => {
    if (user.value) {
      user.value = { ...user.value, ...updates }
    }
  }

  return {
    isLoggedIn,
    user,
    userName,
    userEmail,
    isAuthenticated,
    login,
    logout,
    register,
    updateProfile
  }
})
