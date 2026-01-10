<template>
  <section class="breathing">
    <h1>Breathing Exercises</h1>
    <p>
      Breathing techniques can help reduce stress and improve focus. Try the guided exercise below.
    </p>

    <div class="exercise">
      <h2>Box Breathing (4-4-4-4)</h2>
      <p>Inhale for 4 seconds, hold for 4, exhale for 4, hold for 4. Repeat 4 cycles.</p>
      <button @click="startExercise">Start Exercise</button>
    </div>
  </section>
</template>

<script setup>
function startExercise() {
  alert("Inhale... Hold... Exhale... Hold... Repeat!");
}
</script>

<style scoped>
.breathing {
  padding: 2rem;
  text-align: center;
}
.exercise {
  margin-top: 2rem;
  background: #acf9ff;
  padding: 1.5rem;
  border-radius: 10px;
    font-family: 'Courier New', Courier, monospace;

}
button {
  margin-top: 1rem;
  padding: 0.5rem 1rem;
  background: #2193b0;
  color: #fff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}
button:hover {
  background: #6dd5ed;
}
</style>
