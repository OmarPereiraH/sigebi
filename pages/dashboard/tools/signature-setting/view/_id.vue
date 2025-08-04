<template>
  <div>
    <app-route :title="title" :routes="routes">
      <template v-slot:actions> </template>
    </app-route>

    <can I="settings_signature_view" a="settings_signature_view">
      <app-container>
        <template v-slot:actions>
          <v-spacer></v-spacer>

          <v-btn small plain class="mr-2" @click=closeForm()>Cerrar</v-btn>
        </template>

        <template v-slot:content>
          <v-row>
            <v-col cols="12" md="6">
              <v-autocomplete v-model="signatureConfigData.userId" :items="userData" :loading="userLoading"
                label="Usuario" item-text="usua_Mail" item-value="usua_Mail" outlined dense disabled>

                <template v-slot:item="{ item }">
                  <v-list-item-content>
                    <v-list-item-title>
                      {{ `${item.usua_Nombre} ${item.usua_APaterno} ${item.usua_AMaterno}` }}
                    </v-list-item-title>
                    <v-list-item-subtitle>
                      {{ item.usua_Mail }}
                    </v-list-item-subtitle>
                  </v-list-item-content>
                </template>
              </v-autocomplete>
            </v-col>
            <v-col cols="12" md="6">
              <v-autocomplete v-model="signatureConfigData.roleId" :items="rolesData" :loading="rolesLoading"
                label="Rol" item-text="text" item-value="id" outlined dense disabled>

                <template v-slot:item="{ item }">
                  <v-list-item-content>
                    <v-list-item-title v-text="item.text"></v-list-item-title>
                  </v-list-item-content>
                </template>
              </v-autocomplete>
            </v-col>
          </v-row>
        </template>
      </app-container>
    </can>

    <can not I="settings_signature_view" a="settings_signature_view">
      <app-without-permission></app-without-permission>
    </can>
  </div>
</template>

<script>
import { validationMixin } from "vuelidate";
import { required, email } from "vuelidate/lib/validators";
import toolServices from "@/services/tools";
import catalogServices from "@/services/catalogs";
import signatureServices from "@/services/signature";

export default {
  name: "Home",
  layout: "admin",
  mixins: [validationMixin],
  validations: {
    signatureConfigData: {
      userId: { required },
      roleId: { required },
    },
  },
  data() {
    return {
      title: this.$t("admin.tools.signaturesettings.view.title"),
      routes: [
        {
          text: this.$t("admin.home.title"),
          disabled: false,
          href: "/admin",
        },
        {
          text: this.$t("admin.tools.signaturesettings.title"),
          disabled: false,
          href: "/dashboard/tools/signature-settings",
        },
        {
          text: this.$t("admin.tools.signaturesettings.view.title"),
          disabled: true,
          href: "/dashboard/tools/signature-settings/view",
        },
      ],

      userData: [],
      userLoading: false,

      rolesData: [],
      rolesLoading: false,

      signatureConfigData: {
        id: null,
        userId: null,
        roleId: null,
      },
      signatureConfigLoading: false,
      signatureConfigId: this.$route.params.id || 0,
    };
  },
  mounted() {
    this.getUserData();
    this.getRolesData();
    this.getSignatureSettingData();
  },
  methods: {
    async getUserData() {
      this.userLoading = true;
      this.userData = [];

      let url = catalogServices.user.getList;

      this.$axios
        .get(url)
        .then((response) => {
          this.userData = response.data;
        })
        .catch((error) => {
          this.$awn.alert(error)
        })
        .finally(() => (this.userLoading = false));
    },
    async getRolesData() {
      this.rolesLoading = true;
      this.rolesData = [];

      let url = signatureServices.catalogs.getListRoles;

      this.$axios
        .get(url)
        .then((response) => {
          this.rolesData = response.data;
        })
        .catch((error) => {
          this.$awn.alert(error)
        })
        .finally(() => (this.rolesLoading = false));
    },
    async getSignatureSettingData() {
      let url = toolServices.signatureSettings.getItem(this.signatureConfigId);
      this.signatureConfigLoading = true;

      this.$axios
        .get(url)
        .then((response) => {
          this.signatureConfigData = response.data;
        })
        .catch((error) => {
          this.$awn.alert(error)
        })
        .finally(() => (this.signatureConfigLoading = false));
    },
    //
    closeForm() {
      this.$router.push(this.localePath("/dashboard/tools/signature-settings"));
    },
  },
  computed: {

  },
  watch: {

  },
  head() {
    return {
      title: this.title,
    };
  },
};
</script>
