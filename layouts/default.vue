<template>
  <div class="h-dvh w-dvw flex flex-col bg-pastel-bg text-pastel-text font-sans">
    <AppHeader @toggle-sidebar="toggleSidebar"/>

    <!-- 메인 컨텐츠 영역 -->
    <main class="flex-grow md:pl-64 w-screen bg-pastel-bg break-words">
      <div class="h-full bg-white md:border border-pastel-border md:rounded-tl-xl">
        <slot/>
      </div>
    </main>
  </div>

  <AppSidebar
      :is-open="isSidebarOpen"
      @close="closeSidebar"
      @select-nav-item="selectNavItem"
      :active-nav-item="activeNavItem"
  />
  <AlertDialog/>
</template>

<script setup>
import {ref} from 'vue'
import {useRouter} from 'vue-router'

const isSidebarOpen = ref(false)
const activeNavItem = ref('home')
const router = useRouter()

const navRoutes = {
  home: '/',
  learn: '/about',
  test: '/test',
  result: '/result',
}

function toggleSidebar() {
  isSidebarOpen.value = !isSidebarOpen.value
}

function closeSidebar() {
  isSidebarOpen.value = false
}

function selectNavItem(itemId) {
  activeNavItem.value = itemId
  closeSidebar()
  const route = navRoutes[itemId]
  if (route) {
    router.push(route)
  }
}
</script>