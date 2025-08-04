<template>
  <v-app>
    <v-container class="fill-height">
      <v-row>
        <v-col cols="12">
          <div class="text-center">
            <app-logo :width="150"></app-logo>

            <h1 v-if="error.statusCode === 404">
              {{ pageNotFound }}
            </h1>
            <h1 v-else>
              {{ error.message }}
            </h1>

            <NuxtLink to="/">
              Home page
            </NuxtLink>
          </div>
        </v-col>
      </v-row>
    </v-container>
  </v-app>
</template>

<script>
export default {
  name: 'ErrorLayout',
  layout: 'empty',
  props: {
    error: {
      type: Object,
      default: null
    }
  },
  data() {
    return {
      pageNotFound: '404 Not Found',
    }
  },
  head() {
    const title = this.error.statusCode === 404 ? this.pageNotFound : this.error.message

    return {
      title
    }
  }
}
</script>

<style scoped>
h1 {
  font-size: 20px;
}
</style>
