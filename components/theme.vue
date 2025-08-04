<template>
  <div>
    <p>
      {{ $t('admin.config.theme.title') }}
    </p>

    <v-row>
      <v-col cols="6">
        <v-btn block outlined :color="$vuetify.theme.dark ? 'primary' : ''" @click="$vuetify.theme.dark = true">
          <v-icon>mdi-moon-waning-crescent</v-icon>
          {{ $t('admin.config.theme.property.black') }}
        </v-btn>
      </v-col>
      <v-col cols="6">
        <v-btn block outlined :color="!$vuetify.theme.dark ? 'primary' : ''" @click="$vuetify.theme.dark = false">
          <v-icon>mdi-sun-wireless</v-icon>
          {{ $t('admin.config.theme.property.light') }}
        </v-btn>
      </v-col>
    </v-row>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";

export default {
  mounted() {

  },
  methods: {
    ...mapActions({
      saveTheme: "saveTheme",
    }),
  },
  watch: {
    "$vuetify.theme.dark"(newValue) {
      this.saveTheme(newValue);
    }
  }
}
</script>