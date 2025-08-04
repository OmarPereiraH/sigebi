<template>
  <v-app>
    <SabesHeader>
      <template v-slot:login-button>
        <v-btn icon x-small color="public_primary" :to="localePath('/login')">
          <v-icon size="30">mdi-account-circle</v-icon>
        </v-btn>
      </template>
    </SabesHeader>

    <v-main>
      <SabesBanner>
        <template v-slot:action-buttons>
          <NuxtLink :to="localePath(`/`)">
            <v-icon color="public_primary" size="30">mdi-home</v-icon>
          </NuxtLink>
        </template>
      </SabesBanner>

      <v-container fluid>
        <Nuxt />
      </v-container>
    </v-main>

    <SabesFooter />
  </v-app>
</template>

<script>
import { SabesHeader, SabesBanner, SabesFooter } from 'sabes-shared-components';

export default {
  name: 'DefaultLayout',
  components: {
    SabesHeader,
    SabesBanner,
    SabesFooter
  },
  mounted() {
    // this.initUserWay();
    // this.initGoogleTranslate();
  },
  methods: {
    async initUserWay() {
      const userwayIcon = document.getElementById('userwayAccessibilityIcon');

      if (userwayIcon) {
        userwayIcon.style.display = '';
      } else {
        const script = document.createElement('script');
        script.setAttribute('data-account', '9HnNMax2Vu');
        script.src = 'https://cdn.userway.org/widget.js';
        document.body.appendChild(script);
      }
    },
    async initGoogleTranslate() {
      // Define la función de inicialización de Google Translate
      window.googleTranslateElementInit = () => {
        new google.translate.TranslateElement({
          pageLanguage: 'es',
          autoDisplay: false,
        }, 'google_translate_element2');
      };

      // Cargar el script de Google Translate
      const script = document.createElement('script');
      script.type = 'text/javascript';
      script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';

      // Añadir el script al head del documento
      document.head.appendChild(script);
    }
  }
}
</script>

<style scoped>
#google_translate_element2 {
  display: none;
}
</style>