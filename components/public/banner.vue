<template>
    <v-banner>
        <v-row class="align-center">
            <v-col>
                <img class="logo-image" src="@/assets/img/logo-gto-200.png" alt="Logo">
            </v-col>
            <v-col class="text-right">
                <NuxtLink :to="localePath(`/`)">
                    <v-icon color="public_primary" size="30">mdi-home</v-icon>
                </NuxtLink>
            </v-col>
        </v-row>
    </v-banner>
</template>

<script>
export default {
    methods: {

    }
};
</script>

<style scoped>
.logo-image {
    width: 574px;
    height: 80px;
}

/* Media query para pantallas pequeñas */
@media (max-width: 600px) {
    .logo-image {
        width: 300px;
        height: 42px;
    }
}
</style>