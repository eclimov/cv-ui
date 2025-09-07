<template>
  <Header :name="cvData.name" />
  <main>
    <Hero :name="cvData.name" :jobTitles="cvData.jobTitles" :cvUrl="cvData.cvUrl" />
    <About :name="cvData.name" :about="cvData.about" />
    <Skills :skills="cvData.skills" />
    <Experience :experience="cvData.experience" />
    <Projects :projects="cvData.projects" />
    <Contact :contact="cvData.contact" />
  </main>
  <Footer :name="cvData.name" />
</template>

<script setup lang="ts">
// Import components
import Header from './components/Header.vue';
import Hero from './components/Hero.vue';
import About from './components/About.vue';
import Skills from './components/Skills.vue';
import Experience from './components/Experience.vue';
import Projects from './components/Projects.vue';
import Contact from './components/Contact.vue';
import Footer from './components/Footer.vue';

// Import CV data
import { cvData } from './data.js';
</script>

<style>
/* App-wide styles can go here if needed */
</style>