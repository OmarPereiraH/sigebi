<template>
  <v-app>
    <v-navigation-drawer app v-model="drawerLeft" v-if="sidebarLayout == 'vertical'">
      <template v-slot:prepend>
        <v-list-item two-line>
          <v-list-item-avatar>
            <app-logo></app-logo>
          </v-list-item-avatar>
        </v-list-item>
      </template>

      <template v-slot:append>
        <app-version-info />
      </template>
    </v-navigation-drawer>

    <v-navigation-drawer app v-model="drawerRight" right temporary bottom width="350">
      <template v-slot:prepend>
        <v-container>
          <h3>
            Configuración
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

    <v-app-bar flat app>
      <v-container :fluid="fluid" :class="fluid ? 'pa-0 fill-height' : 'fill-height'">
        <v-icon @click="drawerLeft = !drawerLeft" v-if="sidebarLayout == 'vertical'">
          mdi-menu
        </v-icon>

        <app-logo v-if="sidebarLayout == 'horizontal'" :height="40" :width="40"></app-logo>

        <v-spacer></v-spacer>

        <app-search />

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
              {{ $auth.user.name }}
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
  name: 'SupplierLayout',
  middleware: "supplier",
  data() {
    return {
      drawerLeft: true,
      drawerRight: false,
    }
  },
  mounted() {
    this.$nextTick(() => {
      this.handleLoadPermissions();
    });
  },
  methods: {
    handleLoadPermissions() {
      const { can, rules } = new AbilityBuilder(Ability);
      const permissions = this.$auth.user?.permissions || [];

      permissions.forEach(item => {
        can(item.name, item.codename)
      });

      this.$ability.update(rules);
    },
  },
  computed: {
    ...mapGetters({
      sidebarLayout: "getSidebarLayout",
      fluid: "getFluid",
    }),
  },
}
</script>

<style></style>