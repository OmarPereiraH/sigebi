<template>
    <div>
        <app-route :title="title" :routes="routes">
        </app-route>

        <can I="catalogs_supplier_edit" a="catalogs_supplier_edit">
            <app-container>
                <template v-slot:actions>
                    <v-spacer></v-spacer>

                    <v-btn small plain class="mr-2" @click=closeForm()>Cerrar</v-btn>
                    <v-btn v-if="supplierData.id > 0" small class="mr-2" color="primary" @click="saveForm()">Guardar</v-btn>
                    <v-btn v-if="supplierData.id > 0" small color="secondary" @click="saveForm(true)">Guardar y seguir editando</v-btn>
                </template>

                <template v-slot:content>
                    <v-form>
                        <v-row dense>
                            <v-col cols="12">
                                <v-text-field v-model="supplierData.rfc" label="RFC" outlined filled dense counter="20"
                                    :error-messages="supplierDataNameErrors"
                                    @input="supplierData.rfc = supplierData.rfc.toUpperCase(); $v.supplierData.rfc.$touch()"
                                    @blur="$v.supplierData.rfc.$touch()">
                                </v-text-field>
                            </v-col>
                            <v-col cols="12">
                                <v-text-field v-model="supplierData.companyName" label="Razón social" outlined filled
                                    dense counter="100" :error-messages="supplierDataContactNameErrors"
                                    @input="supplierData.companyName = supplierData.companyName.toUpperCase(); $v.supplierData.companyName.$touch()"
                                    @blur="$v.supplierData.companyName.$touch()">

                                </v-text-field>
                            </v-col>
                            <v-col cols="12" md="6">
                                <v-text-field v-model="supplierData.phone" label="Telefono" outlined filled dense
                                    counter="100" :error-messages="supplierDataContactPhoneErrors"
                                    @input="$v.supplierData.phone.$touch()" @blur="$v.supplierData.phone.$touch()">
                                </v-text-field>
                            </v-col>
                            <v-col cols="12" md="6">
                                <v-text-field v-model="supplierData.email" label="Email" outlined filled dense
                                    counter="50" :error-messages="supplierDataContactEmailErrors"
                                    @input="$v.supplierData.email.$touch()" @blur="$v.supplierData.email.$touch()">

                                </v-text-field>
                            </v-col>
                            <v-col cols="12" md="6">
                                <v-text-field v-model="supplierData.webPage" label="Pagina Web" outlined filled dense
                                    counter="50" :error-messages="supplierDataWebPageErrors"
                                    @input="$v.supplierData.webPage.$touch()" @blur="$v.supplierData.webPage.$touch()">

                                </v-text-field>
                            </v-col>
                            <v-col cols="12" md="6">
                                <v-text-field v-model="supplierData.zipCode" label="Codigo Postal" outlined filled dense
                                    counter="50" type="number" @keypress="$intFormat()"
                                    :error-messages="supplierDataZipCodeErrors"
                                    @input="$v.supplierData.zipCode.$touch()" @blur="$v.supplierData.zipCode.$touch()">

                                </v-text-field>
                            </v-col>

                            <v-col cols="12">
                                <v-textarea v-model="supplierData.address" label="Dirección" outlined filled dense
                                    no-resize counter="500" :error-messages="supplierDataAddressErrors"
                                    @input="$v.supplierData.address.$touch()" @blur="$v.supplierData.address.$touch()">
                                </v-textarea>
                            </v-col>
                        </v-row>
                    </v-form>
                </template>
            </app-container>
        </can>

        <can not I="catalogs_supplier_edit" a="catalogs_supplier_edit">
            <app-without-permission></app-without-permission>
        </can>
    </div>
</template>

<script>
import { validationMixin } from "vuelidate";
import { required, email, minLength, maxLength } from "vuelidate/lib/validators";
import catalogServices from "@/services/catalogs";

export default {
    name: 'CatalogSupplierEditPage',
    layout: 'admin',
    mixins: [validationMixin],
    validations: {
        supplierData: {
            rfc: { required },
            companyName: { required },
            phone: { required },
            email: { required, email },
            webPage: { required },
            zipCode: { required },
            address: { required },
        },
    },
    data() {
        return {
            title: this.$t('admin.catalogs.supplier.edit.title'),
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
                    text: this.$t('admin.catalogs.supplier.edit.title'),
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
                    this.$awn.alert(error);
                })
                .finally(() => this.supplierLoading = false);
        },
        saveForm(isRestart = false) {
            this.$v.supplierData.$touch();

            if (!this.$v.supplierData.$invalid) {
                let url = catalogServices.supplier.updatedItem(this.supplierId);

                this.$awn.asyncBlock(
                    this.$axios.post(url, this.supplierData),
                    res => {
                        this.$awn.success("cool")

                        if (isRestart) {
                            this.$v.supplierData.$reset();
                            this.getData();
                        } else {
                            this.closeForm();
                        }
                    },
                    error => this.$awn.alert(error)
                )
            }
        },
        closeForm() {
            this.$router.push(this.localePath("/dashboard/catalogs/supplier"));
        },
    },
    computed: {
        supplierDataNameErrors() {
            const errors = [];
            if (!this.$v.supplierData.rfc.$dirty) return errors;

            !this.$v.supplierData.rfc.required && errors.push("rfc es requerido");

            return errors;
        },
        supplierDataContactNameErrors() {
            const errors = [];
            if (!this.$v.supplierData.companyName.$dirty) return errors;

            !this.$v.supplierData.companyName.required && errors.push("companyName es requerido");

            return errors;
        },
        supplierDataContactEmailErrors() {
            const errors = [];
            if (!this.$v.supplierData.email.$dirty) return errors;

            !this.$v.supplierData.email.required && errors.push("email es requerido");
            !this.$v.supplierData.email.email && errors.push("Debe ser válido el email");

            return errors;
        },
        supplierDataContactPhoneErrors() {
            const errors = [];
            if (!this.$v.supplierData.phone.$dirty) return errors;

            !this.$v.supplierData.phone.required && errors.push("phone es requerido");

            return errors;
        },
        supplierDataWebPageErrors() {
            const errors = [];
            if (!this.$v.supplierData.webPage.$dirty) return errors;

            !this.$v.supplierData.webPage.required && errors.push("webPage es requerido");

            return errors;
        },
        supplierDataAddressErrors() {
            const errors = [];
            if (!this.$v.supplierData.address.$dirty) return errors;

            !this.$v.supplierData.address.required && errors.push("address es requerido");

            return errors;
        },
        supplierDataZipCodeErrors() {
            const errors = [];
            if (!this.$v.supplierData.zipCode.$dirty) return errors;

            !this.$v.supplierData.zipCode.required && errors.push("zipCode es requerido");

            return errors;
        },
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