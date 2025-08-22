<template>
  <div class="flex flex-col items-center p-4 min-h-screen">
    <h1 class="text-3xl font-bold text-pastel-primary mb-3">에니어그램 유형 상세</h1>

    <div v-if="typeData" class="w-full max-w-2xl bg-white rounded-xl shadow-lg p-6">
      <h2 class="text-2xl font-semibold text-pastel-primary text-center mb-4">{{ typeData.name }}</h2>
      <div class="flex justify-center mb-6">
        <div class="h-24 w-24 rounded-full bg-pastel-primary flex items-center justify-center text-white text-3xl font-bold">
          {{ typeData.type }}
        </div>
      </div>
      <p class="text-pastel-text text-center mb-6">{{ typeData.description }}</p>

      <!-- Traits Section -->
      <div class="space-y-4 mb-8">
        <div v-for="(trait, index) in typeData.traits" :key="index" class="bg-pastel-secondary rounded-lg p-4">
          <h3 class="font-medium text-pastel-primary mb-1">{{ trait.title }}</h3>
          <p class="text-sm text-pastel-text">{{ trait.description }}</p>
        </div>
      </div>

      <!-- Full Description Section -->
      <div v-if="typeData.fullDescription && typeData.fullDescription.length > 0" class="mb-8">
        <h3 class="text-xl font-semibold text-pastel-primary mb-4">상세 설명</h3>
        <div class="space-y-3 text-pastel-text">
          <p v-for="(paragraph, index) in typeData.fullDescription" :key="index">{{ paragraph }}</p>
        </div>
      </div>

      <!-- Pros Section -->
      <div v-if="typeData.pros && typeData.pros.length > 0" class="mb-8">
        <h3 class="text-xl font-semibold text-pastel-primary mb-4">장점</h3>
        <ul class="list-disc list-inside space-y-2 text-pastel-text">
          <li v-for="(pro, index) in typeData.pros" :key="index">{{ pro }}</li>
        </ul>
      </div>

      <!-- Cons Section -->
      <div v-if="typeData.cons && typeData.cons.length > 0" class="mb-8">
        <h3 class="text-xl font-semibold text-pastel-primary mb-4">단점</h3>
        <ul class="list-disc list-inside space-y-2 text-pastel-text">
          <li v-for="(con, index) in typeData.cons" :key="index">{{ con }}</li>
        </ul>
      </div>

      <!-- Wise Sayings Section -->
      <div v-if="typeData.wiseSayings && typeData.wiseSayings.length > 0" class="mb-8">
        <h3 class="text-xl font-semibold text-pastel-primary mb-4">명언</h3>
        <div class="space-y-4">
          <div v-for="(saying, index) in typeData.wiseSayings" :key="index" class="bg-pastel-secondary rounded-lg p-4">
            <p class="font-medium text-pastel-primary mb-1">{{ saying.author }}</p>
            <p class="text-sm text-pastel-text italic">"{{ saying.quote }}"</p>
          </div>
        </div>
      </div>

      <div class="mt-8 text-center">
        <Button @click="router.back()">뒤로 가기</Button>
      </div>
    </div>
    <div v-else class="text-center text-pastel-text">
      <p>유형 정보를 찾을 수 없습니다.</p>
      <Button @click="router.push('/')" class="mt-4">홈으로</Button>
    </div>
  </div>
</template>

<script setup lang="ts">
import {ref, computed, onMounted} from 'vue';
import {useRoute, useRouter} from 'vue-router';
import {enneagramTypes} from '~/lib/enneagram-data';
import {Button} from '~/components/ui/button';

const route = useRoute();
const router = useRouter();

const typeData = computed(() => {
  const typeId = parseInt(route.params.id as string, 10)
  if (isNaN(typeId)) return undefined
  return enneagramTypes.find(type => type.type === typeId)
})

if (!typeData.value) {
  throw createError({
    statusCode: 404,
    statusMessage: `Type with ID '${ route.params.id }' not found`,
    fatal: true
  })
}
</script>