<template>
  <div>
    <p>
      {{ $t('admin.config.content.title') }}
    </p>

    <v-row>
      <v-col cols="6">
        <v-btn block outlined :color="!fluid ? 'primary' : ''"
          @click="handleChangeFluid(false)">
          <v-icon>mdi-contain</v-icon>
          {{ $t('admin.config.content.property.inbox') }}
        </v-btn>
      </v-col>
      <v-col cols="6">
        <v-btn block outlined :color="fluid ? 'primary' : ''"
          @click="handleChangeFluid(true)">
          <v-icon>mdi-overscan</v-icon>
          {{ $t('admin.config.content.property.full') }}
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
      saveFluid: "saveFluid",
    }),
    handleChangeFluid(option) {
      this.saveFluid(option)
    },
  },
  computed: {
    ...mapGetters({
      fluid: "getFluid",
    }),
  },
}
</script>