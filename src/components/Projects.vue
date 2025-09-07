<template>
  <section id="projects" v-scroll-fade>
    <div class="container">
      <h2>My Projects</h2>
      <div class="projects-grid">
        <div v-for="project in projects" :key="project.title" class="project-card" v-scroll-fade>
          <img :src="project.image" :alt="project.title">
          <div class="project-content">
            <h3>{{ project.title }}</h3>
            <p>{{ project.description }}</p>
            <div class="project-links">
              <a :href="project.liveUrl" target="_blank"><font-awesome-icon :icon="['fas', 'globe']" /> Live Demo</a>
              <a :href="project.sourceUrl" target="_blank"><font-awesome-icon :icon="['fab', 'github']" /> Source Code</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
defineProps({
  projects: Array
});
</script>

<style scoped>
.projects-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 30px; }
.project-card { background-color: var(--card-color); border-radius: 8px; overflow: hidden; box-shadow: 0 5px 15px rgba(0,0,0,0.3); transition: transform 0.3s ease, box-shadow 0.3s ease; }
.project-card:hover { transform: translateY(-10px); box-shadow: 0 15px 30px rgba(233, 69, 96, 0.2); }
.project-card img { width: 100%; height: 200px; object-fit: cover; }
.project-content { padding: 20px; }
.project-content h3 { font-size: 1.5rem; margin-bottom: 10px; }
.project-links a { color: var(--accent-color); margin-right: 15px; text-decoration: none; font-weight: 600; }
.project-links a:hover { text-decoration: underline; }
.project-links a svg { margin-right: 5px; }
</style>