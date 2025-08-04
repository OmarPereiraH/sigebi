<template>
    <div>
        <v-dialog v-model="fastAccess" fullscreen>
            <template v-slot:activator="{ on, attrs }">
                <v-img :max-height="height" :max-width="width" :src="image" v-bind="attrs" v-on="on">
                    <template v-slot:placeholder>
                        <v-row class="fill-height ma-0" align="center" justify="center">
                            <v-progress-circular indeterminate color="grey lighten-5"></v-progress-circular>
                        </v-row>
                    </template>
                </v-img>
            </template>

            <v-card>
                <v-card-title>
                    Visor de imagen

                    <v-spacer></v-spacer>

                    <v-icon @click="fastAccess = !fastAccess">
                        mdi-close
                    </v-icon>
                </v-card-title>

                <v-card-text>
                    <div class="w-100 h-100 fixed d-flex align-center justify-center inset-0">
                        <div class="c-screen-visor">
                            <div :class="`c-visor ${!$vuetify.breakpoint.mobile && 'w-visor'}`">
                                <div style="height: 100%">
                                    <div class="c-flex-column">
                                        <div class="c-flex-center">
                                            <div
                                                style="height: 100% !important; width: 100% !important; user-select: none;">
                                                <img class="inset-0 mb-5 c-object-fit-contain" :src="image">
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </v-card-text>
            </v-card>
        </v-dialog>
    </div>
</template>

<script>
export default {
    props: {
        width: {
            type: String,
            default: "50"
        },
        height: {
            type: String,
            default: "50"
        },
        image: {
            String,
            default: require('@/assets/img/no-image.png')
        }
    },
    data() {
        return {
            fastAccess: false
        }
    },
}
</script>

<style scoped>
.w-100 {
    width: 100%;
}

.h-100 {
    height: 100%;
}

.c-screen-visor {
    position: absolute !important;
    left: 50% !important;
    transform: translateX(-50%) !important;
    top: 50px !important;
    height: 85% !important;
    width: 100% !important;
}

.c-visor {
    position: relative;
    top: 62px !important;
    height: calc(100% - 80px) !important;
    margin-right: auto;
    margin-left: auto;
}

.w-visor {
    width: calc(100% - 192px) !important;
}

.c-flex-column {
    -webkit-box-direction: normal !important;
    -webkit-box-orient: vertical !important;
    display: flex !important;
    flex-direction: column !important;
    height: 100% !important;
}

.c-flex-center {
    flex: 1 1 auto !important;
    max-height: 100% !important;
}

.c-object-fit-contain {
    height: 100%;
    width: 100%;
    object-fit: contain !important;
}
</style>