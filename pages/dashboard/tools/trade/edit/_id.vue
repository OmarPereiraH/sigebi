<template>
  <div>
    <app-route :title="title" :routes="routes">
      <template v-slot:actions> </template>
    </app-route>

    <app-container>
      <template v-slot:actions>
        <v-spacer></v-spacer>

        <v-btn small plain class="mr-2" @click=closeForm()>Cerrar</v-btn>
        <v-btn small class="mr-2" @click=downloadPreview()>Descargar previo</v-btn>
        <v-btn small class="mr-2" color="primary" @click="saveForm()">Guardar</v-btn>
        <v-btn small color="secondary" @click="saveForm(true)">Guardar y seguir editando</v-btn>
      </template>

      <template v-slot:content>
        <v-row dense>
          <v-col cols="12">
            <v-text-field v-model="contractData.name" label="Nombre" outlined dense></v-text-field>
          </v-col>

          <v-col cols="12">
            <v-text-field v-model="contractData.description" label="Descripción" outlined dense></v-text-field>
          </v-col>

          <v-col cols="6">
            <v-file-input label="Encabezado" outlined dense v-model="headerFile" accept="image/*"
              show-size></v-file-input>
          </v-col>

          <v-col cols="6">
            <v-file-input label="Pie de pagina" outlined dense v-model="footerFile" accept="image/*"
              show-size></v-file-input>
          </v-col>

          <v-col cols="12">
            <app-editor :content="contractData.content" @update:content="updateContent"></app-editor>
          </v-col>
        </v-row>
      </template>
    </app-container>
  </div>
</template>

<script>
import { validationMixin } from "vuelidate";
import { required, } from "vuelidate/lib/validators";
import toolServices from "@/services/tools";

export default {
  name: "Home",
  layout: "admin",
  mixins: [validationMixin],
  validations: {
    contractData: {
      name: { required },
      description: { required },
      content: { required },
    },
  },
  components: {

  },
  data() {
    return {
      title: this.$t("admin.tools.contract.edit.title"),
      routes: [
        {
          text: this.$t("admin.home.title"),
          disabled: false,
          href: "/admin",
        },
        {
          text: this.$t("admin.tools.contract.title"),
          disabled: false,
          href: "/dashboard/tools/contract",
        },
        {
          text: this.$t("admin.tools.contract.edit.title"),
          disabled: true,
          href: "/dashboard/tools/contract/edit",
        },
      ],

      contractId: this.$route.params.id || 0,
      contractLoading: false,
      contractData: {
        name: null,
        description: null,
        content: null,
        header: null,
        footer: null,
      },

      headerFile: null,
      footerFile: null,
    };
  },
  mounted() {
    this.getContractData();
  },
  methods: {
    async getContractData() {
      let url = toolServices.contract.getItem(this.contractId);
      this.userLoading = true;

      this.$axios
        .get(url)
        .then((response) => {
          this.contractData = response.data;
        })
        .catch((error) => {
          this.$awn.alert(error)
        })
        .finally(() => (this.userLoading = false));
    },
    //
    saveForm(isRestart = false) {
      this.$v.contractData.$touch();

      if (!this.$v.contractData.$invalid) {
        let url = toolServices.contract.updatedItem(this.contractId);

        const formData = new FormData();
        formData.append('id', this.contractData.id);
        formData.append('name', this.contractData.name);
        formData.append('description', this.contractData.description);
        formData.append('content', this.contractData.content);

        if (this.headerFile) {
          formData.append('header', this.headerFile);
        }
        if (this.footerFile) {
          formData.append('footer', this.footerFile);
        }

        this.$awn.asyncBlock(
          this.$axios.post(url, formData),
          res => {
            this.$awn.success("cool")

            if (isRestart) {
              this.$v.contractData.$reset();
              this.getContractData();
            } else {
              this.closeForm();
            }
          },
          error => this.$awn.alert(error)
        )
      }
    },
    closeForm() {
      this.$router.push(this.localePath("/dashboard/tools/contract"));
    },
    downloadPreview() {
      let url = toolServices.contract.downloadPreview(this.contractId);

      this.$awn.asyncBlock(
        this.$axios({ method: 'post', url: url, responseType: 'blob' }),
        res => {
          this.$awn.success("cool")
          let contentType = 'application/pdf';
          let name = `contract_siscom_${Math.floor(Date.now() / 1000)}.pdf`;

          this.$downloadFile(res.data, name, contentType);
        },
        error => this.$awn.alert(error)
      )
    },
    updateContent(newContent) {
      this.contractData.content = newContent;
    },
  },
  computed: {

  },
  watch: {

  },
  head() {
    return {
      title: this.title,
    };
  },
};
</script>

<style scoped>
.ql-editor>.ql-table {
  color: red;
}
</style>