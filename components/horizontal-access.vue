<template>
  <div style="width: 100%; display: flex; justify-content: flex-start; overflow-x: auto">
    <div v-for="(item, itemIndex) in modules" :key="itemIndex" class="pa-4 pl-0">
      <v-btn v-if="!item.views" :to="localePath(item.path)" nuxt rounded small outlined
        @click="updateRedirect(localePath(item.path))">
        <v-icon>{{ item.icon }}</v-icon>
        {{ $t(item.name) }}
      </v-btn>

      <v-menu v-if="item.views && item.views.length > 0" offset-y>
        <template v-slot:activator="{ on, attrs }">
          <v-btn v-bind="attrs" v-on="on" nuxt rounded small outlined>
            <v-icon>{{ item.icon }}</v-icon>
            {{ $t(item.name) }}
            <v-icon>mdi-menu-down</v-icon>
          </v-btn>
        </template>

        <v-list dense>
          <v-list-item v-for="(subItem, subItemIndex) in item.views" :key="subItemIndex" :to="localePath(subItem.path)"
            dense @click="updateRedirect(localePath(subItem.path))">
            {{ $t(subItem.name) }}
          </v-list-item>
        </v-list>
      </v-menu>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";

export default {
  data() {
    return {};
  },
  computed: {
    ...mapGetters({
      modules: "getAccess",
    }),
  },
  methods: {
    updateRedirect(path) {
      this.$auth.redirectTo = path;

      localStorage.setItem("auth.redirect", path);
      document.cookie = `auth.redirect=${path}`;
    }
  }
};
</script>