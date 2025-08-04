<template>
  <div>
    <v-row no-gutters dense v-if="dialogLoading">
      <v-col cols="12" md="4" offset-md="4">
        <div class="full-height d-flex align-center justify-center">
          <v-form @submit.prevent="loginLocal">
            <v-card light>
              <v-layout mt-4 column align-center class="pt-10">
                <v-flex>
                  <v-img :src="require('@/assets/img/logo.png')" height="100" width="100"></v-img>
                </v-flex>
              </v-layout>

              <v-card-title>
                <v-spacer></v-spacer>
                Bienvenido
                <v-spacer></v-spacer>
              </v-card-title>

              <v-card-subtitle>
                Ingresa tu usuario y contraseña para acceder a tu cuenta.
              </v-card-subtitle>

              <v-card-text>
                Usuario

                <v-text-field v-model="user.email" placeholder="Escribe tu login aqui" required outlined
                  dense></v-text-field>

                Contraseña

                <v-text-field v-model="user.password" placeholder="Escribe tu password" type="password" required
                  outlined dense>
                </v-text-field>

                <v-btn type="submit" color="primary" block small>
                  Iniciar sesión
                </v-btn>

                <v-btn type="submit" color="primary" block small plain class="mt-5">
                  Registrarte como proveedor
                </v-btn>
              </v-card-text>
            </v-card>
          </v-form>
        </div>
      </v-col>
    </v-row>
  </div>
</template>

<script>
export default {
  name: 'LoginPage',
  middleware: "loggedIn",
  data() {
    return {
      user: {
        email: "",
        password: "",
      },

      type: this.$route.query.type || 'local',
      dialogLoading: false,
    };
  },
  mounted() {
    this.init();
  },
  methods: {
    init() {
      if (this.type == 'microsoft') {
        this.loginWithMicrosoft();
      } else {
        this.dialogLoading = true;
      }
    },
    async loginLocal() {
      try {
        await this.$auth.loginWith("local", { data: this.user });

        this.$router.push({ path: '/dashboard/home' })
      } catch {
        
      }
    },
    loginWithMicrosoft() {
      try {
        this.$auth.loginWith('aad');
      } catch (error) {
        console.error('Error al iniciar sesión con Microsoft:', error);
      }
    },
  },
  head() {
    return {
      title: "Inicio de sesión"
    }
  }
};
</script>

<style scoped></style>
