<template>
  <div class="flex flex-col items-center justify-center p-4">
    <h1 class="text-3xl font-bold text-pastel-primary mb-6">테스트 결과</h1>

    <div v-if="isLoading" class="text-center text-pastel-text">
      <p>결과를 불러오는 중입니다...</p>
    </div>
    <div v-else-if="result" class="w-full max-w-md">
      <TestResults :result="result" @restart="retakeTest" />
      <div class="mt-4 text-center">
        <Button @click="router.push(`/about/${result.type}`)">내 유형 자세히 알아보기</Button>
      </div>
    </div>
    <div v-else class="text-center text-pastel-text">
      <p>결과를 불러올 수 없습니다. 테스트를 다시 진행해주세요.</p>
      <Button @click="retakeTest" class="mt-4">테스트 다시하기</Button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { enneagramTypes } from '~/lib/enneagram-data'; // Import the data

import TestResults from '~/components/TestResults.vue'; // Import the component
import { Button } from '~/components/ui/button'; // Assuming Button is needed for retake test

const router = useRouter();
const result = ref<any>(null); // Type will be more specific later
const isLoading = ref(true); // Add this

onMounted(() => {
  const highestType = sessionStorage.getItem('highestEnneagramType');

    if (highestType) {
    const typeNumber = parseInt(highestType, 10);
    result.value = enneagramTypes.find(type => type.type === typeNumber);
  }
  isLoading.value = false; // Set to false after data is processed
});

const retakeTest = () => {
  sessionStorage.removeItem('enneagramScores');
  sessionStorage.removeItem('highestEnneagramType');
  router.push('/test'); // Navigate back to the test page
};
</script>