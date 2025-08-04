<template>
  <div>
    <app-route :title="title" :routes="routes">
    </app-route>

    <can I="catalogs_supplier" a="catalogs_supplier">
      <app-container customClass="pa-0">
        <template v-slot:actions>
          <v-spacer></v-spacer>

          <v-btn small outlined class="mr-2" @click="getData()">
            <v-icon>
              mdi-refresh
            </v-icon>
          </v-btn>

          <can I="catalogs_supplier_add" a="catalogs_supplier_add">
            <v-btn small class="mr-2" color="primary" :to="localePath(`/dashboard/catalogs/supplier/new`)">
              <v-icon>mdi-plus</v-icon>
              {{ $t('add') }}
            </v-btn>
          </can>

          <can I="catalogs_supplier_download" a="catalogs_supplier_download">
            <v-btn small color="warning" :disabled="supplierData.length == 0" @click="downloadData()">
              <v-icon>mdi-download</v-icon>
              {{ $t('download') }}
            </v-btn>
          </can>
        </template>

        <template v-slot:content>
          <v-row class="pt-5 pl-8 pr-8">
            <v-col class="d-none d-md-flex"></v-col>
            <v-col cols="12" md="3">
              <v-text-field v-model="supplierSearch" hide-details label="Buscar" outlined dense clearable
                append-icon="mdi-magnify" class="shrink"></v-text-field>
            </v-col>
          </v-row>

          <v-data-table :items="supplierData" :headers="supplierHeaders" :search="supplierSearch"
            :loading="supplierLoading">
            <template v-slot:item.isCurrent="{ item }">
              <v-simple-checkbox v-model="item.isCurrent" disabled>
              </v-simple-checkbox>
            </template>

            <template v-slot:item.actions="{ item }">
              <can I="catalogs_supplier_view" a="catalogs_supplier_view">
                <v-btn x-small :to="localePath(`/dashboard/catalogs/supplier/view/${item.id}`)" class="elevation-0">
                  <v-icon small>mdi-eye</v-icon>
                  {{ $t('view') }}
                </v-btn>
              </can>

              <can I="catalogs_supplier_edit" a="catalogs_supplier_edit">
                <v-btn v-if="item.id > 0" x-small :to="localePath(`/dashboard/catalogs/supplier/edit/${item.id}`)"
                  class="elevation-0">
                  <v-icon small>mdi-pencil</v-icon>
                  {{ $t('edit') }}
                </v-btn>
              </can>
            </template>
          </v-data-table>
        </template>
      </app-container>
    </can>

    <can not I="catalogs_supplier" a="catalogs_supplier">
      <app-without-permission></app-without-permission>
    </can>
  </div>
</template>

<script>
import catalogServices from "@/services/catalogs";

export default {
  name: 'CatalogSupplierIndexPage',
  layout: 'admin',
  data() {
    return {
      title: this.$t('admin.catalogs.supplier.title'),
      routes: [
        {
          text: this.$t('admin.home.title'),
          disabled: false,
          href: this.localePath("/dashboard/home"),
        },
        {
          text: this.$t('admin.catalogs.supplier.title'),
          disabled: true,
          href: this.localePath("/dashboard/catalogs/supplier"),
        },
      ],

      supplierLoading: false,
      supplierSearch: null,
      supplierData: [],
      supplierHeaders: [
        {
          text: this.$t('admin.catalogs.supplier.property.companyname'),
          sortable: true,
          value: 'companyName',
        },
        {
          text: this.$t('admin.catalogs.supplier.property.rfc'),
          align: 'start',
          sortable: true,
          value: 'rfc',
        },
        {
          text: this.$t('actions'),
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
      this.supplierLoading = true;
      this.supplierData = [];
      let url = catalogServices.supplier.getList;

      this.$axios.get(url)
        .then((response) => {
          this.supplierData = response.data
        })
        .catch((error) => {
          this.$awn.alert(error)
        })
        .finally(() => this.supplierLoading = false);
    },
    async downloadData() {
      let url = catalogServices.supplier.download;

      this.$awn.async(
        this.$axios.post(url),
        res => {
          let data = res.data;
          let name = `catalog_supplier_${Math.floor(Date.now() / 1000)}.csv`;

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