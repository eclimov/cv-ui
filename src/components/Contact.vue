<template>
  <section id="contact" v-scroll-fade>
    <div class="container">
      <h2>Get In Touch</h2>
      <div class="contact-content">
        <p>I'm currently open to new opportunities and collaborations. Feel free to reach out to me via email or connect with me on social media!</p>
        <a :href="'mailto:' + contact.email" class="btn btn-primary">{{ contact.email }}</a>
        <div class="social-links">
          <a v-for="social in contact.socials" :key="social.name" :href="social.url" target="_blank">
            <font-awesome-icon :icon="social.icon" />
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
defineProps({
  contact: Object
});
</script>

<style scoped>
.contact-content { text-align: center; max-width: 600px; margin: auto; }
.contact-content p { margin-bottom: 30px; font-size: 1.1rem; }
.social-links { margin-top: 30px; }
.social-links a { font-size: 2rem; color: var(--text-color); margin: 0 15px; transition: color 0.3s ease, transform 0.3s ease; }
.social-links a:hover { color: var(--accent-color); transform: translateY(-5px); }
</style>