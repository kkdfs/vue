import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Product } from './products'

export const useFavoritesStore = defineStore('favorites', () => {
  // State
  const favoriteIds = ref<number[]>([])
  const favorites = ref<Product[]>([])

  // Getters
  const favoritesCount = computed(() => {
    return favoriteIds.value.length
  })

  const isEmpty = computed(() => {
    return favoriteIds.value.length === 0
  })

  const isFavorited = (productId: number) => {
    return favoriteIds.value.includes(productId)
  }

  // Actions
  const addFavorite = (product: Product) => {
    if (!favoriteIds.value.includes(product.id)) {
      favoriteIds.value.push(product.id)
      favorites.value.push(product)
    }
  }

  const removeFavorite = (productId: number) => {
    const idIndex = favoriteIds.value.indexOf(productId)
    const favIndex = favorites.value.findIndex(p => p.id === productId)

    if (idIndex > -1) {
      favoriteIds.value.splice(idIndex, 1)
    }
    if (favIndex > -1) {
      favorites.value.splice(favIndex, 1)
    }
  }

  const toggleFavorite = (product: Product) => {
    if (isFavorited(product.id)) {
      removeFavorite(product.id)
    } else {
      addFavorite(product)
    }
  }

  const clearFavorites = () => {
    favoriteIds.value = []
    favorites.value = []
  }

  const getFavorites = () => {
    return favorites.value
  }

  return {
    favoriteIds,
    favorites,
    favoritesCount,
    isEmpty,
    isFavorited,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    clearFavorites,
    getFavorites
  }
})
