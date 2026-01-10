<template>
  <nav class="navbar">
    <!-- Logo -->
    <div class="logo-container">
      <img src="@/assets/image.png" alt="Wellness Logo" class="logo" />
      <span class="brand" style="font-family: 'Courier New', Courier, monospace;">Wellness Companion</span>
    </div>

    <!-- Navigation Links -->
    <ul class="links">
      <li><RouterLink to="/">Home</RouterLink></li>
      <li><RouterLink to="/breathing">Breathing</RouterLink></li>
      <li><RouterLink to="/wellness">Wellness</RouterLink></li>
      <li><RouterLink to="/ai-support">AI Support</RouterLink></li>
    </ul>
  </nav>
</template>

<style scoped>
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1.5rem;
  background: linear-gradient(90deg, #3f0e4f, #6792ff);
  color: #fff;
}

.logo-container {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.logo {
  height: 40px;
  width: 40px;
}

.brand {
  font-weight: 700;
  font-size: 1.2rem;
}

.links {
  display: flex;
  gap: 1rem;
  list-style: none;
  margin: 0;
  padding: 0;
  font-family: 'Courier New', Courier, monospace;
}

.links a {
  text-decoration: solid;
  color: #ffffff;
  font-weight: 500;
}

.links a.router-link-exact-active {
  border-bottom: 2px solid #fff;
}
</style>
