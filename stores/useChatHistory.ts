import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { Chat } from '~/types/chat';
import {v4 as uuidv4} from "uuid";

export const useChatHistoryStore = defineStore('chatHistory', () => {
  // Config
  const config = useRuntimeConfig();
  const llmServerUrl = config.public.llmServerUrl;

  // State
  const chatInput = ref('');
  const chatList = ref<Chat[]>([]);
  const canAutoScroll = ref(true);

  // Actions
  function initChat() {
    const id = uuidv4();

    const assistantChat: Chat = {
      queryId: id,
      role: 'bot',
      content: '안녕하세요! 저는 에니어그램 챗봇입니다. 무엇을 도와드릴까요?',
    };
    chatList.value.push(assistantChat);
  }

  async function registerUserChat(userChat: Chat) {
    chatList.value.push(userChat);

    let eventSource: EventSource | null = null;
    const assistantChat: Chat = {
      role: 'bot',
      queryId: '',
      content: '',
    };

    eventSource = new EventSource(`${llmServerUrl}/api/llm/stream?query=${userChat.content}`);

    // 기본 메시지 이벤트 수신
    eventSource.onmessage = (event) => {
      try {
        const parsed = JSON.parse(event.data);

        if (!assistantChat.queryId) {
          assistantChat.queryId = parsed.queryId; // queryId 설정
          assistantChat.content = parsed.content;
          chatList.value.push(assistantChat);
        } else {
          const findIndex = chatList.value.findIndex(item => item.queryId === assistantChat.queryId);
          if (findIndex !== -1) {
            chatList.value[findIndex].content += parsed.content;
          }
        }
      } catch (e) {
        console.error("JSON 파싱 오류:", e);
      }
    };

    // 연결 종료 이벤트 수신 (서버에서 event: end 신호를 보냈을 때)
    eventSource.addEventListener('end', () => {
      console.log("연결 종료 이벤트 수신");
      if (eventSource) {
        eventSource.close(); // 클라이언트 측에서 EventSource 연결을 명시적으로 닫습니다.
      }
      chatInput.value = ''; // 입력 필드 초기화
    });

    // 에러 핸들링
    eventSource.onerror = (error) => {
      console.error("SSE 오류:", error);
      if (eventSource) {
        eventSource.close();
      }
    };
  }

  function clearChat() {
    chatList.value = [];
  }

  function setCanAutoScroll(value: boolean) {
    canAutoScroll.value = value;
  }

  // Expose state and actions
  return {
    chatInput,
    chatList,
    canAutoScroll,
    initChat,
    registerUserChat,
    clearChat,
    setCanAutoScroll,
  };
});