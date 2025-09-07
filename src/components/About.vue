<template>
  <section id="about" v-scroll-fade>
    <div class="container">
      <h2>About Me</h2>
      <div class="about-content">
        <div class="about-image">
          <img :src="about.photo" :alt="name">
        </div>
        <div class="about-text">
          <h3>{{ about.title }}</h3>
          <p>{{ about.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps({
  name: String,
  about: Object
});
</script>

<style scoped>
.about-content { display: flex; align-items: center; gap: 50px; }
.about-image { flex: 1; max-width: 300px; }
.about-image img { width: 100%; border-radius: 50%; border: 5px solid var(--card-color); box-shadow: 0 0 20px rgba(0,0,0,0.3); }
.about-text { flex: 2; }
.about-text h3 { font-size: 1.8rem; margin-bottom: 10px; }
@media (max-width: 768px) {
  .about-content { flex-direction: column; text-align: center; }
}
</style>