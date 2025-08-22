<template>
  <section class="max-w-6xl mx-auto py-8 px-4 flex flex-col justify-center h-full">
    <h1 class="text-3xl md:text-4xl font-bold text-pastel-primary mb-4 text-center">에니어그램이란?</h1>
    <p class="text-md md:text-lg text-pastel-text text-center mb-8">
      에니어그램(Enneagram)은 인간의 성격을 9가지 유형으로 나누어 설명하는 성격 유형론입니다.<br />
      각 유형은 고유한 동기, 두려움, 욕구를 가지고 있으며, 자신과 타인을 더 깊이 이해하는 데 도움을 줍니다.
    </p>

    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 flex-1">
      <NuxtLink
        v-for="type in enneagramTypes"
        :key="type.type"
        :to="`/about/${type.type}`"
        class="bg-white rounded-xl shadow p-6 flex flex-col items-center justify-center hover:shadow-lg transition h-full focus:outline-none focus:ring-2 focus:ring-pastel-primary cursor-pointer"
        :aria-label="type.name + ' 상세 페이지로 이동'"
      >
        <img :src="type.image" :alt="type.name + ' 이미지'" class="h-24 w-24 object-contain mb-4" loading="lazy" />
        <h2 class="text-lg font-semibold text-pastel-primary mb-1 text-center">{{ type.name }}</h2>
        <p class="text-sm text-pastel-text text-center mb-2">{{ type.description }}</p>
      </NuxtLink>
    </div>
  </section>
</template>

<script setup>
const enneagramTypes = [
  {
    type: '1',
    name: '개혁가 (The Reformer)',
    description: '원칙적이고, 목적의식이 강하며, 자기 절제력이 뛰어남',
    image: '/images/type/cow.png', 
  },
  {
    type: '2',
    name: '조력가 (The Helper)',
    description: '관대하고, 표현력이 풍부하며, 사람을 잘 도와줌',
    image: '/images/type/dog.png',
  },
  {
    type: '3',
    name: '성취자 (The Achiever)',
    description: '적응력이 뛰어나고, 성공지향적이며, 이미지에 신경씀',
    image: '/images/type/eagle.png',
  },
  {
    type: '4',
    name: '개성추구자 (The Individualist)',
    description: '표현력이 풍부하고, 감성적이며, 독특함',
    image: '/images/type/cat.png',
  },
  {
    type: '5',
    name: '탐구자 (The Investigator)',
    description: '통찰력 있고, 혁신적이며, 비밀스럽고, 고립됨',
    image: '/images/type/owl.png',
  },
  {
    type: '6',
    name: '충실한 사람 (The Loyalist)',
    description: '책임감 있고, 신뢰할 수 있으며, 불안하고, 의심이 많음',
    image: '/images/type/deer.png', // 6번은 1번(cat)
  },
  {
    type: '7',
    name: '열정가 (The Enthusiast)',
    description: '활동적이고, 다재다능하며, 낙천적이고, 산만함',
    image: '/images/type/monkey.png',
  },
  {
    type: '8',
    name: '도전가 (The Challenger)',
    description: '자신감 있고, 결단력 있으며, 의지가 강함',
    image: '/images/type/tiger.png',
  },
  {
    type: '9',
    name: '평화주의자 (The Peacemaker)',
    description: '수용적이고, 온화하며, 타협적임',
    image: '/images/type/elephant.png',
  },
]
</script>