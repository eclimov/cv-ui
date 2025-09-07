<template>
  <section id="hero">
    <div class="hero-content">
      <h1>Hi, I'm <span>{{ name }}</span></h1>
      <p>A <span class="typing-text">{{ typedText }}</span></p>
      <a href="#contact" class="btn btn-primary">Contact Me</a>
      <a :href="cvUrl" class="btn btn-secondary" download>Download CV</a>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';

const props = defineProps({
  name: String,
  jobTitles: Array,
  cvUrl: String
});

const typedText = ref('');
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
  const currentWord = props.jobTitles[wordIndex];
  if (isDeleting) {
    typedText.value = currentWord.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedText.value = currentWord.substring(0, charIndex + 1);
    charIndex++;
  }

  if (!isDeleting && charIndex === currentWord.length) {
    setTimeout(() => isDeleting = true, 2000);
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % props.jobTitles.length;
  }

  const typeSpeed = isDeleting ? 100 : 150;
  setTimeout(type, typeSpeed);
}

onMounted(type);
</script>

<style scoped>
#hero { display: flex; justify-content: center; align-items: center; text-align: center; height: 100vh; }
.hero-content h1 { font-size: 4rem; margin-bottom: 10px; }
.hero-content h1 span { color: var(--accent-color); }
.hero-content p { font-size: 1.5rem; font-weight: 300; margin-bottom: 30px; }
.typing-text { border-right: 2px solid var(--accent-color); animation: blink 0.7s infinite; padding-right: 2px; }
@keyframes blink { 50% { border-color: transparent; } }
@media (max-width: 768px) {
  .hero-content h1 { font-size: 2.8rem; }
  .hero-content p { font-size: 1.2rem; }
}
</style>