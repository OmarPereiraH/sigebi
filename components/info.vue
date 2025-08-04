<template>
    <v-dialog v-model="dialog" width="800" scrollable :fullscreen="$vuetify.breakpoint.smAndDown">
        <template v-slot:activator="{ on, attrs }">
            <v-btn color="warning" small icon class="mr-2" v-bind="attrs" v-on="on">
                <v-icon size="30">mdi-help-circle</v-icon>
            </v-btn>
        </template>

        <v-card>
            <v-card-title>
                Ayuda

                <v-spacer></v-spacer>

                <v-icon @click="dialog = !dialog">
                    mdi-close
                </v-icon>
            </v-card-title>

            <v-card-text>
                <slot name="content" class="pt-2">

                </slot>
            </v-card-text>
        </v-card>
    </v-dialog>
</template>

<script>
export default {
    props: {

    },
    data() {
        return {
            dialog: false
        }
    },
}
</script>

<style scoped></style>