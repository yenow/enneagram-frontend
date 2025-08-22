import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { useRestApi } from '~/composables/useRestApi';
import type { Question } from '~/types/enneagram/question';
import type { EnneagramAnswer } from '~/types/enneagram/answer';

export const useEnneagramTestStore = defineStore('enneagramTest', () => {
  // State
  const questions = ref<Question[]>([]);
  const isLoading = ref(false);

  // New state for test progress
  const currentQuestionIndex = ref(0);
  const currentSelectedScore = ref<number | null>(null);
  const answers = ref<EnneagramAnswer[]>([]);

  // Getters
  const getQuestions = computed(() => questions.value);
  const isLoadingQuestions = computed(() => isLoading.value);

  // New getters for test progress
  const answeredQuestionsCount = computed(() => answers.value.length);
  const currentQuestion = computed(() => {
    return questions.value ? questions.value[currentQuestionIndex.value] : null;
  });

  // Actions
  async function fetchQuestions() {
    if (questions.value.length > 0) {
      return;
    }

    isLoading.value = true;

    const { $fetchData } = useRestApi();
    const response = await $fetchData('/api/questions');

    if (Array.isArray(response.data)) {
      questions.value = response.data;
    } else {
      console.error('API 응답이 올바른 형식이 아닙니다.');
    }

    isLoading.value = false;
  }

  function selectScore(score: number) {
    currentSelectedScore.value = score;
  }

  function nextQuestion() {
    if (currentSelectedScore.value === null) return;

    const existingAnswerIndex = answers.value.findIndex(a => a.id === currentQuestion.value?.id);
    if (existingAnswerIndex > -1) {
      answers.value[existingAnswerIndex].score = currentSelectedScore.value;
    } else {
      answers.value.push({
        id: currentQuestion.value!.id,
        enneagramType: currentQuestion.value!.enneagramType,
        score: currentSelectedScore.value
      });
    }

    currentQuestionIndex.value++;
    currentSelectedScore.value = null;
  }

  function goToQuestion(index: number) {
    currentQuestionIndex.value = index;
    const previousAnswer = answers.value.find(a => a.id === questions.value[index].id);
    currentSelectedScore.value = previousAnswer ? previousAnswer.score : null;
  }

  function isAnswered(index: number): boolean { // Added type annotation for index
    const questionId = questions.value[index].id;
    return answers.value.some(a => a.id === questionId);
  }

  // Add resetTest action
  function resetTest() {
    questions.value = []; // Clear questions to force re-fetch
    isLoading.value = false; // Reset loading state
    currentQuestionIndex.value = 0;
    currentSelectedScore.value = null;
    answers.value = [];
  }

  return {
    questions,
    isLoading,
    currentQuestionIndex,
    currentSelectedScore,
    answers,
    answeredQuestionsCount,
    currentQuestion,
    fetchQuestions,
    selectScore,
    nextQuestion,
    goToQuestion,
    isAnswered,
    resetTest, // Add to return
  };
});
