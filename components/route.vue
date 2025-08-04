<template>
  <div >
    <v-row justify="center" align="center" dense>
      <v-col cols="12" :md="routes.length > 0 ? 6 : 12">
        <h3>
          {{ title }}
        </h3>
      </v-col>
      <v-col cols="12" md="6" v-if="routes.length > 0">
        <v-breadcrumbs :items="routes" class="pa-0" :class="breadcrumbClasses">
          <template v-slot:item="{ item }">
            <v-breadcrumbs-item :to="item.href" :disabled="item.disabled" exact>
              <span :style="`color: ${getColor(item.disabled)}`">
                {{ item.text }}
              </span>
            </v-breadcrumbs-item>
          </template>
        </v-breadcrumbs>
      </v-col>
    </v-row>

    <br>
  </div>
</template>

<script>
export default {
  props: {
    title: {
      type: String,
      required: true,
    },
    routes: {
      type: Array,
      default: () => [],
    },
  },
  computed: {
    stickyStyle() {
      const theme = this.$vuetify.theme.currentTheme;
      return {
        position: 'sticky',
        // top: '44px',
        top: '60px',
        zIndex: 5,
        backgroundColor: theme.background,
        marginBottom: '15px',
      };
    },
    breadcrumbClasses() {
      return {
        'justify-end': this.$vuetify.breakpoint.mdOnly || this.$vuetify.breakpoint.lgOnly,
        'justify-start': this.$vuetify.breakpoint.smOnly,
      };
    },
  },
  methods: {
    getColor(value) {
      const theme = this.$vuetify.theme.currentTheme;
      return value ? theme.accent : theme.primary;
    },
  },
};
</script>

<style scoped>

</style>
