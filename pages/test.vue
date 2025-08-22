<template>
  <div class="flex flex-col h-full">

    <ClientOnly>
      <!-- 로딩 상태 표시 -->
      <div v-if="!enneagramTestStore.questions || enneagramTestStore.questions.length === 0" class="flex items-center justify-center h-screen">
        <p class="text-pastel-primary">질문을 불러오는 중입니다...</p>
      </div>

      <section v-else class="h-full md:max-w-4xl mx-auto flex flex-col p-4 w-dvw">

        <div class="flex-shrink-0">
          <h1 class="text-xl md:text-3xl font-bold text-pastel-primary mb-2 text-center">애니어그램 테스트</h1>
          <p class="text-sm md:text-lg text-pastel-text text-center mb-4">
            자신과 가장 가까운 점수를 선택해주세요.
          </p>

          <!-- 테스트 진행 상태 표시 -->
          <div class="mb-4">
            <div class="flex justify-between items-center mb-2">
              <span class="text-sm text-pastel-text">진행률</span>
              <span class="text-sm text-pastel-primary font-semibold">{{ enneagramTestStore.answeredQuestionsCount }} / {{ enneagramTestStore.questions.length }}</span>
            </div>
            <div class="w-full bg-pastel-secondary rounded-full h-2">
              <div class="bg-pastel-primary h-2 rounded-full transition-all duration-300" :style="{ width: `${(enneagramTestStore.answeredQuestionsCount / enneagramTestStore.questions.length) * 100}%` }"
              ></div>
            </div>
          </div>

          <!-- 질문 번호 네비게이션 -->
          <div class="overflow-x-scroll md:mb-2">
            <span class="text-sm text-pastel-text">질문 리스트</span>
            <div class="flex items-center gap-2 py-3">
              <button
                  v-for="(question, index) in enneagramTestStore.questions"
                  :key="question.id"
                  :ref="el => { if (el) questionButtonRefs[index] = el }"
                  @click="enneagramTestStore.goToQuestion(index)"
                  :class="[
                  'flex-shrink-0 w-10 h-10 rounded-md font-bold text-sm transition-colors duration-200',
                  {
                    'bg-pastel-primary text-white shadow': enneagramTestStore.currentQuestionIndex === index,
                    'bg-green-100 text-green-700': enneagramTestStore.isAnswered(index) && enneagramTestStore.currentQuestionIndex !== index,
                    'bg-pastel-secondary text-pastel-text': !enneagramTestStore.isAnswered(index) && enneagramTestStore.currentQuestionIndex !== index
                  }
                ]"
              >
                {{ index + 1 }}번
              </button>
            </div>
          </div>
        </div>

        <!-- 질문 영역 -->
        <div class="flex-grow md:flex-grow-0 flex flex-col justify-center my-4">
          <div v-if="enneagramTestStore.currentQuestion" class="h-full bg-white rounded-xl ring-1 ring-pastel-primary p-6 flex items-center justify-center">
            <h2 class="font-semibold text-pastel-primary text-center transition-all duration-300"
                :class="{
                'text-xl': enneagramTestStore.currentQuestion.content.length < 45,
                'text-lg': enneagramTestStore.currentQuestion.content.length >= 45 && enneagramTestStore.currentQuestion.content.length < 70,
                'text-base': enneagramTestStore.currentQuestion.content.length >= 70
              }"
            >
              {{ enneagramTestStore.currentQuestion.content }}
            </h2>
          </div>
        </div>

        <div class="flex-shrink-0 pb-4">
          <div class="max-w-md mx-auto">
            <!-- 점수 라벨 -->
            <div class="flex justify-between text-xs text-pastel-text mb-1 px-4 sm:px-2">
              <span>매우 그렇지 않다</span>
              <span>매우 그렇다</span>
            </div>

            <!-- 점수 선택 버튼들 -->
            <div class="flex justify-center gap-2 sm:gap-4 mb-4">
              <button
                  v-for="score in 5"
                  :key="score"
                  @click="selectScore(score)"
                  :class="[
                  'flex-shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-full font-bold text-lg transition-all duration-200 transform hover:scale-110',
                  enneagramTestStore.currentSelectedScore === score
                    ? 'bg-pastel-primary text-white shadow-lg'
                    : 'bg-pastel-secondary text-pastel-text hover:bg-pastel-hover'
                ]"
                  :aria-label="`${score}점 선택`"
              >
                {{ score }}
              </button>
            </div>
          </div>
        </div>
      </section>

    </ClientOnly>
  </div>
</template>

<script setup>
import {ref, computed, onMounted, watch} from 'vue'
import {useRouter} from "vue-router";
import {useEnneagramTestStore} from "~/stores/useEnneagramTest.ts";
import {useAlertDialogStore} from "~/stores/useAlertDialog.ts";
import { storeToRefs } from 'pinia';

const enneagramTestStore = useEnneagramTestStore();
const alertDialog = useAlertDialogStore();
const router = useRouter();

const { currentQuestionIndex, currentSelectedScore, answers, answeredQuestionsCount, currentQuestion } = storeToRefs(enneagramTestStore);

const questionButtonRefs = ref([]);

onMounted(() => {
  enneagramTestStore.fetchQuestions();
});

const questions = computed(() => enneagramTestStore.questions);

watch(answeredQuestionsCount, (newCount) => {
  if (questions.value && newCount === questions.value.length && questions.value.length > 0) {
    // 1. 타입별 점수 합산
    const scoresByType = answers.value.reduce((acc, answer) => {
      const type = answer.enneagramType;
      const score = answer.score;
      if (!acc[type]) {
        acc[type] = 0;
      }
      acc[type] += score;
      return acc;
    });

    // 2. 최고 점수 타입 찾기
    const highestType = Object.entries(scoresByType).reduce((a, b) => b[1] > a[1] ? b : a)[0];
    const highestTypeNumber = parseInt(highestType, 10);

    // 3. 세션 스토리지에 결과 저장
    sessionStorage.setItem('enneagramScores', JSON.stringify(scoresByType));
    sessionStorage.setItem('highestEnneagramType', highestTypeNumber.toString());

    router.push('/result');
    enneagramTestStore.resetTest();

    // 4. 완료 메시지 표시
    alertDialog.show('테스트 완료', '모든 질문에 답변하셨습니다. 결과를 확인해주세요.', () => {
    });
  }
})

watch(currentQuestionIndex, (newIndex) => {
  const buttonEl = questionButtonRefs.value[newIndex]
  if (buttonEl) {
    buttonEl.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'center'
    })
  }
})

function selectScore(score) {
  enneagramTestStore.selectScore(score);
  // 0.2초 후 다음 질문으로 넘어갑니다 (사용자 피드백 시간)
  setTimeout(() => {
    enneagramTestStore.nextQuestion();
  }, 200);
}
</script>
