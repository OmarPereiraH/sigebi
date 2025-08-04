<template>
  <v-list dense nav exact>
    <v-list-item-group v-model="model">
      <template v-for="(module, index) in modules">
        <v-list-group v-if="module.views && module.views.length > 0" :key="'module-' + index"
          :prepend-icon="module.icon">
          <template v-slot:activator>
            <v-list-item-title class="grey--text">{{ $t(module.name) }}</v-list-item-title>
          </template>

          <div v-for="(view, j) in module.views" :key="'view-' + j">
            <v-list-item :to="localePath(view.path)" @click="updateRedirect(localePath(view.path))">
              <v-list-item-title class="grey--text">{{ $t(view.name) }}</v-list-item-title>
            </v-list-item>
          </div>
        </v-list-group>
        <v-list-item v-else :to="localePath(module.path)" @click="updateRedirect(localePath(module.path))">
          <v-list-item-action>
            <v-icon>{{ module.icon }}</v-icon>
          </v-list-item-action>
          <v-list-item-content>
            <v-list-item-title class="grey--text">{{ $t(module.name) }}</v-list-item-title>
          </v-list-item-content>
        </v-list-item>
      </template>
    </v-list-item-group>
  </v-list>
</template>

<script>
import { mapGetters } from "vuex";

export default {
  data() {
    return {
      model: null,
    };
  },
  mounted() {

  },
  methods: {
    updateRedirect(path) {
      this.$auth.redirectTo = path;

      localStorage.setItem("auth.redirect", path);
      document.cookie = `auth.redirect=${path}`;
    }
  },
  computed: {
    ...mapGetters({
      modules: "getAccess",
    }),
  },
};
</script>
