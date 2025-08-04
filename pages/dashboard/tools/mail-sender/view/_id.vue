<template>
  <div>
    <app-route :title="title" :routes="routes">
      <template v-slot:actions> </template>
    </app-route>

    <can I="settings_mail_sender_show" a="settings_mail_sender_show">
      <app-container>
        <template v-slot:actions>
          <v-spacer></v-spacer>

          <v-btn small plain class="mr-2" @click=closeForm()>Cerrar</v-btn>
        </template>

        <template v-slot:content>
          <v-row dense>
            <v-col cols="12" md="6">
              <v-text-field v-model="mailSenderdata.name" outlined dense label="Nombre" disabled></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <v-autocomplete v-model="mailSenderdata.userId" :items="userData" :loading="userLoading" label="Usuario"
                item-text="usua_Mail" item-value="usua_Mail" outlined dense disabled>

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
              <v-text-field v-model="mailSenderdata.host" outlined dense label="Servidor" disabled></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field v-model="mailSenderdata.email" outlined dense label="Correo" disabled></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field v-model="mailSenderdata.port" outlined dense label="Puerto" disabled></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field v-model="mailSenderdata.password" outlined dense label="Contraseña" disabled></v-text-field>
            </v-col>
          </v-row>
        </template>
      </app-container>
    </can>

    <can not I="settings_mail_sender_show" a="settings_mail_sender_show">
      <app-without-permission></app-without-permission>
    </can>
  </div>
</template>

<script>
import { validationMixin } from "vuelidate";
import { required, email } from "vuelidate/lib/validators";
import toolServices from "@/services/tools";
import catalogServices from "@/services/catalogs";

export default {
  name: "Home",
  layout: "admin",
  mixins: [validationMixin],
  validations: {
    mailSenderdata: {
      name: { required },
      email: { required, email },
      password: { required },
    },
  },
  components: {},
  data() {
    return {
      title: this.$t("admin.tools.mailsender.view.title"),
      routes: [
        {
          text: this.$t("admin.home.title"),
          disabled: false,
          href: "/admin",
        },
        {
          text: this.$t("admin.tools.mailsender.title"),
          disabled: false,
          href: "/dashboard/tools/mail-sender",
        },
        {
          text: this.$t("admin.tools.mailsender.view.title"),
          disabled: true,
          href: "/dashboard/tools/mail-sender/view",
        },
      ],

      userData: [],
      userLoading: false,

      mailSenderdata: {
        name: null,
        userId: null,
        email: null,
        password: null,
        host: null,
        port: null,
      },

      mailSenderId: this.$route.params.id || 0,
    };
  },
  mounted() {
    this.getUsersData();
    this.getMailSenderData();
  },
  methods: {
    async getMailSenderData() {
      let url = toolServices.mailSender.getItem(this.mailSenderId);
      this.userLoading = true;

      this.$axios
        .get(url)
        .then((response) => {
          this.mailSenderdata = response.data;
        })
        .catch((error) => {
          this.$awn.alert(error)
        })
        .finally(() => (this.userLoading = false));
    },
    async getUsersData() {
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
    //
    closeForm() {
      this.$router.push(this.localePath("/dashboard/tools/mail-sender"));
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
