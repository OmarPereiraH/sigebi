<template>
  <div>
    <app-route :title="title" :routes="routes">
    </app-route>

    <can I="settings_user_permission" a="settings_user_permission">
      <app-container customClass="pa-0">
        <template v-slot:actions>
          <v-spacer></v-spacer>

          <v-btn small outlined class="mr-2" @click="getData()">
            <v-icon>
              mdi-refresh
            </v-icon>
          </v-btn>
        </template>

        <template v-slot:content>
          <v-row class="pt-5 pl-8 pr-8">
            <v-col class="d-none d-md-flex"></v-col>
            <v-col cols="12" md="3">
              <v-text-field v-model="itemSearch" hide-details label="Buscar" outlined dense clearable
                append-icon="mdi-magnify" class="shrink"></v-text-field>
            </v-col>
          </v-row>

          <v-data-table :items="itemData" :headers="itemHeaders" :search="itemSearch" :loading="itemLoading">
            <template v-slot:item.usuario="{ item }">
              {{ `${item.usua_Nombre} ${item.usua_APaterno} ${item.usua_AMaterno}` }}
            </template>

            <template v-slot:item.actions="{ item }">
              <can I="settings_user_permission_view" a="settings_user_permission_view">
                <v-btn x-small :to="localePath(`/dashboard/tools/user-permission/view/${item.usua_Mail}`)" class="elevation-0">
                  <v-icon small>mdi-eye</v-icon>
                  {{ $t('view') }}
                </v-btn>
              </can>

              <can I="settings_user_permission_edit" a="settings_user_permission_edit">
                <v-btn x-small :to="localePath(`/dashboard/tools/user-permission/edit/${item.usua_Mail}`)" class="elevation-0">
                  <v-icon small>mdi-pencil</v-icon>
                  {{ $t('edit') }}
                </v-btn>
              </can>
            </template>
          </v-data-table>
        </template>
      </app-container>
    </can>

    <can not I="settings_user_permission" a="settings_user_permission">
      <app-without-permission></app-without-permission>
    </can>
  </div>
</template>

<script>
import catalogServices from "@/services/catalogs";

export default {
  name: 'CatalogProductAndServiceIndexPage',
  layout: 'admin',
  data() {
    return {
      title: this.$t('admin.tools.userpermission.title'),
      routes: [
        {
          text: this.$t('admin.home.title'),
          disabled: false,
          href: this.localePath("/dashboard/home"),
        },
        {
          text: this.$t('admin.tools.userpermission.title'),
          disabled: true,
          href: this.localePath("/dashboard/tools/user-permission"),
        },
      ],

      itemLoading: false,
      itemSearch: null,
      itemData: [],
      itemHeaders: [
        {
          text: this.$t('admin.tools.userpermission.property.employeenumber'),
          align: 'start',
          sortable: true,
          value: 'usua_IdEmpleado',
        },
        {
          text: this.$t('admin.tools.userpermission.property.name') ,
          sortable: true,
          value: 'usuario',
        },
        {
          text: this.$t('admin.tools.userpermission.property.email')  ,
          sortable: true,
          value: 'usua_Mail',
        },
        {
          text: this.$t('actions')  ,
          sortable: false,
          value: 'actions',
        },
      ],
    }
  },
  mounted() {
    this.getData();
  },
  methods: {
    async getData() {
      this.itemLoading = true;
      this.itemData = [];
      let url = catalogServices.user.getList;

      this.$axios.get(url)
        .then((response) => {
          this.itemData = response.data
        })
        .catch((error) => {
          this.$awn.alert(error)
        })
        .finally(() => this.itemLoading = false);
    },
    async downloadData() {
      let url = catalogServices.item.download;

      this.$awn.async(
        this.$axios.post(url),
        res => {
          let data = res.data;
          let name = `catalog_item_${Math.floor(Date.now() / 1000)}.csv`;

          this.$downloadFile(data, name, 'text/csv');
        },
        error => this.$awn.alert(error)
      )
    }
  },
  head() {
    return {
      title: this.title
    }
  }
}
</script>