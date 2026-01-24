import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { fallbackMessages } from './services/fallbackMessages'
import { getAiMessage } from './services/aiService'

getAiMessage("I feel tired and stressed").then(console.log)

const msg = fallbackMessages[Math.floor(Math.random() * fallbackMessages.length)]
console.log(msg)

const app = createApp(App)

app.use(router)

app.mount('#app')

