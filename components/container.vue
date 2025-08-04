<template>
    <v-card>
        <v-card-title>
            <slot name="actions">

            </slot>
        </v-card-title>

        <v-divider></v-divider>

        <v-card-text :class="customClass">
            <slot name="content">

            </slot>
        </v-card-text>
    </v-card>
</template>

<script>
export default {
    props: {
        customClass: {
            type: String,
            default: ""
        },
    },
};
</script>