<template>
  <header class="h-10 md:h-14 z-30 px-1 md:px-4 flex items-center justify-between text-pastel-text shadow-md md:shadow-none">
    <!-- 왼쪽영역 -->
    <div class="flex items-center gap-2">
      <button @click="$emit('toggle-sidebar')" class="p-2 rounded-md hover:bg-pastel-hover md:hidden">
        <Menu class="h-5 w-5"/>
      </button>
      <div class="flex items-center gap-2">
        <img src="/assets/images/pawprint.svg" alt="Enneagram Logo" class="h-6 w-6 hidden md:block md:h-8 md:w-8 text-pastel-text" />
        <h1 class="hidden md:block text-lg md:text-xl font-semibold">Enneagram</h1>
      </div>
    </div>

    <!-- 중앙영역 -->
    <div class="flex items-center gap-2 md:hidden">
      <img src="/assets/images/pawprint.svg" alt="Enneagram Logo" class="h-5 w-5 text-pastel-text" />
      <h1 class="text-md text-lg font-semibold">Enneagram</h1>
    </div>

    <!-- 오른쪽영역 -->
    <button class="p-2 rounded-md hover:bg-pastel-hover">
      <User class="h-5 w-5"/>
    </button>
  </header>
</template>

<script setup>
import {Menu, User} from 'lucide-vue-next'
</script>