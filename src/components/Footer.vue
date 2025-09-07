<template>
  <footer class="footer">
    <div class="container">
      <p>&copy; {{ new Date().getFullYear() }} {{ name }}. All Rights Reserved.</p>
    </div>
  </footer>
</template>

<script setup lang="ts">
defineProps({
  name: String
});
</script>

<style scoped>
.footer { text-align: center; padding: 20px 0; background-color: var(--card-color); }
</style>