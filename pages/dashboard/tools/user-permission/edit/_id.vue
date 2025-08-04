<template>
    <div>
        <app-route :title="title" :routes="routes">
        </app-route>

        <can I="settings_user_permission_edit" a="settings_user_permission_edit">
            <app-container>
                <template v-slot:actions>
                    <v-spacer></v-spacer>

                    <v-btn small plain class="mr-2" @click=closeForm()>Cerrar</v-btn>
                    <v-btn small class="mr-2" color="primary" @click="saveForm()">Guardar</v-btn>
                    <v-btn small color="secondary" @click="saveForm(true)">Guardar y seguir editando</v-btn>
                </template>

                <template v-slot:content>
                    <v-row dense>
                        <v-col cols="12" md="6">
                            <v-text-field v-model="userData.name" dense outlined label="Nombre" disabled></v-text-field>
                        </v-col>

                        <v-col cols="12" md="6">
                            <v-text-field v-model="userData.email" dense outlined label="Correo"
                                disabled></v-text-field>
                        </v-col>

                        <v-col cols="12">
                            <v-select v-model="userPermissionData.roles" :items="rolesData" dense outlined label="Roles"
                                item-value="id" item-text="name" :menu-props="{ bottom: true, offsetY: true }" multiple>
                            </v-select>
                        </v-col>

                        <v-col cols="12">
                            Permisos disponibles
                            <v-treeview v-model="userPermissionData.permissions" selectable
                                :items="permissionsData"></v-treeview>
                        </v-col>
                    </v-row>
                </template>
            </app-container>
        </can>

        <can not I="settings_user_permission_edit" a="settings_user_permission_edit">
            <app-without-permission></app-without-permission>
        </can>
    </div>
</template>

<script>
import { validationMixin } from "vuelidate";
import { required, email, minLength, maxLength } from "vuelidate/lib/validators";
import toolServices from "@/services/tools";
import catalogServices from "@/services/catalogs";

export default {
    name: 'CatalogSupplierNewPage',
    layout: 'admin',
    mixins: [validationMixin],
    validations: {
        userPermissionData: {
            email: { required },
        },
    },
    data() {
        return {
            title: this.$t('admin.tools.userpermission.edit.title'),
            routes: [
                {
                    text: this.$t('admin.home.title'),
                    disabled: false,
                    href: this.localePath("/dashboard/home"),
                },
                {
                    text: this.$t('admin.tools.userpermission.title'),
                    disabled: false,
                    href: this.localePath("/dashboard/tools/user-permission"),
                },
                {
                    text: this.$t('admin.tools.userpermission.edit.title'),
                    disabled: true,
                    href: this.localePath("/dashboard/tools/user-permission/edit"),
                },
            ],

            userEmail: this.$route.params.id || 0,
            userPermissionData: {
                email: null,
                roles: [],
                permissions: []
            },

            permissionsData: [],
            permissionsLoading: false,

            rolesData: [],
            rolesLoading: false,

            userData: {
                id: null,
                employeeNumber: null,
                name: null,
                email: null,
            },
            userLoading: false,
        }
    },
    mounted() {
        this.getDataRoles();
        this.getDataPermissions();
    },
    methods: {
        async getDataPermissions() {
            let url = toolServices.permission.getList;
            this.permissionsLoading = true;

            this.$axios.get(url)
                .then(response => {
                    this.permissionsData = response.data;

                    this.getDataUser();
                })
                .catch(error => {
                    this.$awn.alert(error);
                })
                .finally(() => this.permissionsLoading = false);
        },
        async getDataRoles() {
            let url = toolServices.role.getAvailable;
            this.rolesLoading = true;

            this.$axios.get(url)
                .then(response => {
                    this.rolesData = response.data;
                })
                .catch(error => {
                    this.$awn.alert(error);
                })
                .finally(() => this.rolesLoading = false);
        },
        async getDataUser() {
            let url = catalogServices.user.getItem(this.userEmail);
            this.userLoading = true;

            this.$axios.get(url)
                .then(response => {
                    let { data } = response;

                    this.userData.id = data.usua_Id;
                    this.userData.employeeNumber = data.usua_IdEmpleado;
                    this.userData.name = `${data.usua_Nombre} ${data.usua_APaterno} ${data.usua_AMaterno}`;
                    this.userData.email = data.usua_Mail;

                    this.userPermissionData.email = this.userData.email;
                    this.getData();
                })
                .catch(error => {
                    this.$awn.alert(error);
                })
                .finally(() => this.userLoading = false);
        },
        getData() {
            const url = toolServices.user.getItem(this.userEmail);

            this.$axios.get(url)
                .then(response => {
                    this.userPermissionData.roles = response.data.roles;
                    this.userPermissionData.permissions = response.data.permissions;
                })
                .catch(error => {
                    this.errorLoading = true;
                    this.errorText = 'Ocurrió un error al guardar los datos';
                });
        },
        // 
        saveForm(isRestart = false) {
            this.$v.userPermissionData.$touch();

            if (!this.$v.userPermissionData.$invalid) {
                let url = toolServices.user.updatedItem(this.userEmail);

                this.$awn.asyncBlock(
                    this.$axios.post(url, this.userPermissionData),
                    res => {
                        this.$awn.success("cool")

                        if (isRestart) {
                            this.$v.userPermissionData.$reset();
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
            this.$router.push(this.localePath("/dashboard/tools/user-permission"));
        },
    },
    head() {
        return {
            title: this.title
        }
    }
}
</script>