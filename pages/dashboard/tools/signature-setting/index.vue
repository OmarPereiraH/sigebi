<template>
    <div>
        <app-route :title="title" :routes="routes">
        </app-route>

        <can I="settings_signature" a="settings_signature">
            <app-container customClass="pa-0">
                <template v-slot:actions>
                    <v-spacer></v-spacer>

                    <v-btn small outlined class="mr-2" @click="getSignatureSettingData()">
                        <v-icon>
                            mdi-refresh
                        </v-icon>
                    </v-btn>

                    <can I="settings_signature_add" a="settings_signature_add">
                        <v-btn small class="mr-2" color="primary"
                            :to="localePath(`/dashboard/tools/signature-settings/new`)">
                            <v-icon>mdi-plus</v-icon>
                            {{ $t('add') }}
                        </v-btn>
                    </can>
                </template>

                <template v-slot:content>
                    <v-data-table :headers="signatureSettingHeaders" :items="signatureSettingData"
                        :search="signatureSettingSearch" :loading="signatureSettingLoading" :items-per-page="-1"
                        hide-default-footer>
                        <template v-slot:top>
                            <v-toolbar flat>
                                <v-spacer></v-spacer>
                                <v-text-field v-model="signatureSettingSearch" outlined dense append-icon="mdi-magnify"
                                    class="shrink" :label="$t('search')" hide-details>
                                </v-text-field>
                            </v-toolbar>
                        </template>

                        <template v-slot:item.actions="{ item }">
                            <can I="settings_signature_view" a="settings_signature_view">
                                <v-btn small icon
                                    :to="localePath(`/dashboard/tools/signature-settings/view/${item.id}`)">
                                    <v-icon>mdi-eye</v-icon>
                                </v-btn>
                            </can>

                            <can I="settings_signature_edit" a="settings_signature_edit">
                                <v-btn small icon
                                    :to="localePath(`/dashboard/tools/signature-settings/edit/${item.id}`)">
                                    <v-icon>mdi-pencil</v-icon>
                                </v-btn>
                            </can>
                        </template>
                    </v-data-table>
                </template>
            </app-container>
        </can>

        <can not I="settings_signature" a="settings_signature">
            <app-without-permission></app-without-permission>
        </can>
    </div>
</template>

<script>
import toolServices from "@/services/tools";

export default {
    layout: "admin",
    data() {
        return {
            title: this.$t('admin.tools.signaturesettings.title'),
            routes: [
                {
                    text: this.$t('admin.home.title'),
                    disabled: false,
                    href: this.localePath("/dashboard/home"),
                },
                {
                    text: this.$t('admin.tools.signaturesettings.title'),
                    disabled: true,
                    href: this.localePath("/dashboard/tools/upload-material"),
                },
            ],
            // 
            signatureSettingData: [],
            signatureSettingLoading: false,
            signatureSettingSearch: null,
            signatureSettingHeaders: [
                {
                    text: this.$t("admin.tools.signaturesettings.property.userid"),
                    value: "userId",
                },
                {
                    text: this.$t("admin.tools.signaturesettings.property.role"),
                    value: "roleText",
                },
                {
                    text: this.$t("actions"),
                    value: "actions",
                },
            ],
        }
    },
    mounted() {
        this.getSignatureSettingData();
    },
    methods: {
        getSignatureSettingData() {
            let url = toolServices.signatureSettings.getList;
            this.signatureSettingLoading = true;

            this.$axios.get(url)
                .then((response) => {
                    this.signatureSettingData = response.data;
                })
                .catch((error) => {
                    this.$awn.alert(error)
                })
                .finally(() => this.signatureSettingLoading = false);
        }
    }
}
</script>

<style></style>