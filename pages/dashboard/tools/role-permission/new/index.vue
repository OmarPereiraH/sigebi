<template>
    <div>
        <app-route :title="title" :routes="routes">
        </app-route>

        <can I="settings_role_permission_add" a="settings_role_permission_add">
            <app-container>
                <template v-slot:actions>
                    <v-spacer></v-spacer>

                    <v-btn small plain class="mr-2" @click=closeForm()>Cerrar</v-btn>
                    <v-btn small class="mr-2" color="primary" @click="saveForm()">Guardar</v-btn>
                    <v-btn small color="secondary" @click="saveForm(true)">Guardar y agregar otro</v-btn>
                </template>

                <template v-slot:content>
                    <v-row dense>
                        <v-col cols="12">
                            <v-text-field v-model="rolData.name" dense outlined label="Nombre"></v-text-field>
                        </v-col>

                        <v-col cols="12">
                            Permisos disponibles
                            <v-treeview v-model="rolData.permissions" selectable :items="permissionsData"></v-treeview>
                        </v-col>
                    </v-row>
                </template>
            </app-container>
        </can>

        <can not I="settings_role_permission_add" a="settings_role_permission_add">
            <app-without-permission></app-without-permission>
        </can>
    </div>
</template>

<script>
import { validationMixin } from "vuelidate";
import { required, email, minLength, maxLength } from "vuelidate/lib/validators";
import toolServices from "@/services/tools";

export default {
    name: 'CatalogSupplierNewPage',
    layout: 'admin',
    mixins: [validationMixin],
    validations: {
        rolData: {
            name: { required },
        },
    },
    data() {
        return {
            title: this.$t('admin.tools.rolepermission.new.title'),
            routes: [
                {
                    text: this.$t('admin.home.title'),
                    disabled: false,
                    href: this.localePath("/dashboard/home"),
                },
                {
                    text: this.$t('admin.tools.rolepermission.title'),
                    disabled: false,
                    href: this.localePath("/dashboard/tools/role-permission"),
                },
                {
                    text: this.$t('admin.tools.rolepermission.new.title'),
                    disabled: true,
                    href: this.localePath("/dashboard/tools/role-permission/new"),
                },
            ],

            rolData: {
                name: null,
                permissions: []
            },
            rolDefaultData: {
                name: null,
                permissions: []
            },

            permissionsData: [],
            permissionsLoading: false,
        }
    },
    mounted() {
        this.getDataPermissions();
    },
    methods: {
        getDataPermissions() {
            let url = toolServices.permission.getList;
            this.permissionsLoading = true;

            this.$axios.get(url)
                .then(response => {
                    this.permissionsData = response.data;
                })
                .catch(error => {
                    this.$awn.alert(error);
                })
                .finally(() => this.permissionsLoading = false);
        },
        saveForm(isRestart = false) {
            this.$v.rolData.$touch();

            if (!this.$v.rolData.$invalid) {
                let url = toolServices.role.createItem;

                this.$awn.asyncBlock(
                    this.$axios.post(url, this.rolData),
                    res => {
                        this.$awn.success("cool")

                        if (isRestart) {
                            this.$v.rolData.$reset();
                            this.rolData = { ...this.rolDefaultData };
                        } else {
                            this.closeForm();
                        }
                    },
                    error => this.$awn.alert(error)
                )
            }
        },
        closeForm() {
            this.$router.push(this.localePath("/dashboard/tools/role-permission"));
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