<template xmlns="http://www.w3.org/1999/html">
  <div class="flex flex-col h-full">
    <!-- 채팅 영역 -->
    <div class="flex-1 flex flex-col p-4">
      <div ref="chatAreaRef" class="flex-1 overflow-y-auto flex flex-col gap-3 text-md">
        <div v-for="(msg, idx) in chatHistory.chatList" :key="idx" :class="msg.role === 'user' ? 'self-end' : 'self-start'">
          <div
              :class="[
              'px-4 py-2 rounded-2xl max-w-xs md:max-w-2xl break-words',
              msg.role === 'user'
                ? 'bg-pastel-primary text-white'
                : 'bg-white border border-pastel-border text-pastel-text'
            ]"
          >
            {{ msg.content }}
          </div>
        </div>
      </div>
    </div>

    <!-- 입력창 영역 -->
    <div class="w-full">
      <form class="flex items-center gap-2 bg-white border-t border-pastel-border px-4 py-3">
        <textarea
            ref="textareaRef"
            name="chatInput"
            v-model="chatHistory.chatInput"
            placeholder="메시지를 입력하세요..."
            class="flex-1 px-3 py-2 h-[40px] min-h-[40px] max-h-[100px] text-sm rounded-lg border border-pastel-border outline-none focus:ring-2 focus:ring-pastel-primary overflow-auto"
            :disabled="loading"
            @keydown.enter.exact.prevent="sendMessage"
            autocomplete="off"
        ></textarea>
        <button
            type="submit"
            class="px-4 py-2  rounded-lg bg-pastel-primary text-white font-semibold  md:hover:bg-pastel-primary-dark transition-colors disabled:opacity-50"
            @click.prevent="sendMessage"
            :disabled="!chatHistory.chatInput.trim() || loading"
        >전송
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import {ref, nextTick, watch} from 'vue'
import {v4 as uuidv4} from "uuid";
import {useChatHistoryStore} from "~/stores/useChatHistory.js";

const loading = ref(false)
const chatAreaRef = ref(null)
const textareaRef = ref(null);

const chatHistory = useChatHistoryStore();

function sendMessage(event) {
  if (event.isComposing) {
    return;
  }

  const id = uuidv4();

  chatHistory.registerUserChat({
    queryId: id,
    role: 'user',
    content: chatHistory.chatInput,
  });

}

onMounted(() => {
  chatHistory.clearChat();
  chatHistory.initChat();
});
</script>

<style scoped>
input:disabled, button:disabled {
  cursor: not-allowed;
}
</style>