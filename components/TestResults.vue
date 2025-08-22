<template>
  <div class="bg-white rounded-lg shadow-sm p-6 mt-6">
    <h2 class="text-xl font-semibold text-center text-pastel-primary mb-4">Your Enneagram Type</h2>
    <div class="flex justify-center mb-6">
      <div class="h-32 w-32 rounded-full bg-pastel-primary flex items-center justify-center text-white text-4xl font-bold">
        {{ result.type }}
      </div>
    </div>
    <h3 class="text-lg font-medium text-center mb-2">{{ result.name }}</h3>
    <p class="text-sm text-center mb-6">{{ result.description }}</p>
    
    <div class="space-y-4">
      <div v-for="(trait, index) in result.traits" :key="index" class="bg-pastel-hover rounded-lg p-4">
        <h4 class="font-medium mb-1">{{ trait.title }}</h4>
        <p class="text-sm">{{ trait.description }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  result: {
    type: Object,
    required: true
  }
})
</script>