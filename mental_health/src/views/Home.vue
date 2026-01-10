<template>
  <section class="home">
    <h1>Welcome to Your Mental Health & Wellness Companion</h1>
    <p>
     This application is designed to support relaxation, renewal, and the development of sustainable healthy habits.
      Explore guided breathing techniques, expert-backed wellness strategies, and AI-driven support—each thoughtfully crafted to accompany you on your journey toward improved mental well-being.
    </p>

    <div class="quick-links">
      <RouterLink to="/breathing" class="card">😮‍💨 Breathing Exercises</RouterLink>
      <RouterLink to="/wellness" class="card">🧘🏼 Wellness Tips</RouterLink>
      <RouterLink to="/ai-support" class="card">🚀 AI Support Chat</RouterLink>
    </div>
  </section>
</template>

<style scoped>
.home {
  text-align: center;
  padding: 2rem;
}
.quick-links {
  display: flex;
  justify-content: center;
  gap: 1.5rem;
  margin-top: 2rem;
}
.card {
  background: #6dd5ed;
  color: #fff;
  padding: 1rem 2rem;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
  transition: transform 0.3s ease;
}
.card:hover {
  transform: scale(1.05);
  background: #2193b0;
}
</style>
