<template>
  <div>
    <app-route :title="title" :routes="routes">
      <template v-slot:actions> </template>
    </app-route>

    <can I="settings_mail_sender_edit" a="settings_mail_sender_edit">
      <app-container>
        <template v-slot:actions>
          <v-spacer></v-spacer>

          <v-btn small plain class="mr-2" @click=closeForm()>Cerrar</v-btn>
          <v-btn small class="mr-2" @click=validateMailSender()>Validar correo</v-btn>
          <v-btn small class="mr-2" color="primary" @click="saveForm()">Guardar</v-btn>
          <v-btn small color="secondary" @click="saveForm(true)">Guardar y seguir editando</v-btn>
        </template>

        <template v-slot:content>
          <v-row dense>
            <v-col cols="12" md="6">
              <v-text-field v-model="mailSenderdata.name" outlined dense label="Nombre"
                :error-messages="mailSenderDataNameErrors" @input="$v.mailSenderdata.name.$touch()"
                @blur="$v.mailSenderdata.name.$touch()">

              </v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <v-autocomplete v-model="mailSenderdata.userId" :items="userData" :loading="userLoading" label="Usuario"
                item-text="usua_Mail" item-value="usua_Mail" outlined dense :error-messages="mailSenderDataUserIdErrors"
                @input="$v.mailSenderdata.userId.$touch()" @blur="$v.mailSenderdata.userId.$touch()">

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
              <v-text-field v-model="mailSenderdata.host" outlined dense label="Servidor"
                :error-messages="mailSenderDataHostErrors" @input="$v.mailSenderdata.host.$touch()"
                @blur="$v.mailSenderdata.host.$touch()">
              </v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field v-model="mailSenderdata.email" outlined dense label="Correo"
                :error-messages="mailSenderDataEmailErrors" @input="$v.mailSenderdata.email.$touch()"
                @blur="$v.mailSenderdata.email.$touch()"></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field v-model="mailSenderdata.port" outlined dense label="Puerto"
                :error-messages="mailSenderDataPostErrors" @input="$v.mailSenderdata.port.$touch()"
                @blur="$v.mailSenderdata.port.$touch()"></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field v-model="mailSenderdata.password" outlined dense label="Contraseña"
                :error-messages="mailSenderDataPasswordErrors" @input="$v.mailSenderdata.password.$touch()"
                @blur="$v.mailSenderdata.password.$touch()"></v-text-field>
            </v-col>
            <v-col col="12" md="6">
              <v-select v-model="mailSenderdata.connection" :items="connections" outlined dense label="Conección"
                :error-messages="mailSenderDataConnectionErrors" @input="$v.mailSenderdata.connection.$touch()"
                @blur="$v.mailSenderdata.connection.$touch()" :menu-props="{ bottom: true, offsetY: true }">
              </v-select>
            </v-col>
          </v-row>
        </template>
      </app-container>
    </can>

    <can not I="settings_mail_sender_edit" a="settings_mail_sender_edit">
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
      userId: { required },
      email: { required, email },
      password: { required },
      host: { required },
      port: { required },
      connection: { required },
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
        connection: null,
      },

      mailSenderId: this.$route.params.id || 0,

      connections: [
        "tls",
        "ssl",
      ]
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
    saveForm(isRestart = false) {
      this.$v.mailSenderdata.$touch();

      if (!this.$v.mailSenderdata.$invalid) {
        let url = toolServices.mailSender.updatedItem(this.mailSenderId);

        this.$awn.asyncBlock(
          this.$axios.post(url, this.mailSenderdata),
          res => {
            this.$awn.success("cool")

            if (isRestart) {
              this.$v.mailSenderdata.$reset();
              this.getMailSenderData();
            } else {
              this.closeForm();
            }
          },
          error => this.$awn.alert(error)
        )
      }
    },
    validateMailSender() {
      this.$v.mailSenderdata.$touch();

      if (!this.$v.mailSenderdata.$invalid) {
        let url = toolServices.mailSender.testMail;

        this.$awn.asyncBlock(
          this.$axios.post(url, this.mailSenderdata),
          res => this.$awn.success("cool"),
          error => this.$awn.alert(error)
        )
      }
    },
    closeForm() {
      this.$router.push(this.localePath("/dashboard/tools/mail-sender"));
    },
  },
  computed: {
    mailSenderDataNameErrors() {
      const errors = [];
      if (!this.$v.mailSenderdata.name.$dirty) return errors;

      !this.$v.mailSenderdata.name.required && errors.push("Nombre es requerido");

      return errors;
    },
    mailSenderDataUserIdErrors() {
      const errors = [];
      if (!this.$v.mailSenderdata.userId.$dirty) return errors;

      !this.$v.mailSenderdata.userId.required && errors.push("Usuario es requerido");

      return errors;
    },
    mailSenderDataHostErrors() {
      const errors = [];
      if (!this.$v.mailSenderdata.host.$dirty) return errors;

      !this.$v.mailSenderdata.host.required && errors.push("Host es requerido");

      return errors;
    },
    mailSenderDataEmailErrors() {
      const errors = [];
      if (!this.$v.mailSenderdata.email.$dirty) return errors;

      !this.$v.mailSenderdata.email.required && errors.push("Correo es requerido");
      !this.$v.mailSenderdata.email.email && errors.push("Debe ser válido el correo");

      return errors;
    },
    mailSenderDataPostErrors() {
      const errors = [];
      if (!this.$v.mailSenderdata.port.$dirty) return errors;

      !this.$v.mailSenderdata.port.required && errors.push("Puerto es requerido");

      return errors;
    },
    mailSenderDataPasswordErrors() {
      const errors = [];
      if (!this.$v.mailSenderdata.password.$dirty) return errors;

      !this.$v.mailSenderdata.password.required && errors.push("Contraseña es requerido");

      return errors;
    },
    mailSenderDataConnectionErrors() {
      const errors = [];
      if (!this.$v.mailSenderdata.connection.$dirty) return errors;

      !this.$v.mailSenderdata.connection.required && errors.push("Conexión es requerido");

      return errors;
    },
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
