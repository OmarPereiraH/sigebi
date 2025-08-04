<template>
    <div>
        <app-route :title="title" :routes="routes">
        </app-route>

        <can I="process_requisition" a="process_requisition">
            <app-container customClass="pa-0">
                <template v-slot:actions>
                    <v-spacer></v-spacer>

                    <v-btn small outlined class="mr-2" @click="getData()">
                        <v-icon>
                            mdi-refresh
                        </v-icon>
                    </v-btn>

                    <can I="process_requisition_add" a="process_requisition_add">
                        <v-btn small class="mr-2" color="primary"
                            :to="localePath(`/dashboard/process/requisition/my/new`)">
                            <v-icon>mdi-plus</v-icon>
                            {{ $t('add') }}
                        </v-btn>
                    </can>
                </template>

                <template v-slot:content>
                    <v-tabs v-model="tab" color="secondary" show-arrows>
                        <v-tabs-slider color="grey"></v-tabs-slider>

                        <can I="process_requisition_add" a="process_requisition_add">
                            <v-tab to="#my">Mis solicitudes</v-tab>
                        </can>
                        <can I="process_requisition_pending_view" a="process_requisition_pending_view">
                            <v-tab to="#pendings">Pendientes de revisar</v-tab>
                        </can>
                        <can I="process_requisition_declined_view" a="process_requisition_declined_view">
                            <v-tab to="#declined">Declinados</v-tab>
                        </can>
                        <can I="process_requisition_accept_view" a="process_requisition_accept_view">
                            <v-tab to="#accepted">Aceptados</v-tab>
                        </can>
                        <can I="process_requisition_process_view" a="process_requisition_process_view">
                            <v-tab to="#process">En proceso</v-tab>
                        </can>
                        <can I="process_requisition_finished_view" a="process_requisition_finished_view">
                            <v-tab to="#finish">Finalizadas</v-tab>
                        </can>
                        <can I="process_requisition_canceled_view" a="process_requisition_canceled_view">
                            <v-tab to="#cancel">Canceladas</v-tab>
                        </can>
                    </v-tabs>

                    <v-tabs-items v-model="tab">
                        <can I="process_requisition_add" a="process_requisition_add">
                            <v-tab-item value="my">
                                <v-data-table :loading="myRequisitionLoading" :items="myRequisitionData"
                                    :headers="myRequisitionHeaders" :search="myRequisitionSearch">
                                    <template v-slot:top>
                                        <v-toolbar dense color="transparent" flat>
                                            <v-spacer></v-spacer>

                                            <v-text-field v-model="myRequisitionSearch" hide-details dense outlined
                                                placeholder="Buscador" class="shrink"></v-text-field>
                                        </v-toolbar>
                                    </template>

                                    <template v-slot:item.createdAt="{ item }">
                                        {{ item.createdAt ? $moment(item.createdAt).format('DD/MM/YYYY') : '' }}
                                    </template>

                                    <template v-slot:item.statusDescription="{ item }">
                                        <v-chip small outlined :color="item.statusColor">
                                            {{ item.statusDescription }}
                                        </v-chip>
                                    </template>

                                    <template v-slot:item.actions="{ item }">
                                        <div>
                                            <v-btn small plain
                                                :to="localePath(`/dashboard/process/requisition/my/show/${item.id}`)">
                                                {{ $t('view') }}
                                            </v-btn>
                                        </div>
                                        <div>
                                            <v-btn v-if="item.statusCode == 'RZD'" small plain
                                                :to="localePath(`/dashboard/process/requisition/my/edit/${item.id}`)">
                                                {{ $t('edit') }}
                                            </v-btn>
                                        </div>
                                    </template>
                                </v-data-table>
                            </v-tab-item>
                        </can>
                        <can I="process_requisition_pending_view" a="process_requisition_pending_view">
                            <v-tab-item value="pendings">
                                <v-data-table :loading="pendingLoading" :items="pendingData" :headers="pendingHeaders"
                                    :search="pendingSearch">
                                    <template v-slot:top>
                                        <v-toolbar dense color="transparent" flat>
                                            <v-spacer></v-spacer>

                                            <v-text-field v-model="pendingSearch" hide-details dense outlined
                                                placeholder="Buscador" class="shrink"></v-text-field>
                                        </v-toolbar>
                                    </template>

                                    <template v-slot:item.createdAt="{ item }">
                                        {{ item.createdAt ? $moment(item.createdAt).format('DD/MM/YYYY') : ''
                                        }}
                                    </template>

                                    <template v-slot:item.actions="{ item }">
                                        <div>
                                            <v-btn small plain
                                                :to="localePath(`/dashboard/process/requisition/pending/show/${item.id}`)">
                                                {{ $t('view') }}
                                            </v-btn>
                                        </div>
                                        <can I="process_requisition_pending_validated"
                                            a="process_requisition_pending_validated">
                                            <div>
                                                <v-btn small plain
                                                    :to="localePath(`/dashboard/process/requisition/pending/validated/${item.id}`)">
                                                    {{ $t('valid') }}
                                                </v-btn>
                                            </div>
                                        </can>
                                    </template>
                                </v-data-table>
                            </v-tab-item>
                        </can>
                        <can I="process_requisition_declined_view" a="process_requisition_declined_view">
                            <v-tab-item value="declined">
                                <v-data-table :loading="declinedLoading" :items="declinedData"
                                    :headers="declinedHeaders" :search="declinedSearch">
                                    <template v-slot:top>
                                        <v-toolbar dense color="transparent" flat>
                                            <v-spacer></v-spacer>

                                            <v-text-field v-model="declinedSearch" hide-details dense outlined
                                                placeholder="Buscador" class="shrink"></v-text-field>
                                        </v-toolbar>
                                    </template>

                                    <template v-slot:item.createdAt="{ item }">
                                        {{ item.createdAt ? $moment(item.createdAt).format('DD/MM/YYYY') : ''
                                        }}
                                    </template>

                                    <template v-slot:item.actions="{ item }">
                                        <div>
                                            <v-btn small plain
                                                :to="localePath(`/dashboard/process/requisition/declined/show/${item.id}`)">
                                                {{ $t('view') }}
                                            </v-btn>
                                        </div>
                                    </template>
                                </v-data-table>
                            </v-tab-item>
                        </can>
                        <can I="process_requisition_accept_view" a="process_requisition_accept_view">
                            <v-tab-item value="accepted">
                                <v-data-table :loading="acceptedLoading" :items="acceptedData"
                                    :headers="acceptedHeaders" :search="acceptedSearch">
                                    <template v-slot:top>
                                        <v-toolbar dense color="transparent" flat>
                                            <v-spacer></v-spacer>

                                            <v-text-field v-model="acceptedSearch" hide-details dense outlined
                                                placeholder="Buscador" class="shrink"></v-text-field>
                                        </v-toolbar>
                                    </template>

                                    <template v-slot:item.createdAt="{ item }">
                                        {{ item.createdAt ? $moment(item.createdAt).format('DD/MM/YYYY') : ''
                                        }}
                                    </template>

                                    <template v-slot:item.progressPercentage="{ item }">
                                        <v-progress-linear :value="item.progressPercentage" height="20">
                                            <strong>{{ item.progressPercentage }}%</strong>
                                        </v-progress-linear>
                                    </template>

                                    <template v-slot:item.actions="{ item }">
                                        <div>
                                            <v-btn small plain
                                                :to="localePath(`/dashboard/process/requisition/accepted/show/${item.id}`)">
                                                {{ $t('view') }}
                                            </v-btn>
                                        </div>
                                        <can I="process_requisition_accept_declined" a="process_requisition_accept_declined">
                                            <div>
                                                <v-btn small plain
                                                    :to="localePath(`/dashboard/process/requisition/accepted/forze-declined/${item.id}`)">
                                                    <!-- {{ $t('decline') }} -->
                                                    Declinar
                                                </v-btn>
                                            </div>
                                        </can>
                                    </template>
                                </v-data-table>
                            </v-tab-item>
                        </can>
                        <can I="process_requisition_process_view" a="process_requisition_process_view">
                            <v-tab-item value="process">
                                <v-data-table :loading="processLoading" :items="processData" :headers="processHeaders"
                                    :search="processSearch">
                                    <template v-slot:top>
                                        <v-toolbar dense color="transparent" flat>
                                            <v-spacer></v-spacer>

                                            <v-text-field v-model="processSearch" hide-details dense outlined
                                                placeholder="Buscador" class="shrink"></v-text-field>
                                        </v-toolbar>
                                    </template>

                                    <template v-slot:item.createdAt="{ item }">
                                        {{ item.createdAt ? $moment(item.createdAt).format('DD/MM/YYYY') : ''
                                        }}
                                    </template>

                                    <template v-slot:item.actions="{ item }">
                                        <div>
                                            <v-btn small plain
                                                :to="localePath(`/dashboard/process/requisition/process/show/${item.id}`)">
                                                {{ $t('view') }}
                                            </v-btn>
                                        </div>
                                    </template>
                                </v-data-table>
                            </v-tab-item>
                        </can>
                        <can I="process_requisition_finished_view" a="process_requisition_finished_view">
                            <v-tab-item value="finish">
                                <v-data-table :loading="finishLoading" :items="finishData" :headers="finishHeaders"
                                    :search="finishSearch">
                                    <template v-slot:top>
                                        <v-toolbar dense color="transparent" flat>
                                            <v-spacer></v-spacer>

                                            <v-text-field v-model="finishSearch" hide-details dense outlined
                                                placeholder="Buscador" class="shrink"></v-text-field>
                                        </v-toolbar>
                                    </template>

                                    <template v-slot:item.createdAt="{ item }">
                                        {{ item.createdAt ? $moment(item.createdAt).format('DD/MM/YYYY') : ''
                                        }}
                                    </template>

                                    <template v-slot:item.actions="{ item }">
                                        <div>
                                            <v-btn small plain
                                                :to="localePath(`/dashboard/process/requisition/finish/show/${item.id}`)">
                                                {{ $t('view') }}
                                            </v-btn>
                                        </div>
                                    </template>
                                </v-data-table>
                            </v-tab-item>
                        </can>
                        <can I="process_requisition_canceled_view" a="process_requisition_canceled_view">
                            <v-tab-item value="cancel">
                                <v-data-table :loading="cancelLoading" :items="cancelData" :headers="cancelHeaders"
                                    :search="cancelSearch">
                                    <template v-slot:top>
                                        <v-toolbar dense color="transparent" flat>
                                            <v-spacer></v-spacer>

                                            <v-text-field v-model="cancelSearch" hide-details dense outlined
                                                placeholder="Buscador" class="shrink"></v-text-field>
                                        </v-toolbar>
                                    </template>

                                    <template v-slot:item.createdAt="{ item }">
                                        {{ item.createdAt ? $moment(item.createdAt).format('DD/MM/YYYY') : ''
                                        }}
                                    </template>

                                    <template v-slot:item.actions="{ item }">
                                        <div>
                                            <v-btn small plain
                                                :to="localePath(`/dashboard/process/requisition/cancel/show/${item.id}`)">
                                                {{ $t('view') }}
                                            </v-btn>
                                        </div>
                                    </template>
                                </v-data-table>
                            </v-tab-item>
                        </can>
                    </v-tabs-items>
                </template>
            </app-container>
        </can>

        <can not I="process_requisition" a="process_requisition">
            <app-without-permission></app-without-permission>
        </can>
    </div>
</template>

<script>
import processServices from "@/services/process";

export default {
    name: 'ProcessRequisitionIndexPage',
    layout: 'admin',
    data() {
        return {
            title: this.$t('admin.process.requisition.title'),
            routes: [
                {
                    text: this.$t('admin.home.title'),
                    disabled: false,
                    href: this.localePath("/dashboard/home"),
                },
                {
                    text: this.$t('admin.process.requisition.title'),
                    disabled: true,
                    href: this.localePath("/dashboard/process/requisition"),
                },
            ],

            myRequisitionLoading: false,
            myRequisitionSearch: null,
            myRequisitionData: [],
            myRequisitionHeaders: [
                {
                    text: this.$t('admin.process.requisition.property.id'),
                    align: 'start',
                    sortable: true,
                    value: 'id',
                },
                {
                    text: this.$t('admin.process.requisition.property.budgetitem'),
                    sortable: true,
                    value: 'budgetItem',
                },
                {
                    text: this.$t('admin.process.requisition.property.department'),
                    sortable: true,
                    value: 'department',
                },
                {
                    text: this.$t('admin.process.requisition.property.statusdescription'),
                    sortable: true,
                    value: 'statusDescription',
                },
                {
                    text: this.$t('createdat'),
                    sortable: true,
                    value: 'createdAt',
                },
                {
                    text: this.$t('actions'),
                    sortable: true,
                    value: 'actions',
                },
            ],

            pendingLoading: false,
            pendingSearch: null,
            pendingData: [],
            pendingHeaders: [
                {
                    text: this.$t('admin.process.requisition.property.id'),
                    align: 'start',
                    sortable: true,
                    value: 'id',
                },
                {
                    text: this.$t('admin.process.requisition.property.budgetitem'),
                    sortable: true,
                    value: 'budgetItem',
                },
                {
                    text: this.$t('admin.process.requisition.property.department'),
                    sortable: true,
                    value: 'department',
                },
                {
                    text: this.$t('admin.process.requisition.property.user'),
                    sortable: true,
                    value: 'user',
                },
                {
                    text: this.$t('createdat'),
                    sortable: true,
                    value: 'createdAt',
                },
                {
                    text: this.$t('actions'),
                    sortable: true,
                    value: 'actions',
                },
            ],

            acceptedLoading: false,
            acceptedSearch: null,
            acceptedData: [],
            acceptedHeaders: [
                {
                    text: this.$t('admin.process.requisition.property.id'),
                    align: 'start',
                    sortable: true,
                    value: 'id',
                },
                {
                    text: this.$t('admin.process.requisition.property.budgetitem'),
                    sortable: true,
                    value: 'budgetItem',
                },
                {
                    text: this.$t('admin.process.requisition.property.department'),
                    sortable: true,
                    value: 'department',
                },
                {
                    text: this.$t('admin.process.requisition.property.user'),
                    sortable: true,
                    value: 'user',
                },
                {
                    text: this.$t('createdat'),
                    sortable: true,
                    value: 'createdAt',
                },
                {
                    text: this.$t('actions'),
                    sortable: true,
                    value: 'actions',
                },
            ],

            processLoading: false,
            processSearch: null,
            processData: [],
            processHeaders: [
                {
                    text: this.$t('admin.process.requisition.property.id'),
                    align: 'start',
                    sortable: true,
                    value: 'id',
                },
                {
                    text: this.$t('admin.process.requisition.property.budgetitem'),
                    sortable: true,
                    value: 'budgetItem',
                },
                {
                    text: this.$t('admin.process.requisition.property.department'),
                    sortable: true,
                    value: 'department',
                },
                {
                    text: this.$t('admin.process.requisition.property.user'),
                    sortable: true,
                    value: 'user',
                },
                {
                    text: this.$t('createdat'),
                    sortable: true,
                    value: 'createdAt',
                },
                {
                    text: this.$t('actions'),
                    sortable: true,
                    value: 'actions',
                },
            ],

            declinedLoading: false,
            declinedSearch: null,
            declinedData: [],
            declinedHeaders: [
                {
                    text: this.$t('admin.process.requisition.property.id'),
                    align: 'start',
                    sortable: true,
                    value: 'id',
                },
                {
                    text: this.$t('admin.process.requisition.property.budgetitem'),
                    sortable: true,
                    value: 'budgetItem',
                },
                {
                    text: this.$t('admin.process.requisition.property.department'),
                    sortable: true,
                    value: 'department',
                },
                {
                    text: this.$t('admin.process.requisition.property.user'),
                    sortable: true,
                    value: 'user',
                },
                {
                    text: this.$t('createdat'),
                    sortable: true,
                    value: 'createdAt',
                },
                {
                    text: this.$t('actions'),
                    sortable: true,
                    value: 'actions',
                },
            ],

            finishLoading: false,
            finishSearch: null,
            finishData: [],
            finishHeaders: [
                {
                    text: this.$t('admin.process.requisition.property.id'),
                    align: 'start',
                    sortable: true,
                    value: 'id',
                },
                {
                    text: this.$t('admin.process.requisition.property.budgetitem'),
                    sortable: true,
                    value: 'budgetItem',
                },
                {
                    text: this.$t('admin.process.requisition.property.department'),
                    sortable: true,
                    value: 'department',
                },
                {
                    text: this.$t('admin.process.requisition.property.user'),
                    sortable: true,
                    value: 'user',
                },
                {
                    text: this.$t('createdat'),
                    sortable: true,
                    value: 'createdAt',
                },
                {
                    text: this.$t('actions'),
                    sortable: true,
                    value: 'actions',
                },
            ],

            cancelLoading: false,
            cancelSearch: null,
            cancelData: [],
            cancelHeaders: [
                {
                    text: this.$t('admin.process.requisition.property.id'),
                    align: 'start',
                    sortable: true,
                    value: 'id',
                },
                {
                    text: this.$t('admin.process.requisition.property.budgetitem'),
                    sortable: true,
                    value: 'budgetItem',
                },
                {
                    text: this.$t('admin.process.requisition.property.department'),
                    sortable: true,
                    value: 'department',
                },
                {
                    text: this.$t('admin.process.requisition.property.user'),
                    sortable: true,
                    value: 'user',
                },
                {
                    text: this.$t('createdat'),
                    sortable: true,
                    value: 'createdAt',
                },
                {
                    text: this.$t('actions'),
                    sortable: true,
                    value: 'actions',
                },
            ],

            tab: null,
        }
    },
    mounted() {
        this.getData();
    },
    methods: {
        getData() {
            this.getMyRequests();
            this.getPendings();
            this.getAccepted();
            this.getProcess();
            this.getDeclined();
        },
        async getMyRequests() {
            this.myRequisitionLoading = true;
            this.myRequisitionData = [];

            this.$axios.get(processServices.requisition.getMyRequests)
                .then((response) => {
                    this.myRequisitionData = response.data;
                })
                .catch((error) => {
                    this.$awn.alert(error)
                })
                .finally(() => this.myRequisitionLoading = false);
        },
        async getPendings() {
            this.pendingLoading = true;
            this.pendingData = [];

            this.$axios.get(processServices.requisition.getPendings)
                .then((response) => {
                    this.pendingData = response.data;
                })
                .catch((error) => {
                    this.$awn.alert(error)
                })
                .finally(() => this.pendingLoading = false);
        },
        async getDeclined() {
            this.declinedLoading = true;
            this.declinedData = [];

            this.$axios.get(processServices.requisition.getDeclined)
                .then((response) => {
                    this.declinedData = response.data;
                })
                .catch((error) => {
                    this.$awn.alert(error)
                })
                .finally(() => this.declinedLoading = false);
        },
        async getAccepted() {
            this.acceptedLoading = true;
            this.acceptedData = [];

            this.$axios.get(processServices.requisition.getAccepted)
                .then((response) => {
                    this.acceptedData = response.data;
                })
                .catch((error) => {
                    this.$awn.alert(error)
                })
                .finally(() => this.acceptedLoading = false);
        },
        async getProcess() {
            this.processLoading = true;
            this.processData = [];

            this.$axios.get(processServices.requisition.getProcess)
                .then((response) => {
                    this.processData = response.data;
                })
                .catch((error) => {
                    this.$awn.alert(error)
                })
                .finally(() => this.processLoading = false);
        },
    },
    computed: {
    },
    head() {
        return {
            title: this.title
        }
    }
}
</script>