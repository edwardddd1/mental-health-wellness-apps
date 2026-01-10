<script setup>
import { RouterView } from 'vue-router'
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'
</script>

<template>
  <div id="app">
    <!-- Header with logo + Navbar -->
    <header class="app-header">
     
      <Navbar />
    </header>

    <!-- Main content area -->
    <main class="app-main">
      <RouterView />
    </main>

    <!-- Footer -->
    <Footer />
  </div>
</template>

<style scoped>
/* Overall app layout */
#app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: #f9f9f9;
  font-family: 'Segoe UI', sans-serif;
}

/* Header styling */
.app-header {
  background: linear-gradient(90deg, #3f0e4f, #6792ff);
  padding: 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: #fff;
}

.logo {
  margin-right: 1rem;
}

/* Main content */
.app-main {
  flex: 1;
  padding: 2rem;
}

/* Footer styling */
footer {
  background: linear-gradient(90deg, #3f0e4f, #6792ff);
  color: #8becff;
  text-align: center;
  padding: 1rem;
}
</style>
