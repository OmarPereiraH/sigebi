<template>
  <v-dialog v-model="dialog" max-width="700" scrollable>
    <template v-slot:activator="{ on, attrs }">
        <v-icon v-bind="attrs" v-on="on">mdi-help-circle</v-icon>
    </template>

    <v-card>
      <v-card-title class="headline" color="primary">
        Información

        <v-spacer></v-spacer>

        <v-icon @click="dialog = false">
          mdi-close
        </v-icon>
      </v-card-title>

      <v-card-text>
          <slot name="content">

          </slot>
      </v-card-text>

      <v-divider></v-divider>

      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="primary" small @click="dialog = false">
          Cerrar
        </v-btn>

      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  props: {
    // title: {
    //   type: String,
    //   required: true,
    // },
  },
  data() {
    return {
      dialog: false,
    }
  },
  computed: {
    
  },
  methods: {
    
  },
};
</script>

<style scoped>

</style>
