<template>
    <div>
        <app-route :title="title" :routes="routes">
        </app-route>

        <can I="process_requisition_pending_view" a="process_requisition_pending_view">
            <app-container>
                <template v-slot:actions>
                    <v-spacer></v-spacer>

                    <v-btn small plain class="mr-2" @click=closeForm()>Cerrar</v-btn>
                    <v-btn v-if="requisitionData.id != null" small outlined class="mr-2" :disabled="step == 1"
                        @click="step -= 1">Anterior</v-btn>
                    <v-btn v-if="requisitionData.id != null" small outlined :disabled="step == 2"
                        @click="nextStep()">Siguiente</v-btn>
                </template>

                <template v-slot:content>
                    <div v-if="requisitionLoading">
                        <v-skeleton-loader class="mx-auto" max-width="100%"
                            type="image, table-tbody"></v-skeleton-loader>
                    </div>

                    <div v-else>
                        <div v-if="requisitionData.id == null">
                            <v-alert type="error" border="left" prominent>No disponible</v-alert>
                        </div>

                        <div v-else>
                            <v-stepper v-model="step" flat>
                                <v-stepper-header class="elevation-1">
                                    <v-stepper-step :complete="step > 1" step="1">
                                        Historial
                                        <small>Revisa los comentarios realizados.</small>
                                    </v-stepper-step>

                                    <v-divider></v-divider>

                                    <v-stepper-step :complete="step > 2" step="2">
                                        Solicitud
                                        <small>Ve los datos de la solicitud.</small>
                                    </v-stepper-step>
                                </v-stepper-header>

                                <v-stepper-items>
                                    <v-stepper-content step="1">
                                        <v-timeline align-top :dense="$vuetify.breakpoint.smAndDown">
                                            <v-timeline-item v-for="(item, i) in requisitionData.statusLogs" :key="i"
                                                :color="item.statusColor" fill-dot>
                                                <v-card :color="item.statusColor" dark>
                                                    <v-card-title>
                                                        {{ item.user }}
                                                    </v-card-title>

                                                    <v-card-subtitle>
                                                        {{ item.createdAt }}
                                                    </v-card-subtitle>

                                                    <v-card-text>
                                                        {{ item.comment }}
                                                    </v-card-text>
                                                </v-card>
                                            </v-timeline-item>
                                        </v-timeline>
                                    </v-stepper-content>

                                    <v-stepper-content step="2">
                                        <v-row class="pa-2">
                                            <v-col cols="12" md="8">
                                                <v-row dense class="pt-2">
                                                    <v-col cols="12" md="6">
                                                        <v-select :items="budgetItemsData"
                                                            v-model="requisitionData.budgetItemId" item-value="id"
                                                            item-text="name" label="Partida presupuestal" outlined dense
                                                            disabled>

                                                            <template v-slot:selection="data">
                                                                {{ `${data.item.name} (${data.item.code})` }}
                                                            </template>
                                                        </v-select>
                                                    </v-col>

                                                    <v-col cols="12" md="6">
                                                        <v-select :items="departmentsData"
                                                            v-model="requisitionData.departmentId" item-value="id"
                                                            item-text="name" label="Departamento" outlined dense
                                                            disabled>
                                                        </v-select>
                                                    </v-col>
                                                </v-row>

                                                <p>
                                                    Materiales
                                                </p>

                                                <v-simple-table dense>
                                                    <template v-slot:default>
                                                        <thead>
                                                            <tr>
                                                                <th width="80%">Material</th>
                                                                <th width="20%">Cantidad</th>
                                                            </tr>
                                                        </thead>

                                                        <tbody>
                                                            <tr v-for="(item, index) in requisitionData.items"
                                                                :key="index">
                                                                <td>
                                                                    {{ item.itemName }}
                                                                </td>
                                                                <td>
                                                                    {{ item.amount }}
                                                                </td>
                                                            </tr>
                                                        </tbody>
                                                    </template>
                                                </v-simple-table>

                                                <br>

                                                <p>
                                                    Distribución
                                                </p>

                                                <v-simple-table dense>
                                                    <template v-slot:default>
                                                        <thead>
                                                            <tr>
                                                                <th>Partida</th>
                                                                <th>Material</th>
                                                                <th>Lugar</th>
                                                                <th>Nombre de contacto</th>
                                                                <th>Domicilio</th>
                                                                <th>Telefono</th>
                                                                <th>Municipio</th>
                                                                <th>Unidad administrativa</th>
                                                                <th>Cantidad por unidad administrativa</th>

                                                                <th>Plantel o centro educativo</th>
                                                                <th>Taller de capacitación</th>
                                                                <th>Nombre del responsable del bien</th>
                                                                <th>No. de pedido</th>
                                                            </tr>
                                                        </thead>

                                                        <tbody>
                                                            <tr v-for="(item, index) in requisitionData.distribution"
                                                                :key="index">
                                                                <td>{{ item.departure }}</td>
                                                                <td>{{ item.itemName }}</td>
                                                                <td>{{ item.place }}</td>
                                                                <td>{{ item.contactName }}</td>
                                                                <td>{{ item.contactAddress }}</td>
                                                                <td>{{ item.contactPhone }}</td>
                                                                <td>{{ item.municipality }}</td>
                                                                <td>{{ item.administrativeUnit }}</td>
                                                                <td>{{ item.amountForAdministrativeUnit }}</td>

                                                                <td>{{ item.center }}</td>
                                                                <td>{{ item.workshop }}</td>
                                                                <td>{{ item.responsible }}</td>
                                                                <td>{{ item.order }}</td>
                                                            </tr>
                                                        </tbody>
                                                    </template>
                                                </v-simple-table>
                                            </v-col>

                                            <v-col cols="12" md="4">
                                                <v-card outlined height="100%">
                                                    <v-card-title>
                                                        Archivos
                                                    </v-card-title>

                                                    <v-card-text>
                                                        <ul class="no-bullets">
                                                            <li v-for="file in requisitionData.files" :key="file.id">
                                                                {{ file.name }}

                                                                -

                                                                <button @click="downloadFile(file.id, file.password)"
                                                                    style="color: blue">Descargar</button>
                                                            </li>
                                                        </ul>
                                                    </v-card-text>
                                                </v-card>
                                            </v-col>
                                        </v-row>
                                    </v-stepper-content>
                                </v-stepper-items>
                            </v-stepper>
                        </div>
                    </div>
                </template>
            </app-container>
        </can>

        <can not I="process_requisition_pending_view" a="process_requisition_pending_view">
            <app-without-permission></app-without-permission>
        </can>
    </div>
</template>

<script>
import processServices from "@/services/process";
import catalogServices from "@/services/catalogs";

export default {
    name: 'ProcessRequisitionNewPage',
    layout: 'admin',
    data() {
        return {
            title: this.$t('admin.process.requisition.pending.show.title'),
            routes: [
                {
                    text: this.$t('admin.home.title'),
                    disabled: false,
                    href: this.localePath("/dashboard/home"),
                },
                {
                    text: this.$t('admin.process.requisition.title'),
                    disabled: false,
                    href: this.localePath("/dashboard/process/requisition#pendings"),
                },
                {
                    text: this.$t('admin.process.requisition.pending.show.title'),
                    disabled: true,
                    href: this.localePath("/dashboard/process/requisition/new"),
                },
            ],

            budgetItemsData: [],
            budgetItemsLoading: false,

            departmentsData: [],
            departmentsLoading: false,

            itemsHeaders: [
                {
                    text: 'Producto/Servicio',
                    align: 'start',
                    sortable: true,
                    value: 'item',
                },
                {
                    text: 'Cantidad',
                    align: 'center',
                    sortable: true,
                    value: 'amount',
                },
                {
                    text: 'Valor unitario',
                    align: 'center',
                    sortable: true,
                    value: 'unitValue',
                },
                {
                    text: 'Total',
                    align: 'center',
                    sortable: true,
                    value: 'total',
                },
            ],

            requisitionId: this.$route.params.id || null,
            requisitionLoading: false,
            requisitionData: {
                id: null,
                budgetItemId: null,
                branchId: null,
                userId: null,
                departmentId: null,
                inputs: []
            },

            distributionsHeaders: [
                {
                    text: 'Material',
                    align: 'start',
                    sortable: false,
                    groupable: true,
                    value: 'item',
                },
                {
                    text: 'Cantidad',
                    align: 'center',
                    sortable: false,
                    groupable: false,
                    value: 'amount',
                },
            ],
            distributionExpanded: [],

            step: 1,
        };
    },
    mounted() {
        this.getAvaiblesBudgetItems();
        this.getAvaiblesDepartments();
        this.getPendingsById();
    },
    methods: {
        async getAvaiblesBudgetItems() {
            this.budgetItemsLoading = true;

            this.$axios.get(catalogServices.budgetItem.getList)
                .then((response) => {
                    this.budgetItemsData = response.data;
                })
                .catch((error) => {
                    this.$awn.alert(error)
                })
                .finally(() => this.budgetItemsLoading = false)

        },
        async getAvaiblesDepartments() {
            this.departmentsLoading = true;

            this.$axios.get(catalogServices.division.getList)
                .then((response) => {
                    this.departmentsData = response.data;
                })
                .catch((error) => {
                    this.$awn.alert(error)
                })
                .finally(() => this.departmentsLoading = false)
        },
        async getPendingsById() {
            this.requisitionLoading = true;
            let url = processServices.requisition.getPendingsById(this.requisitionId);

            this.$axios.get(url)
                .then((response) => {
                    this.requisitionData = response.data;
                })
                .catch((error) => {
                    this.$awn.alert(error)
                })
                .finally(() => this.requisitionLoading = false)
        },
        // 
        closeForm() {
            this.$router.push(this.localePath("/dashboard/process/requisition#pendings"));
        },
        nextStep() {
            switch (this.step) {
                case 1:
                    this.step += 1;
                    break;
                case 2:
                    this.step += 1;
                    break;
                default:
                    break;
            }
        },
        // 
        async downloadFile(id, password) {
            let url = processServices.requisition.downloadFile(id, password);

            this.$awn.asyncBlock(
                this.$axios({ method: 'post', url: url, responseType: 'blob' }),
                res => {
                    this.$awn.success("cool")
                    let contentType = res.headers['content-type'] || 'application/octet-stream';
                    let name = `requisition_${this.requisitionId}_${Math.floor(Date.now() / 1000)}`;

                    this.$downloadFile(res.data, name, contentType);
                },
                error => this.$awn.alert(error)
            );
        }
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