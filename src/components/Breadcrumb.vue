<template>
  <nav class="breadcrumb" v-if="breadcrumbs.length > 1">
    <template v-for="(item, index) in breadcrumbs" :key="index">
      <!-- 中间的分隔符 -->
      <span v-if="index > 0" class="separator">&gt;</span>

      <!-- 最后一项不可点击 -->
      <span v-if="index === breadcrumbs.length - 1" class="current">{{ item.name }}</span>

      <!-- 前面的项可点击 -->
      <router-link v-else :to="item.path" class="link">{{ item.name }}</router-link>
    </template>
  </nav>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const breadcrumbs = computed(() => {
  // 取当前匹配路由中带 breadcrumbName 的层级
  const crumbs = route.matched
    .filter(r => r.meta.breadcrumbName)
    .map(r => ({
      name: r.meta.breadcrumbName as string,
      path: r.path
    }))

  // 本项目路由为扁平结构，若当前不是首页，则固定前置「首页」形成层级
  if (crumbs.length > 0 && crumbs[0].path !== '/') {
    crumbs.unshift({ name: '首页', path: '/' })
  }

  return crumbs
})
</script>

<style scoped>
.breadcrumb {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  margin-bottom: 16px;
  font-size: 14px;
  color: #666;
}

.separator {
  margin: 0 8px;
  color: #bbb;
}

.link {
  color: #4caf50;
  text-decoration: none;
}

.link:hover {
  text-decoration: underline;
}

.current {
  color: #333;
  font-weight: 500;
}
</style>
