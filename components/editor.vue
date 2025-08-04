<template>
    <div>
        <v-row>
            <v-col cols="12" md="6">
                <div class="editor">
                    <textarea v-model="content" @input="onContentChange" placeholder="Escribe aquí..."></textarea>
                </div>
            </v-col>
            <v-col cols="12" md="6">
                <div class="preview">
                    <div v-html="content"></div>
                </div>
            </v-col>
        </v-row>
    </div>
</template>

<script>
export default {
    name: 'RichTextEditor',
    props: {
        content: {
            type: String,
            default: '',
        },
    },
    methods: {
        onContentChange() {
            this.$emit('update:content', this.content);
        },
    },
};
</script>

<style scoped>
.editor,
.preview {
    width: 100%;
    height: 500px;
    overflow: auto;
    /* Permite el scroll si el contenido excede el tamaño */
}

textarea {
    width: 100%;
    height: 100%;
    padding: 10px;
    font-size: 16px;
    border: 1px solid #ccc;
    border-radius: 5px;
    resize: none;
    /* Evita el redimensionamiento manual */
}

.preview {
    padding: 10px;
    border: 1px solid #ccc;
    border-radius: 5px;
    background-color: #f9f9f9;
    overflow-y: auto;
    /* Solo scroll vertical para la vista previa */
}

.preview div {
    /* Mantiene los saltos de línea y los espacios */
    word-wrap: break-word;
    /* Asegura que el texto largo no desborde */
}

table {
    width: 100%;
    border-collapse: collapse;
    margin: 25px 0;
    font-size: 12px;
    text-align: left;
}

th,
td {
    padding: 5px 5px;
    border: 1px solid #000;
    text-align: center;
}
</style>