<template>
  <v-list dense>
    <v-list-item>
      <v-list-item-avatar>
        <v-icon>mdi-information</v-icon>
      </v-list-item-avatar>
      <v-list-item-content>
        <v-list-item-title>SGPC</v-list-item-title>
        <v-list-item-subtitle>
          {{ `Versión ${packageVersion}` }}
        </v-list-item-subtitle>
      </v-list-item-content>
    </v-list-item>
  </v-list>
</template>

<script>
export default {
  data() {
    return {
      packageVersion: process.env.packageVersion
    };
  },
};
</script>
