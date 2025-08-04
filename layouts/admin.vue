<!--Un layout es una plantilla que se puede reutilizar a lo largo de las pantallas-->

<template>
  <v-app>
    <v-navigation-drawer app v-model="drawerLeft" v-if="sidebarLayout == 'vertical'" clipped>
      <app-vertical-access></app-vertical-access>

      <template v-slot:append>
        <app-version-info />
      </template>
    </v-navigation-drawer>

    <v-navigation-drawer app v-model="drawerRight" right temporary bottom width="350">
      <template v-slot:prepend>
        <v-container>
          <h3>
            {{ $t('admin.config.title') }}
          </h3>
        </v-container>

        <v-divider></v-divider>
      </template>

      <v-container>
        <app-sidebar></app-sidebar>
        <br>
        <app-theme></app-theme>
        <br>
        <app-fluid></app-fluid>
        <br>
        <app-languaje></app-languaje>
      </v-container>
    </v-navigation-drawer>

    <v-app-bar flat app color="primary" dark clipped-left>
      <v-container :fluid="fluid" class="pa-0 fill-height">
        <v-icon @click="drawerLeft = !drawerLeft" v-if="sidebarLayout == 'vertical'">
          mdi-menu
        </v-icon>

        <app-icon :height="40" :width="150" class="ml-2"></app-icon>

        <v-divider vertical class="custom-divider"></v-divider>

        <div class="name-system d-none d-sm-flex">
          {{ $t('name') }}
        </div>

        <v-spacer></v-spacer>

        <app-search />

        <app-notification />

        <v-btn icon small @click="drawerRight = !drawerRight">
          <v-icon> mdi-cog </v-icon>
        </v-btn>

        <app-account />
      </v-container>

      <template v-slot:extension v-if="sidebarLayout == 'horizontal'">
        <v-container :fluid="fluid" :class="fluid ? 'pa-0' : 'pt-0 pb-0'">
          <app-horizontal-access></app-horizontal-access>
        </v-container>
      </template>
    </v-app-bar>

    <v-main>
      <v-container :fluid="fluid">
        <Nuxt />
      </v-container>
    </v-main>

    <v-footer app inset color="primary" dark>
      <v-container :fluid="fluid" :class="fluid ? 'pa-0' : 'pt-0 pb-0'">
        <v-row dense>
          <v-col align="left">
            <span>
              <b>Usuario: </b>
              {{ $auth.user.fullname }}
            </span>
          </v-col>
          <v-col align="right" v-if="!this.$vuetify.breakpoint.xs">
            <span>
              <b>Correo: </b>
              {{ $auth.user.email }}
            </span>
          </v-col>
        </v-row>
      </v-container>
    </v-footer>
  </v-app>
</template>

<script>
import { mapGetters } from "vuex";
import { AbilityBuilder, Ability } from "@casl/ability";

export default {
  name: 'AdminLayout',
  middleware: "authenticated",
  data() {
    return {
      drawerLeft: true,
      drawerRight: false,
    }
  },
  mounted() {
    this.handleLoadPermissions();
  },
  methods: {
    async handleLoadPermissions() {
      const { can, rules } = new AbilityBuilder(Ability);

      this.permissions.forEach(item => {
        can(item.name, item.codename)
      });

      // can("settings_contract", "settings_contract");

      this.$ability.update(rules);
    },
  },
  computed: {
    ...mapGetters({
      sidebarLayout: "getSidebarLayout",
      fluid: "getFluid",
    }),
    permissions() {
      return this.$store.state.permissions;
    }
  },
}
</script>

<style scoped>
.custom-divider {
  margin-left: 10px !important;
  margin-right: 10px !important;
  background-color: #f58e31;
  width: 5px;
  min-width: 5px;
}

.name-system {
  font-size: 24px;
  font-weight: bold;
}
</style>