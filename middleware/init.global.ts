import {useEnneagramTestStore} from "~/stores/useEnneagramTest.js";
import {useChatHistoryStore} from "~/stores/useChatHistory";
export default defineNuxtRouteMiddleware(async (to, from) => {
  console.log(`[init middleware] ${ from.path } -> ${ to.path }`);

  const enneagramTest = useEnneagramTestStore();
  enneagramTest.fetchQuestions().catch(() => {});

});