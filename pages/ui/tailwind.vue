<template>
  <div>
    <div class="flex">
      <div class="w-14 flex-none bg-blue-500">01</div>
      <div class="w-64 flex-1 bg-cyan-500">02</div>
      <div class="w-32 flex-1 bg-pink-500">03</div>
    </div>
    <div class="flex">
      <button class="rounded-sm bg-cyan-400 px-4 py-2 text-sm font-semibold text-white">Save Changes</button>
      <button class="rounded-md bg-cyan-400 px-4 py-2 text-sm font-semibold text-white">Save Changes</button>
      <button class="rounded-lg bg-cyan-400 px-4 py-2 text-sm font-semibold text-white">Save Changes</button>
      <button class="rounded-xl bg-cyan-400 px-4 py-2 text-sm font-semibold text-white">Save Changes</button>
    </div>
    <div class="flex">
    </div>
  </div>
</template>

<script setup lang="ts">
let str = ref('');
</script>

<style scoped>

</style>