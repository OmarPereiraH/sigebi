<template>
    <v-app-bar app absolute flat color="public_accent">
        <button class="pr-5 button-text">
            <v-icon color="public_primary">mdi-phone</v-icon>
            <span class="hidden-sm-and-down">Llamanos</span>
        </button>

        <button class="pr-5 button-text">
            <v-icon color="public_primary">mdi-mail</v-icon>
            <span class="hidden-sm-and-down">Escribenos</span>
        </button>

        <button class="pr-5 button-text hidden-sm-and-down">
            Directorio
        </button>

        <button class="pr-5 button-text hidden-sm-and-down">
            Transparencia GTO
        </button>

        <v-spacer></v-spacer>

        <v-btn icon x-small color="public_primary" class="mr-5">
            <v-icon size="30">mdi-twitter</v-icon>
        </v-btn>

        <v-btn icon x-small color="public_primary" class="mr-5">
            <v-icon size="30">mdi-facebook</v-icon>
        </v-btn>

        <v-btn icon x-small color="public_primary" class="mr-5">
            <v-icon size="30">mdi-youtube</v-icon>
        </v-btn>

        <v-btn icon x-small color="public_primary" class="mr-5">
            <v-icon size="30">mdi-instagram</v-icon>
        </v-btn>

        <span class="vLine d-none d-md-block">|</span>

        <v-btn icon @click="changeLanguage('es|en')" title="English">
            <img src="https://flagcdn.com/h60/us.png" height="20" width="32" alt="English">
        </v-btn>

        <v-btn icon @click="changeLanguage('es|es')" title="English">
            <img src="https://flagcdn.com/h60/es.png" height="20" width="32" alt="English">
        </v-btn>

        <span class="vLine d-none d-md-block">|</span>

        <v-btn icon x-small color="public_primary" :to="localePath(`/login`)">
            <v-icon size="30">mdi-account-circle</v-icon>
        </v-btn>
    </v-app-bar>
</template>

<script>
export default {
    methods: {
        changeLanguage(lang_code) {
            if (window.doGTranslate) {
                window.doGTranslate(lang_code);
            } else {
                console.error('La función doGTranslate no está disponible.');
            }
        },

    },
}
</script>

<style scoped>
.button-text {
    color: var(--public-primary);
}

.vLine {
    font-size: 1.5rem;
    color: #000F9F;
}
</style>