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
        <button @click="sendMessage">Send</button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const messages = ref([
  { sender: 'bot', text: 'Hello! I’m your AI wellness companion. How are you feeling today?' }
])

const userInput = ref('')

function sendMessage() {
  if (!userInput.value.trim()) return

  // Add user message
  messages.value.push({ sender: 'user', text: userInput.value })

  // Simulate bot reply (replace with API call later)
  setTimeout(() => {
    messages.value.push({
      sender: 'bot',
      text: generateBotReply(userInput.value)
    })
  }, 600)

  userInput.value = ''
}

function generateBotReply(input) {
  // Simple keyword-based responses for now
  if (input.toLowerCase().includes('stress')) {
    return 'I hear you. Try a deep breathing exercise: inhale 4s, hold 4s, exhale 4s, hold 4s.'
  } else if (input.toLowerCase().includes('sad')) {
    return 'I’m here for you. Remember, small steps like a walk or journaling can help.'
  } else {
    return 'Thank you for sharing. Would you like a wellness tip or a breathing exercise?'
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

button:hover {
  background: #6dd5ed;
}
</style>

