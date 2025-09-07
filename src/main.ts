// src/main.js
import { createApp } from 'vue'
import App from './App.vue'
import './assets/main.css'

/* import the fontawesome core */
import { library } from '@fortawesome/fontawesome-svg-core'
/* import specific icons */
import { faGlobe } from '@fortawesome/free-solid-svg-icons'
import { faGithub, faLinkedinIn, faTwitter } from '@fortawesome/free-brands-svg-icons'

/* add icons to the library */
library.add(faGlobe, faGithub, faLinkedinIn, faTwitter)

const app = createApp(App)

// Custom directive for scroll animations
app.directive('scroll-fade', {
  mounted: (el) => {
    el.classList.add('hidden');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          el.classList.add('show');
        }
      });
    }, {
      threshold: 0.1
    });
    observer.observe(el);
  }
});

app.mount('#app')