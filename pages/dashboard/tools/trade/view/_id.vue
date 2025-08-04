<template>
  <div>
    <app-route :title="title" :routes="routes">
      <template v-slot:actions> </template>
    </app-route>

    <app-container>
      <template v-slot:actions>
        <v-spacer></v-spacer>

        <v-btn small plain class="mr-2" @click=closeForm()>Cerrar</v-btn>
      </template>

      <template v-slot:content>
        <v-row dense>
          <v-col cols="12">
            <v-text-field v-model="contractData.name" label="Nombre" outlined dense disabled></v-text-field>
          </v-col>

          <v-col cols="12">
            <v-text-field v-model="contractData.description" label="Descripción" outlined dense disabled></v-text-field>
          </v-col>

          <v-col cols="12">
            <VueEditor v-model="contractData.content" :editorToolbar="customToolbar" disabled/>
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
  components: {},
  data() {
    return {
      title: this.$t("admin.tools.contract.view.title"),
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
          text: this.$t("admin.tools.contract.view.title"),
          disabled: true,
          href: "/dashboard/tools/contract/view",
        },
      ],

      contractId: this.$route.params.id || 0,
      contractLoading: false,
      contractData: {
        name: null,
        description: null,
        content: null,
      },

      customToolbar: [
        [{
          header: [false, 1, 2, 3, 4, 5, 6]
        }],
        ["bold", "italic", "underline", "strike"],
        [{
          align: ""
        }, {
          align: "center"
        }, {
          align: "right"
        }, {
          align: "justify"
        }], ["blockquote", "code-block"], [{
          list: "ordered"
        }, {
          list: "bullet"
        }, {
          list: "check"
        }], [{
          indent: "-1"
        }, {
          indent: "+1"
        }],
        [{
          color: []
        }, {
          background: []
        }],
        ["link",], ["clean"],
      ]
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
    closeForm() {
      this.$router.push(this.localePath("/dashboard/tools/contract"));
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
