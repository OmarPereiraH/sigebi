<template>
  <div>
    <app-route :title="title" :routes="routes">
      <template v-slot:actions>
        <v-btn @click="getData()" small outlined class="ma-1">
          <v-icon small>mdi-refresh</v-icon>
        </v-btn>
      </template>
    </app-route>

    <can I="settings_mail_sender" a="settings_mail_sender">
      <app-container customClass="pa-0">
        <template v-slot:actions>
          <v-spacer></v-spacer>

          <v-btn small outlined class="mr-2" @click="getData()">
            <v-icon>
              mdi-refresh
            </v-icon>
          </v-btn>

          <can I="settings_mail_sender_add" a="settings_mail_sender_add">
            <v-btn small class="mr-2" color="primary" :to="localePath(`/dashboard/tools/mail-sender/new`)">
              <v-icon>mdi-plus</v-icon>
              {{ $t('add') }}
            </v-btn>
          </can>
        </template>

        <template v-slot:content>
          <v-data-table :headers="headers" :items="data" :search="search" :loading="loading" :items-per-page="-1"
            hide-default-footer>
            <template v-slot:top>
              <v-toolbar flat>
                <v-spacer></v-spacer>
                <v-text-field v-model="search" outlined dense append-icon="mdi-magnify" class="shrink"
                  :label="$t('search')" hide-details>
                </v-text-field>
              </v-toolbar>
            </template>

            <template v-slot:item.actions="{ item }">
              <can I="settings_mail_sender_show" a="settings_mail_sender_show">
                <v-btn small icon :to="localePath(`/dashboard/tools/mail-sender/view/${item.id}`)">
                  <v-icon>mdi-eye</v-icon>
                </v-btn>
              </can>

              <can I="settings_mail_sender_edit" a="settings_mail_sender_edit">
                <v-btn small icon :to="localePath(`/dashboard/tools/mail-sender/edit/${item.id}`)">
                  <v-icon>mdi-pencil</v-icon>
                </v-btn>
              </can>
            </template>
          </v-data-table>
        </template>
      </app-container>
    </can>

    <can not I="settings_mail_sender" a="settings_mail_sender">
      <app-without-permission></app-without-permission>
    </can>
  </div>
</template>

<script>
import toolServices from "@/services/tools";

export default {
  name: "Home",
  layout: "admin",
  components: {},
  data() {
    return {
      routes: [
        {
          text: this.$t("admin.home.title"),
          disabled: false,
          href: "/dashboard/home",
        },
        {
          text: this.$t("admin.tools.mailsender.title"),
          disabled: true,
          href: "/dashboard/tools/mail-sender",
        },
      ],
      title: this.$t("admin.tools.mailsender.title"),
      //
      search: null,
      data: [],
      loading: false,
      headers: [
        {
          text: this.$t("admin.tools.mailsender.property.name"),
          value: "name",
        },
        {
          text: this.$t("admin.tools.mailsender.property.userid"),
          value: "userId",
        },
        {
          text: this.$t("admin.tools.mailsender.property.email"),
          value: "email",
        },
        {
          text: this.$t("admin.tools.mailsender.property.host"),
          value: "host",
        },
        {
          text: this.$t("admin.tools.mailsender.property.port"),
          value: "port",
        },
        {
          text: this.$t("actions"),
          value: "actions",
        },
      ],
    };
  },
  mounted() {
    this.getData();
  },
  methods: {
    getData() {
      let url = toolServices.mailSender.getList;
      this.loading = true;

      this.$axios
        .get(url)
        .then((response) => {
          this.data = response.data;
        })
        .catch((error) => {
          this.$awn.alert(error)
        })
        .finally(() => (this.loading = false));
    },
  },
  head() {
    return {
      title: this.title,
    };
  },
};
</script>
