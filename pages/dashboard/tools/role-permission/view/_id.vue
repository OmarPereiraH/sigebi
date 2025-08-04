<template>
    <div>
        <app-route :title="title" :routes="routes">
        </app-route>

        <can I="settings_role_permission_view" a="settings_role_permission_view">
            <app-container>
                <template v-slot:actions>
                    <v-spacer></v-spacer>

                    <v-btn small plain class="mr-2" @click=closeForm()>Cerrar</v-btn>
                </template>

                <template v-slot:content>
                    <v-row dense>
                        <v-col cols="12">
                            <v-text-field v-model="rolData.name" dense disabled outlined label="Nombre"></v-text-field>
                        </v-col>

                        <v-col cols="12">
                            Permisos disponibles
                            <v-treeview v-model="rolData.permissions" selectable disabled :items="permissionsData"></v-treeview>
                        </v-col>
                    </v-row>
                </template>
            </app-container>
        </can>

        <can not I="settings_role_permission_view" a="settings_role_permission_view">
            <app-without-permission></app-without-permission>
        </can>
    </div>
</template>

<script>
import toolServices from "@/services/tools";

export default {
    name: 'CatalogSupplierNewPage',
    layout: 'admin',

    data() {
        return {
            title: this.$t('admin.tools.rolepermission.view.title'),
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
                    text: this.$t('admin.tools.rolepermission.view.title'),
                    disabled: true,
                    href: this.localePath("/dashboard/tools/role-permission/edit/"),
                },
            ],

            roleId: this.$route.params.id || 0,
            rolData: {
                id: null,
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

                    this.getData();
                })
                .catch(error => {
                    this.$awn.alert(error);
                })
                .finally(() => this.permissionsLoading = false);
        },
        getData() {
            const url = toolServices.role.getItem(this.roleId);

            this.$axios.get(url)
                .then(response => {
                    this.rolData = response.data;
                })
                .catch(error => {
                    this.errorLoading = true;
                    this.errorText = 'Ocurrió un error al guardar los datos';
                });
        },
        closeForm() {
            this.$router.push(this.localePath("/dashboard/tools/role-permission"));
        },
    },
    head() {
        return {
            title: this.title
        }
    }
}
</script>