<template>
  <section id="skills" v-scroll-fade>
    <div class="container">
      <h2>My Skills</h2>
      <div class="skills-grid">
        <div v-for="skill in skills" :key="skill.name" class="skill-item">
          <font-awesome-icon :icon="skill.icon" />
          <p>{{ skill.name }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
defineProps({
  skills: Array
});
</script>

<style scoped>
.skills-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 20px; text-align: center; }
.skill-item { background-color: var(--card-color); padding: 20px; border-radius: 10px; transition: transform 0.3s ease, box-shadow 0.3s ease; }
.skill-item:hover { transform: translateY(-5px); box-shadow: 0 10px 20px rgba(233, 69, 96, 0.2); }
.skill-item :deep(svg) { font-size: 3rem; color: var(--accent-color); margin-bottom: 10px; }
</style>