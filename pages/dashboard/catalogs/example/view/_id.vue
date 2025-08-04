<template>
    <div>
        <app-route :title="title" :routes="routes">
        </app-route>

        <can I="catalogs_supplier_view" a="catalogs_supplier_view">
            <app-container>
                <template v-slot:actions>
                    <v-spacer></v-spacer>

                    <v-btn small plain class="mr-2" @click=closeForm()>Cerrar</v-btn>
                </template>

                <template v-slot:content>
                    <v-form>
                        <v-row dense>
                            <v-col cols="12">
                                <v-text-field v-model="supplierData.rfc" label="RFC" outlined filled dense counter="20"
                                    disabled>
                                </v-text-field>
                            </v-col>
                            <v-col cols="12">
                                <v-text-field v-model="supplierData.companyName" label="Razón social" outlined filled
                                    dense counter="100" disabled>
                                </v-text-field>
                            </v-col>
                            <v-col cols="12" md="6">
                                <v-text-field v-model="supplierData.phone" label="Telefono" outlined filled dense
                                    counter="100" disabled>
                                </v-text-field>
                            </v-col>
                            <v-col cols="12" md="6">
                                <v-text-field v-model="supplierData.email" label="Email" outlined filled dense
                                    counter="50" disabled>
                                </v-text-field>
                            </v-col>
                            <v-col cols="12" md="6">
                                <v-text-field v-model="supplierData.webPage" label="Pagina Web" outlined filled dense
                                    counter="50" disabled>

                                </v-text-field>
                            </v-col>
                            <v-col cols="12" md="6">
                                <v-text-field v-model="supplierData.zipCode" label="Codigo Postal" outlined filled dense
                                    counter="50" type="number" disabled>

                                </v-text-field>
                            </v-col>

                            <v-col cols="12">
                                <v-textarea v-model="supplierData.address" label="Dirección" outlined filled dense
                                    no-resize counter="500" disabled>

                                </v-textarea>
                            </v-col>
                        </v-row>
                    </v-form>
                </template>
            </app-container>
        </can>

        <can not I="catalogs_supplier_view" a="catalogs_supplier_view">
            <app-without-permission></app-without-permission>
        </can>
    </div>
</template>

<script>
import catalogServices from "@/services/catalogs";

export default {
    name: 'CatalogSupplierEditPage',
    layout: 'admin',
    data() {
        return {
            title: this.$t('admin.catalogs.supplier.view.title'),
            routes: [
                {
                    text: this.$t('admin.home.title'),
                    disabled: false,
                    href: this.localePath("/dashboard/home"),
                },
                {
                    text: this.$t('admin.catalogs.supplier.title'),
                    disabled: false,
                    href: this.localePath("/dashboard/catalogs/supplier"),
                },
                {
                    text: this.$t('admin.catalogs.supplier.view.title'),
                    disabled: true,
                    href: this.localePath("/dashboard/catalogs/supplier/new"),
                },
            ],

            supplierLoading: false,
            supplierData: {
                id: null,
                rfc: null,
                companyName: null,
                phone: null,
                email: null,
                webPage: null,
                address: null,
                zipCode: null,
                image: null
            },
            supplierDefaultData: {
                id: null,
                rfc: null,
                companyName: null,
                phone: null,
                email: null,
                webPage: null,
                address: null,
                zipCode: null,
                image: null
            },
            supplierId: this.$route.params.id || 0,
        }
    },
    mounted() {
        this.getData();
    },
    methods: {
        getData() {
            const url = catalogServices.supplier.getItem(this.supplierId);
            this.supplierLoading = true;

            this.$axios.get(url)
                .then(response => {
                    this.supplierData = response.data;
                })
                .catch(error => {
                    this.errorLoading = true;
                    this.errorText = 'Ocurrió un error al obtener los datos';
                })
                .finally(() => this.supplierLoading = false);
        },
        closeForm() {
            this.$router.push(this.localePath("/dashboard/catalogs/supplier"));
        },
    },
    computed: {
        
    },
    watch: {
    },
    head() {
        return {
            title: this.title
        }
    }
}
</script>