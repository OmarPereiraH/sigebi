<template>
  <div>
    <p>
      {{ $t('admin.config.sidebar.title') }}
    </p>

    <v-row>
      <v-col cols="6">
        <v-btn block outlined :color="sidebarLayout == 'vertical' ? 'primary' : ''"
          @click="handleChangeLayout('vertical')">
          <v-icon>mdi-flip-vertical</v-icon>
          {{ $t('admin.config.sidebar.property.vertical') }}
        </v-btn>
      </v-col>
      <v-col cols="6">
        <v-btn block outlined :color="sidebarLayout == 'horizontal' ? 'primary' : ''"
          @click="handleChangeLayout('horizontal')">
          <v-icon>mdi-flip-horizontal</v-icon>
          {{ $t('admin.config.sidebar.property.horizontal') }}
        </v-btn>
      </v-col>
    </v-row>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";

export default {
  data() {
    return {
      drawer: false,
    }
  },
  mounted() {

  },
  methods: {
    ...mapActions({
      saveSidebarLayout: "saveSidebarLayout",
    }),
    handleChangeLayout(name) {
      this.saveSidebarLayout(name)
    },
  },
  computed: {
    ...mapGetters({
      sidebarLayout: "getSidebarLayout",
    }),
  },
}
</script>