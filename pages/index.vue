<template>
  <div class="h-screen flex flex-col">
    <header class="flex items-center justify-between p-2 bg-white shadow-md">
      <!-- 햄버거 버튼 -->
      <button @click="toggleMenu" class="flex items-center">
        <Icon name="i-heroicons:bars-3-20-solid"></Icon>
      </button>

      <!-- 중앙 타이틀 -->
      <h1 class="text-base font-semibold text-gray-800">Enneagram</h1>

      <!-- 우측 빈 공간 (정렬용) -->
      <div class="w-6"></div>
    </header>

    <div class="flex-1 overflow-auto bg-gray-100 flex flex-col-reverse bg-transparent">
      <div class="p-5"></div>
      <div class="flex justify-center">
        <!-- 아웃라인 있는 버튼 -->
        <button class="px-6 py-2 text-white bg-blue-500 border border-blue-500 rounded-full">테스트하기</button>
      </div>
    </div>


    <!-- 사이드 메뉴 -->
    <div
        class="fixed inset-y-0 left-0 w-64 bg-white shadow-md transition-transform duration-300 ease-in-out"
        :class="menuOpen ? 'translate-x-0' : '-translate-x-full'"
    >
      <button @click="menuOpen = false" class="p-2 absolute top-2 right-2">
        <Icon name="i-heroicons:x-mark" class="w-6 h-6 text-gray-700"/>
      </button>
      <nav class="p-4">
        <ul class="space-y-4">
          <li><a href="#" class="block text-gray-800">Home</a></li>
          <li><a href="#" class="block text-gray-800">About</a></li>
          <li><a href="#" class="block text-gray-800">Contact</a></li>
        </ul>
      </nav>
    </div>

    <!-- 오버레이 (배경 클릭 시 닫힘) -->
    <div
        v-if="menuOpen"
        class="fixed inset-0 bg-gray-50 bg-opacity-50"
        @click="menuOpen = false"
    >
    </div>
  </div>
</template>

<script setup lang="ts">

const menuOpen = ref(false);
const toggleMenu = () => {
  (menuOpen.value = !menuOpen.value);
};
</script>

<style scoped>

</style>