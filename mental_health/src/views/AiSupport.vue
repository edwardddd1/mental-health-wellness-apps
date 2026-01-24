<template>
  <section class="ai-support">
    <h1>AI Support Chat</h1>
    <p>Talk to your wellness companion for guidance and encouragement.</p>

    <div class="chat-box">
      <div class="messages">
        <div
          v-for="(msg, index) in messages"
          :key="index"
          :class="['message', msg.sender]"
        >
          <span>{{ msg.text }}</span>
        </div>
      </div>

      <div class="input-area">
        <textarea
          v-model="userInput"
          placeholder="Type your message..."
          @keyup.enter="sendMessage"
        ></textarea>
        <button @click="sendMessage" :disabled="loading">
          {{ loading ? "Thinking..." : "Send" }}
        </button>
      </div>
    </div>

    <p class="text-xs text-gray-500 mt-4">
      ⚠️ This is not medical advice. For serious concerns, please consult a professional.
    </p>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { getAiMessage } from '../services/aiService'

const messages = ref([
  { sender: 'bot', text: 'Hello! I’m your AI wellness companion. How are you feeling today?' }
])

const userInput = ref('')
const loading = ref(false)

async function sendMessage() {
  if (!userInput.value.trim()) return

  // Add user message
  messages.value.push({ sender: 'user', text: userInput.value })

  const inputCopy = userInput.value
  userInput.value = ''
  loading.value = true

  try {
    // Call your AI service
    const reply = await getAiMessage(
      `Give a supportive message for someone who says: ${inputCopy}`
    )
    messages.value.push({ sender: 'bot', text: reply })
  } catch (error) {
    messages.value.push({
      sender: 'bot',
      text: 'Sorry, something went wrong. Please try again.'
    })
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.ai-support {
  padding: 2rem;
  text-align: center;
}

.chat-box {
  margin-top: 2rem;
  background: #acf9ff;
  border-radius: 10px;
  padding: 1rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.messages {
  max-height: 300px;
  overflow-y: auto;
  margin-bottom: 1rem;
  text-align: left;
}

.message {
  margin: 0.5rem 0;
  padding: 0.75rem;
  border-radius: 8px;
  max-width: 80%;
}

.message.user {
  background: #6dd5ed;
  color: #fff;
  margin-left: auto;
}

.message.bot {
  background: #fff;
  border: 1px solid #ccc;
  margin-right: auto;
}

.input-area {
  display: flex;
  gap: 0.5rem;
}

textarea {
  flex: 1;
  padding: 0.75rem;
  border-radius: 8px;
  border: 1px solid #ccc;
  resize: none;
}

button {
  padding: 0.75rem 1.5rem;
  background: #258eff;
  color: #fff;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

button:hover:not(:disabled) {
  background: #6dd5ed;
}
</style>