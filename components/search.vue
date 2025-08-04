<template>
  <div>
    <!-- Diálogo de búsqueda -->
    <v-dialog v-model="fastAccess" width="1100" scrollable :fullscreen="$vuetify.breakpoint.smAndDown">
      <template v-slot:activator="{ on, attrs }">
        <div v-if="!$vuetify.breakpoint.smAndDown">
          <v-text-field hide-details filled dense readonly outlined rounded prepend-inner-icon="mdi-magnify"
            class="shrink mr-3" :placeholder="textSearch" v-bind="attrs" v-on="on"></v-text-field>
        </div>

        <div v-else>
          <v-btn icon small v-bind="attrs" v-on="on">
            <v-icon>mdi-magnify</v-icon>
          </v-btn>
        </div>
      </template>

      <v-card>
        <v-card-title>
          {{ $t('admin.search.title') }}

          <v-spacer></v-spacer>

          <v-icon @click="fastAccess = !fastAccess">
            mdi-close
          </v-icon>
        </v-card-title>

        <v-card-text>
          <!-- Campo de búsqueda -->
          <v-text-field v-model="searchTerm" autofocus hide-details filled dense rounded
            prepend-inner-icon="mdi-magnify" class="mb-7" placeholder="Buscador"></v-text-field>

          <!-- Cuadrícula para dos columnas -->
          <v-row dense>
            <v-col cols="12" md="4" v-for="(item, index) in filteredItems" :key="index">
              <v-list-item :to="localePath(item.path)" dense>
                <v-list-item-content>
                  <v-list-item-title>
                    {{ item.name }}
                  </v-list-item-title>
                  <v-list-item-subtitle v-if="item.path">
                    {{ item.path }}
                  </v-list-item-subtitle>
                </v-list-item-content>
              </v-list-item>
            </v-col>
          </v-row>
        </v-card-text>
      </v-card>
    </v-dialog>

    <app-hot-keys :shortcuts="['K']" :debug="false" @triggered="fastAccess = true" />
  </div>
</template>

<script>
import { mapGetters } from "vuex";

export default {
  data() {
    return {
      fastAccess: false,
      searchTerm: ''
    };
  },
  computed: {
    ...mapGetters({
      modules: "getAccess",
    }),
    textSearch() {
      const platform = window.navigator.platform.match("Mac");
      return platform == null ? this.$t('search.windows') : this.$t('search.mac');
    },
    filteredItems() {
      const searchTermLower = this.searchTerm.toLowerCase();

      return this.modules.reduce((result, item) => {
        if (item.views) {
          item.views.forEach(subItem => {
            if (
              this.$t(subItem.name).toLowerCase().includes(searchTermLower)
              ||
              subItem.path.toLowerCase().includes(searchTermLower)
            ) {
              result.push({ name: this.$t(subItem.name), path: subItem.path });
            }
          });
        }

        if (this.$t(item.name).toLowerCase().includes(searchTermLower) && !item.views) {
          result.push({ name: this.$t(item.name), path: item.path });
        }

        return result;
      }, []);
    }
  },
  methods: {

  },
  watch: {
    $route() {
      this.fastAccess = false;
    }
  }
};
</script>
