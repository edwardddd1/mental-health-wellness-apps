// src/services/aiService.js
import { fallbackMessages } from './fallbackMessages'

const API_KEY = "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" // Replace with your Groq API Key

export async function getAiMessage(prompt, useOnline = true) {
  if (!useOnline) {
    // Always fallback if offline mode is selected
    return fallbackMessages[Math.floor(Math.random() * fallbackMessages.length)]
  }

  try {
    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "llama-3.1-8b-instant",
          messages: [
            { role: "system", content: "You are a supportive mental health companion." },
            { role: "user", content: prompt }
          ]
        })
      }
    )

    const result = await response.json()

    if (result.choices && result.choices[0]?.message?.content) {
      return result.choices[0].message.content
    }

    throw new Error("Invalid AI response")
  } catch (error) {
    console.warn("AI API failed, using fallback:", error)
    return fallbackMessages[Math.floor(Math.random() * fallbackMessages.length)]
  }
}