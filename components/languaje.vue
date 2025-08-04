<template>
  <div>
    <p>
      {{ $t('admin.config.languaje.title') }}
    </p>

    <v-row>
      <v-col cols="6">
        <v-btn block outlined :color="currentLocale === 'es' ? 'primary' : ''" :to="switchLocalePath('es')">
          {{ $t('admin.config.languaje.property.es') }}
        </v-btn>
      </v-col>
      <v-col cols="6">
        <v-btn block outlined :color="currentLocale === 'en' ? 'primary' : ''" :to="switchLocalePath('en')">
          {{ $t('admin.config.languaje.property.en') }}
        </v-btn>
      </v-col>
    </v-row>
  </div>
</template>

<script>
export default {
  data() {
    return {

    }
  },
  mounted() {

  },
  methods: {

  },
  computed: {
    currentLocale() {
      return this.$i18n.locale;
    }
  },
}
</script>