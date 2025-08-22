<template>
  <div>
    <!-- Backdrop -->
    <div 
      class="fixed inset-0 bg-black/30 z-20 transition-opacity duration-300 md:hidden"
      :class="isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'"
      @click="$emit('close')"
    ></div>
    
    <!-- Sidebar -->
    <aside
      class="fixed top-0 md:top-14 left-0 bottom-0 w-full md:w-64 bg-pastel-bg z-30 transform transition-transform duration-300 md:translate-x-0"
      :class="isOpen ? 'translate-x-0' : '-translate-x-full'"
    >
      <nav class="p-2 md:p-4 md:pt-0">
        <ul class="space-y-2">
          <!-- Mobile Header -->
          <li class="md:hidden flex justify-between p-2">
            <div class="font-semibold"> <!-- todo : 추후 이미지 링크로 변경 -->
              Enneagram
            </div>
            <button class="self-end" @click="$emit('close')">
              <X class="w-6 h-6" />
            </button>
          </li>

          <li v-for="(item, index) in navItems" :key="index">
            <a 
              href="#" 
              @click.prevent="$emit('select-nav-item', item.id)"
              class="flex items-center p-2 md:p-3  md:text-md rounded-lg text-pastel-text hover:bg-pastel-hover transition-colors"
              :class="{ 'bg-pastel-hover text-pastel-primary': activeNavItem === item.id }"
            >
              <component :is="item.icon" class="h-5 w-5 mr-3" />
              {{ item.label }}
            </a>
          </li>
        </ul>
      </nav>
    </aside>
  </div>
</template>

<script setup>
import {BarChart, BookOpen, Home, X, ClipboardList} from 'lucide-vue-next'

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  },
  activeNavItem: {
    type: String,
    default: 'home'
  }
})

defineEmits(['close', 'select-nav-item'])

// Navigation items
const navItems = [
  { id: 'home', label: '홈', icon: Home },
  { id: 'learn', label: '에니어그램', icon: BookOpen },
  { id: 'test', label: '테스트', icon: ClipboardList },
  { id: 'result', label: '결과', icon: BarChart },
]
</script>