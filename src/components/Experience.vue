<template>
  <section id="experience" v-scroll-fade>
    <div class="container">
      <h2>Work Experience</h2>
      <div class="timeline">
        <div v-for="(job, index) in experience" :key="job.company"
             class="timeline-item"
             :class="index % 2 === 0 ? 'left' : 'right'"
             v-scroll-fade>
          <div class="timeline-content">
            <h3>{{ job.role }}</h3>
            <h4>{{ job.company }} | {{ job.period }}</h4>
            <p>{{ job.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps({
  experience: Array
});
</script>

<style scoped>
.timeline { position: relative; max-width: 1000px; margin: 0 auto; }
.timeline::after { content: ''; position: absolute; width: 4px; background-color: var(--card-color); top: 0; bottom: 0; left: 50%; margin-left: -2px; }
.timeline-item { padding: 10px 40px; position: relative; width: 50%; }
.timeline-item::after { content: ''; position: absolute; width: 20px; height: 20px; right: -10px; background-color: var(--accent-color); border: 4px solid var(--card-color); top: 15px; border-radius: 50%; z-index: 1; }
.timeline-item.left { left: 0; }
.timeline-item.right { left: 50%; }
.timeline-item.right::after { left: -10px; }
.timeline-content { padding: 20px 30px; background-color: var(--card-color); position: relative; border-radius: 8px; }
.timeline-content h3 { font-size: 1.5rem; color: var(--accent-color); }
.timeline-content h4 { font-size: 1rem; font-weight: 400; color: #aaa; margin-bottom: 10px; }
@media (max-width: 768px) {
  .timeline::after { left: 20px; }
  .timeline-item { width: 100%; padding-left: 50px; padding-right: 10px; }
  .timeline-item.left, .timeline-item.right { left: 0; }
  .timeline-item::after { left: 10px; }
}
</style>