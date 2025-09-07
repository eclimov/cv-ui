<template>
  <header class="header">
    <nav class="navbar container">
      <a href="#hero" class="logo">{{ name.split(' ')[0] }}.{{ name.split(' ')[1][0] }}</a>
      <ul class="nav-links">
        <li><a href="#about" class="nav-item">About</a></li>
        <li><a href="#skills" class="nav-item">Skills</a></li>
        <li><a href="#experience" class="nav-item">Experience</a></li>
        <li><a href="#projects" class="nav-item">Projects</a></li>
        <li><a href="#contact" class="nav-item">Contact</a></li>
      </ul>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';

defineProps({
  name: String
});

onMounted(() => {
  const sections = document.querySelectorAll('section');
  const navLi = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      if (pageYOffset >= sectionTop - 80) {
        current = section.getAttribute('id');
      }
    });

    navLi.forEach(a => {
      a.classList.remove('active');
      if (a.getAttribute('href') === `#${current}`) {
        a.classList.add('active');
      }
    });
  });
});
</script>

<style scoped>
.header {
  position: fixed; top: 0; left: 0; width: 100%;
  height: var(--header-height);
  background-color: rgba(22, 33, 62, 0.8);
  backdrop-filter: blur(10px); z-index: 1000;
}
.navbar { display: flex; justify-content: space-between; align-items: center; height: 100%; }
.logo { font-size: 1.8rem; font-weight: 700; color: var(--accent-color); text-decoration: none; }
.nav-links { list-style: none; display: flex; }
.nav-links li { margin-left: 30px; }
.nav-links a { text-decoration: none; color: var(--text-color); font-weight: 400; position: relative; padding: 5px 0; transition: color 0.3s ease; }
.nav-links a::after { content: ''; position: absolute; bottom: 0; left: 0; width: 0; height: 2px; background-color: var(--accent-color); transition: width 0.3s ease; }
.nav-links a:hover, .nav-links a.active { color: var(--accent-color); }
.nav-links a:hover::after, .nav-links a.active::after { width: 100%; }
@media (max-width: 768px) { .nav-links { display: none; } }
</style>