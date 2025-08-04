<template>
  <div>
    <app-route :title="title" :routes="routes">
    </app-route>

    <can I="reports_audit_view" a="reports_audit_view">
      <app-container customClass="pa-0">
        <template v-slot:actions>
          <v-spacer></v-spacer>

          <can I="reports_audit_search" a="reports_audit_search">
            <v-btn small color="primary" class="mr-2" @click="searchData()">
              {{ $t('search') }}
            </v-btn>
          </can>

          <can I="reports_audit_download" a="reports_audit_download">
            <v-btn small color="secondary" @click="downloadData()" :disabled="auditData.length == 0">
              {{ $t('download') }}
            </v-btn>
          </can>
        </template>

        <template v-slot:content>
          <v-row class="pt-5 pl-8 pr-8">
            <v-col cols="12" md="4">
              <v-select v-model="paramsToSearch.entityNames" :items="entityNamesData" multiple hide-details
                label="Modulos" outlined dense :menu-props="{ bottom: true, offsetY: true }">

                <template v-slot:prepend-item>
                  <v-list-item v-if="paramsToSearch.entityNames.length === 0"
                    @click="selectAll('entityNames', entityNamesData)">
                    <v-list-item-action>
                      <v-icon>mdi-select-all</v-icon>
                    </v-list-item-action>
                    <v-list-item-content>
                      <v-list-item-title>Seleccionar Todo</v-list-item-title>
                    </v-list-item-content>
                  </v-list-item>
                  <v-list-item v-else @click="deselectAll('entityNames')">
                    <v-list-item-action>
                      <v-icon>mdi-select-off</v-icon>
                    </v-list-item-action>
                    <v-list-item-content>
                      <v-list-item-title>Deseleccionar Todo</v-list-item-title>
                    </v-list-item-content>
                  </v-list-item>
                  <v-divider></v-divider>
                </template>
              </v-select>
            </v-col>
            <v-col cols="12" md="4">
              <v-select v-model="paramsToSearch.entityIds" :items="entityIdsData" multiple hide-details
                label="Registros" outlined dense :menu-props="{ bottom: true, offsetY: true }">

                <template v-slot:prepend-item>
                  <v-list-item v-if="paramsToSearch.entityIds.length === 0"
                    @click="selectAll('entityIds', entityIdsData)">
                    <v-list-item-action>
                      <v-icon>mdi-select-all</v-icon>
                    </v-list-item-action>
                    <v-list-item-content>
                      <v-list-item-title>Seleccionar Todo</v-list-item-title>
                    </v-list-item-content>
                  </v-list-item>
                  <v-list-item v-else @click="deselectAll('entityIds')">
                    <v-list-item-action>
                      <v-icon>mdi-select-off</v-icon>
                    </v-list-item-action>
                    <v-list-item-content>
                      <v-list-item-title>Deseleccionar Todo</v-list-item-title>
                    </v-list-item-content>
                  </v-list-item>
                  <v-divider></v-divider>
                </template>
              </v-select>
            </v-col>
            <v-col cols="12" md="4">
              <v-select v-model="paramsToSearch.entityActions" :items="entityActionsData" multiple hide-details
                label="Acciones" outlined dense :menu-props="{ bottom: true, offsetY: true }">

                <template v-slot:prepend-item>
                  <v-list-item v-if="paramsToSearch.entityActions.length === 0"
                    @click="selectAll('entityActions', entityActionsData)">
                    <v-list-item-action>
                      <v-icon>mdi-select-all</v-icon>
                    </v-list-item-action>
                    <v-list-item-content>
                      <v-list-item-title>Seleccionar Todo</v-list-item-title>
                    </v-list-item-content>
                  </v-list-item>
                  <v-list-item v-else @click="deselectAll('entityActions')">
                    <v-list-item-action>
                      <v-icon>mdi-select-off</v-icon>
                    </v-list-item-action>
                    <v-list-item-content>
                      <v-list-item-title>Deseleccionar Todo</v-list-item-title>
                    </v-list-item-content>
                  </v-list-item>
                  <v-divider></v-divider>
                </template>
              </v-select>
            </v-col>
          </v-row>

          <br>

          <v-data-table :items="auditData" :headers="auditHeaders" :loading="auditLoading" class="elevation-2"
            :items-per-page="-1">

          </v-data-table>
        </template>
      </app-container>
    </can>

    <can not I="reports_audit_view" a="reports_audit_view">
      <app-without-permission></app-without-permission>
    </can>
  </div>
</template>

<script>
import reports_services from "@/services/reports";

export default {
  name: 'ReportAuditIndexPage',
  layout: 'admin',
  data() {
    return {
      title: this.$t('admin.reports.audit.title'),
      routes: [
        {
          text: this.$t('admin.home.title'),
          disabled: false,
          href: this.localePath("/dashboard/home"),
        },
        {
          text: this.$t('admin.reports.audit.title'),
          disabled: true,
          href: this.localePath("/dashboard/reports/format-request"),
        },
      ],

      auditLoading: false,
      auditData: [],
      auditHeaders: [
        {
          text: 'Modulo',
          align: 'start',
          sortable: true,
          value: 'entityName',
        },
        {
          text: 'Registro',
          align: 'center',
          sortable: true,
          value: 'entityId',
        },
        {
          text: 'Acción',
          align: 'center',
          sortable: true,
          value: 'action',
        },
        {
          text: 'Valor anterior',
          align: 'center',
          sortable: true,
          value: 'oldValue',
        },
        {
          text: 'Valor nuevo',
          align: 'center',
          sortable: true,
          value: 'newValue',
        },
        {
          text: 'Usuario',
          align: 'center',
          sortable: true,
          value: 'changedBy',
        },
        {
          text: 'Fecha',
          align: 'center',
          sortable: true,
          value: 'changedAt',
        },
      ],

      entityNamesData: [],
      entityNamesLoading: true,

      entityIdsData: [],
      entityIdsLoading: true,

      entityActionsData: [],
      entityActionsLoading: true,

      paramsToSearch: {
        entityNames: [],
        entityIds: [],
        entityActions: [],
      },
    }
  },
  mounted() {
    this.getEntityNames();
  },
  methods: {
    async getEntityNames() {
      this.entityNamesLoading = true;
      let url = reports_services.audit.entityNames;

      this.$axios.get(url)
        .then((response) => {
          this.entityNamesData = response.data
        })
        .catch((error) => {
          this.$awn.alert(error)
        })
        .finally(() => this.entityNamesLoading = false);
    },
    async getEntityIds(values) {
      this.entityIdsLoading = true;
      let url = reports_services.audit.entityIds(values);

      this.$axios.get(url)
        .then((response) => {
          this.entityIdsData = response.data
        })
        .catch((error) => {
          this.$awn.alert(error)
        })
        .finally(() => this.entityIdsLoading = false);
    },
    async getEntityActions(values) {
      this.entityActionsLoading = true;
      let url = reports_services.audit.entityActions(values);

      this.$axios.get(url)
        .then((response) => {
          this.entityActionsData = response.data
        })
        .catch((error) => {
          this.$awn.alert(error)
        })
        .finally(() => this.entityActionsLoading = false);
    },
    searchData() {
      let url = reports_services.audit.search;
      this.auditLoading = true;
      this.auditData = [];

      this.$axios.post(url, this.paramsToSearch)
        .then((response) => {
          this.auditData = response.data
        })
        .catch((error) => {
          this.$awn.alert(error)
        })
        .finally(() => this.auditLoading = false);
    },
    downloadData() {
      let url = reports_services.audit.download;
      this.auditLoading = true;

      this.$axios.post(url, this.paramsToSearch)
        .then((response) => {
          let data = response.data;
          let name = `report_audit_${Math.floor(Date.now() / 1000)}.csv`;

          this.$downloadFile(data, name, 'text/csv');
        })
        .catch((error) => {
          this.$awn.alert(error)
        })
        .finally(() => this.auditLoading = false);
    },
    // 
    selectAll(param, items) {
      this.paramsToSearch[param] = items.map(item => item);
    },
    deselectAll(param) {
      this.paramsToSearch[param] = [];
    },
  },
  watch: {
    "paramsToSearch.entityNames"(value) {
      if (value.length == 0) {
        this.paramsToSearch.entityIds = [];
        this.paramsToSearch.entityActions = [];
      } else {
        this.getEntityIds(value);
        this.getEntityActions(value);
      }
    },
  },
  head() {
    return {
      title: this.title
    }
  }
}
</script>